import express from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Modality, type LiveServerMessage } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TTS_CACHE_DIR = path.resolve(__dirname, ".tts-cache");
try {
  fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
} catch {
  // Ignore mkdir errors if read-only
}

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");

interface UserRecord {
  id: string;
  name: string;
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface FeedbackItem {
  id: string;
  author: string;
  role: string;
  message: string;
  createdAt: string;
}

interface ContactRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

const usersByEmail = new Map<string, UserRecord>();
const contactLog: ContactRecord[] = [];
const feedbackWall: FeedbackItem[] = [];

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function signToken(payload: { sub: string; email: string; name: string; exp: number }): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): { sub: string; email: string; name: string; exp: number } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!parsed || typeof parsed.exp !== "number" || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function getBearerUser(req: express.Request) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7).trim();
  return verifyToken(token);
}

const geminiApiKey = process.env.GEMINI_API_KEY?.trim();
const aiClient =
  geminiApiKey && geminiApiKey !== "MY_GEMINI_API_KEY"
    ? new GoogleGenAI({
        apiKey: geminiApiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      })
    : null;

// speechMetadata and speechConfig require v1beta (SDK 3.0+ defaults to v1).
const ttsClient =
  geminiApiKey && geminiApiKey !== "MY_GEMINI_API_KEY"
    ? new GoogleGenAI({
        apiKey: geminiApiKey,
        apiVersion: "v1beta",
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      })
    : null;

const ttsAudioCache = new Map<string, Buffer>();
const ttsInFlight = new Map<string, Promise<Buffer>>();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "256kb" }));

  // Health / capability check (never exposes secrets)
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      geminiConfigured: Boolean(aiClient),
    });
  });

  // Grounded Chatbot endpoint using Gemini 4 Hydrogen
  app.post("/api/chat", async (req, res) => {
    const { message, lang = "ar", siteKnowledge = "", history = [] } = req.body ?? {};
    if (typeof message !== "string" || message.trim().length === 0) {
      return res.status(400).json({ error: "Message is required." });
    }
    if (!aiClient) {
      return res.status(503).json({
        error: "GEMINI_NOT_CONFIGURED",
        mode: "kb",
      });
    }

    const systemInstruction =
      lang === "en"
        ? `You are the academic assistant for the "Smart Awareness (الوعي الذكي)" platform ("AI Between Knowledge and Responsibility").
Answer ONLY in clear, academic, accessible English based strictly on the provided platform knowledge base.
Never invent statistics, fake citations, or unverified incidents.
If the user's question is ambiguous or too short, politely ask for clarification.
If the user mentions a specific sector (Education, Scientific Research, Media & Content Creation, Deepfake Detection, Cybersecurity, Privacy & Workplace), guide them clearly using the controls and risks from that sector.
Keep responses concise (3-6 sentences or clear bullet points).

Platform Knowledge Base:
${String(siteKnowledge).slice(0, 14000)}`
        : `أنت المساعد الأكاديمي لمنصة «الوعي الذكي: الذكاء الاصطناعي بين المعرفة والمسؤولية».
أجب باللغة العربية الفصحى الواضحة والمبسطة استنادًا حصريًا إلى محتوى المنصة الموثق المرفق أدناه.
يُمنع اختلاق أي إحصائيات أو دراسات أو روابط غير موجودة.
إذا كان السؤال غامضًا أو قصيرًا جدًا، اطلب توضيحًا بلطف.
إذا ذكر المستخدم قطاعًا محددًا (التعليم، البحث العلمي، الإعلام وصناعة المحتوى، كشف التزييف العميق، الأمن السيبراني، الخصوصية وبيئة العمل)، لخص له الضوابط والمخاطر المرتبطة بهذا القطاع بدقة.
اجعل الإجابة منظمة وموجزة (3 إلى 6 جمل أو نقاط واضحة).

قاعدة معرفة المنصة:
${String(siteKnowledge).slice(0, 14000)}`;

    const recentHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .filter((h) => h && typeof h.text === "string" && (h.role === "user" || h.role === "bot"))
          .map((h) => `${h.role === "user" ? "User" : "Assistant"}: ${h.text}`)
          .join("\n")
      : "";

    const prompt = recentHistory ? `${recentHistory}\nUser: ${message.trim()}` : message.trim();

    try {
      const response = await aiClient.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
        },
      });
      const text = response.text?.trim();
      if (!text) {
        return res.status(502).json({ error: "EMPTY_MODEL_RESPONSE", mode: "kb" });
      }
      return res.json({ reply: text, mode: "gemini" });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unknown AI error";
      return res.status(502).json({ error: msg, mode: "kb" });
    }
  });

  const pcmToWavBuffer = (
    pcm: Buffer,
    sampleRate = 24000,
    channels = 1,
    bitsPerSample = 16
  ): Buffer => {
    const byteRate = (sampleRate * channels * bitsPerSample) / 8;
    const blockAlign = (channels * bitsPerSample) / 8;
    const header = Buffer.alloc(44);
    header.write("RIFF", 0);
    header.writeUInt32LE(36 + pcm.length, 4);
    header.write("WAVE", 8);
    header.write("fmt ", 12);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);
    header.writeUInt16LE(channels, 22);
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(byteRate, 28);
    header.writeUInt16LE(blockAlign, 32);
    header.writeUInt16LE(bitsPerSample, 34);
    header.write("data", 36);
    header.writeUInt32LE(pcm.length, 40);
    return Buffer.concat([header, pcm]);
  };

  let ttsSerialQueue: Promise<void> = Promise.resolve();

  const enqueueTtsGeneration = <T,>(task: () => Promise<T>): Promise<T> => {
    const run = ttsSerialQueue.then(task, task);
    ttsSerialQueue = run.then(
      () => undefined,
      () => undefined
    );
    return run;
  };

  const generateWithUnaryTts = async (
    model: "gemini-3.8-flash-lite-tts" | "gemini-3.8-flash-tts",
    cleanText: string,
    normalizedLang: "ar" | "en",
    voiceName: "Kore" | "Charon" = "Kore",
    mode: "default" | "screen_reader" = "default"
  ): Promise<Buffer> => {
    if (!ttsClient) throw new Error("GEMINI_NOT_CONFIGURED");
    const style =
      mode === "screen_reader"
        ? normalizedLang === "en"
          ? "Warm, calm human narrator reading an educational webpage clearly at a natural pace, with gentle pauses between headings and sentences, clear pronunciation of emails and numbers, and zero robotic tone"
          : "قارئ مصري بشري دافئ وهادئ يقرأ محتوى صفحة ويب تعليمية بصوت طبيعي مريح كالإنسان تمامًا، بنطق عربي سليم وتشكيل واضح ووقفات طبيعية مريحة بين الجمل والعناوين، وبنطق واضح وسليم للحروف الإنجليزية والأرقام وعناوين البريد الإلكتروني، دون أي نبرة آلية أو تقطيع"
        : normalizedLang === "en"
          ? "Warm, natural, friendly human presenter calmly guiding a viewer through a website screen recording, conversational pacing and natural breathing"
          : "مقدم بشري دافئ وطبيعي يشرح بهدوء ووضوح خطوات استخدام موقع إلكتروني في فيديو تعليمي، بنبرة ودودة وتلقائية وإيقاع كلام طبيعي غير آلي";

    const response = await ttsClient.models.generateContent({
      model,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: cleanText,
              speechMetadata: { style },
            },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("EMPTY_TTS_AUDIO");
    return Buffer.from(base64Audio, "base64");
  };

  const generateWithLiveFallback = async (
    cleanText: string,
    normalizedLang: "ar" | "en",
    voiceName: "Kore" | "Charon" = "Kore"
  ): Promise<Buffer> => {
    if (!ttsClient) throw new Error("GEMINI_NOT_CONFIGURED");
    const pcmChunks: Buffer[] = [];
    let resolved = false;

    const toError = (err: unknown): Error => {
      if (err instanceof Error) return err;
      if (err && typeof err === "object") {
        const maybe = err as { message?: unknown; reason?: unknown; error?: { message?: unknown } };
        const msg = maybe.error?.message ?? maybe.message ?? maybe.reason;
        if (typeof msg === "string" && msg.trim()) return new Error(msg);
      }
      return new Error(String(err));
    };

    return await new Promise<Buffer>((resolve, reject) => {
      let sessionRef: { close: () => void; sendRealtimeInput: (input: { text: string }) => void } | null = null;
      const finish = (err?: unknown) => {
        if (resolved) return;
        resolved = true;
        clearTimeout(timeout);
        try {
          sessionRef?.close();
        } catch {
          // Ignore close errors
        }
        if (err) {
          reject(toError(err));
        } else if (pcmChunks.length === 0) {
          reject(new Error("EMPTY_LIVE_AUDIO"));
        } else {
          resolve(pcmToWavBuffer(Buffer.concat(pcmChunks), 24000, 1, 16));
        }
      };

      const timeout = setTimeout(() => finish(new Error("LIVE_TTS_TIMEOUT")), 18000);

      ttsClient.live
        .connect({
          model: "gemini-3.8-live",
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName },
              },
            },
            systemInstruction:
              normalizedLang === "en"
                ? "You are a warm, calm human narrator for an educational website video. Read ONLY the exact user text verbatim in clear English without adding words, greetings, commentary, or replies."
                : "أنت معلّق صوتي بشري دافئ وهادئ لفيديو تعليمي. اقرأ النص المرسل كما هو بالضبط كلمة بكلمة بنفس النبرة العربية الدافئة بدون أي إضافة أو تعليق أو رد.",
          },
          callbacks: {
            onmessage: (message: LiveServerMessage) => {
              for (const part of message.serverContent?.modelTurn?.parts ?? []) {
                if (part.inlineData?.data) {
                  pcmChunks.push(Buffer.from(part.inlineData.data, "base64"));
                }
              }
              if (message.serverContent?.turnComplete) {
                finish();
              }
            },
            onerror: (err: unknown) => finish(err),
            onclose: () => {
              if (!resolved) {
                if (pcmChunks.length > 0) finish();
                else finish(new Error("LIVE_SESSION_CLOSED"));
              }
            },
          },
        })
        .then((session) => {
          sessionRef = session;
          if (resolved) {
            try {
              session.close();
            } catch {
              // Ignore
            }
            return;
          }
          session.sendRealtimeInput({
            text:
              normalizedLang === "en"
                ? `Read this exact narration verbatim:\n${cleanText}`
                : `اقرأ هذا النص الصوتي حرفيًا دون زيادة أو نقصان:\n${cleanText}`,
          });
        })
        .catch((err) => finish(err));
    });
  };

  // Natural human-sounding Text-to-Speech endpoint powered by Gemini 3.8 TTS + persistent disk cache
  app.post("/api/tts", async (req, res) => {
    const { text, lang = "ar", voiceGender = "female", mode = "default" } = req.body ?? {};
    if (typeof text !== "string" || text.trim().length === 0) {
      return res.status(400).json({ error: "Text is required." });
    }

    const cleanText = text.trim().slice(0, 4500);
    const normalizedLang = lang === "en" ? "en" : "ar";
    const normalizedVoice = voiceGender === "male" ? "male" : "female";
    const normalizedMode = mode === "screen_reader" ? "screen_reader" : "default";
    const voiceName: "Kore" | "Charon" = normalizedVoice === "male" ? "Charon" : "Kore";
    const cacheKeyInput =
      normalizedVoice === "female" && normalizedMode === "default"
        ? `${normalizedLang}:${cleanText}`
        : `${normalizedLang}:${normalizedVoice}:${normalizedMode}:${cleanText}`;
    const cacheKey = crypto
      .createHash("sha256")
      .update(cacheKeyInput)
      .digest("hex");

    const cached = ttsAudioCache.get(cacheKey);
    if (cached) {
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.send(cached);
    }

    const diskPath = path.join(TTS_CACHE_DIR, `${cacheKey}.wav`);
    try {
      if (fs.existsSync(diskPath)) {
        const diskBuf = fs.readFileSync(diskPath);
        if (diskBuf.length > 44) {
          ttsAudioCache.set(cacheKey, diskBuf);
          res.setHeader("Content-Type", "audio/wav");
          res.setHeader("Cache-Control", "public, max-age=86400");
          return res.send(diskBuf);
        }
      }
    } catch {
      // Fall through to generation if disk read fails
    }

    if (!ttsClient) {
      return res.status(503).json({ error: "GEMINI_NOT_CONFIGURED" });
    }

    try {
      let pending = ttsInFlight.get(cacheKey);
      if (!pending) {
        pending = enqueueTtsGeneration(async () => {
          // Double-check disk cache once inside serial queue
          try {
            if (fs.existsSync(diskPath)) {
              const diskBuf = fs.readFileSync(diskPath);
              if (diskBuf.length > 44) {
                ttsAudioCache.set(cacheKey, diskBuf);
                return diskBuf;
              }
            }
          } catch {
            // Continue to API generation
          }

          let lastErr: unknown = null;
          const isQuotaErr = (err: unknown) => {
            const msg = err instanceof Error ? err.message : String(err);
            return msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED");
          };

          // 1) Try primary fast TTS model (gemini-3.8-flash-lite-tts)
          for (let attempt = 0; attempt < 2; attempt++) {
            try {
              const buf = await generateWithUnaryTts(
                "gemini-3.8-flash-lite-tts",
                cleanText,
                normalizedLang,
                voiceName,
                normalizedMode
              );
              if (ttsAudioCache.size >= 80) {
                const oldestKey = ttsAudioCache.keys().next().value;
                if (oldestKey) ttsAudioCache.delete(oldestKey);
              }
              ttsAudioCache.set(cacheKey, buf);
              try {
                fs.writeFileSync(diskPath, buf);
              } catch {
                // Ignore disk write issues
              }
              return buf;
            } catch (err) {
              lastErr = err;
              if (isQuotaErr(err)) break;
              if (attempt === 0) await new Promise((r) => setTimeout(r, 400));
            }
          }

          // 2) Fallback to sibling TTS model (gemini-3.8-flash-tts)
          try {
            const buf = await generateWithUnaryTts(
              "gemini-3.8-flash-tts",
              cleanText,
              normalizedLang,
              voiceName,
              normalizedMode
            );
            ttsAudioCache.set(cacheKey, buf);
            try {
              fs.writeFileSync(diskPath, buf);
            } catch {
              // Ignore disk write issues
            }
            return buf;
          } catch (err) {
            lastErr = err;
          }

          // 3) Fallback to Gemini Live native voice (24kHz PCM -> WAV)
          try {
            const buf = await generateWithLiveFallback(cleanText, normalizedLang, voiceName);
            ttsAudioCache.set(cacheKey, buf);
            try {
              fs.writeFileSync(diskPath, buf);
            } catch {
              // Ignore disk write issues
            }
            return buf;
          } catch (err) {
            lastErr = err;
          }

          throw lastErr instanceof Error ? lastErr : new Error("TTS_FAILED");
        }).finally(() => {
          ttsInFlight.delete(cacheKey);
        });

        ttsInFlight.set(cacheKey, pending);
      }

      const wavBuffer = await pending;
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.send(wavBuffer);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "TTS generation failed";
      return res.status(502).json({ error: msg });
    }
  });

  // Honest academic contact endpoint (persists in server memory log; clarifies external email relay is not configured)
  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body ?? {};
    if (typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ error: "INVALID_NAME" });
    }
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ error: "INVALID_EMAIL" });
    }
    if (typeof message !== "string" || message.trim().length < 10) {
      return res.status(400).json({ error: "INVALID_MESSAGE" });
    }
    const record: ContactRecord = {
      id: crypto.randomUUID(),
      name: name.trim().slice(0, 120),
      email: email.trim().slice(0, 160),
      message: message.trim().slice(0, 2000),
      createdAt: new Date().toISOString(),
    };
    contactLog.unshift(record);
    if (contactLog.length > 100) contactLog.pop();

    res.status(201).json({
      ok: true,
      id: record.id,
      emailRelayConfigured: false,
      createdAt: record.createdAt,
    });
  });

  // Real user interaction & feedback wall (no fabricated testimonials)
  app.get("/api/feedback", (_req, res) => {
    res.json({ items: feedbackWall.slice(0, 20) });
  });

  app.post("/api/feedback", (req, res) => {
    const { author, role, message } = req.body ?? {};
    if (typeof author !== "string" || author.trim().length < 2) {
      return res.status(400).json({ error: "INVALID_AUTHOR" });
    }
    if (typeof message !== "string" || message.trim().length < 8) {
      return res.status(400).json({ error: "INVALID_FEEDBACK" });
    }
    const item: FeedbackItem = {
      id: crypto.randomUUID(),
      author: author.trim().slice(0, 80),
      role: typeof role === "string" && role.trim() ? role.trim().slice(0, 60) : "طالب / باحث",
      message: message.trim().slice(0, 500),
      createdAt: new Date().toISOString(),
    };
    feedbackWall.unshift(item);
    if (feedbackWall.length > 50) feedbackWall.pop();
    res.status(201).json({ item });
  });

  // Session Auth routes using scrypt + HMAC Bearer tokens (no plaintext passwords stored in browser)
  app.post("/api/auth/register", (req, res) => {
    const { name, email, password } = req.body ?? {};
    if (typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ error: "INVALID_NAME" });
    }
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ error: "INVALID_EMAIL" });
    }
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ error: "WEAK_PASSWORD" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (usersByEmail.has(normalizedEmail)) {
      return res.status(409).json({ error: "EMAIL_EXISTS" });
    }
    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = hashPassword(password, salt);
    const user: UserRecord = {
      id: crypto.randomUUID(),
      name: name.trim().slice(0, 80),
      email: normalizedEmail,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    usersByEmail.set(normalizedEmail, user);
    const token = signToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      exp: Date.now() + 1000 * 60 * 60 * 12,
    });
    res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
      sessionNotice: true,
    });
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ error: "INVALID_CREDENTIALS" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const user = usersByEmail.get(normalizedEmail);
    if (!user) {
      return res.status(401).json({ error: "INVALID_CREDENTIALS" });
    }
    const candidateHash = hashPassword(password, user.salt);
    const a = Buffer.from(candidateHash, "hex");
    const b = Buffer.from(user.passwordHash, "hex");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return res.status(401).json({ error: "INVALID_CREDENTIALS" });
    }
    const token = signToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      exp: Date.now() + 1000 * 60 * 60 * 12,
    });
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
      sessionNotice: true,
    });
  });

  app.get("/api/auth/me", (req, res) => {
    const user = getBearerUser(req);
    if (!user) return res.status(401).json({ error: "UNAUTHORIZED" });
    res.json({ user: { id: user.sub, name: user.name, email: user.email } });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Al-Waai Al-Dhaki server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
