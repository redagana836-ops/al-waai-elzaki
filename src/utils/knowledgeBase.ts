import { SECTORS_DATA } from '../data/sectorsData';
import { HOME_FAQS, INTERNATIONAL_DOCS, SMART_SCALE_DATA } from '../data/otherData';
import type { Lang, SearchEntry, SectorId } from '../types';

export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const sector of SECTORS_DATA) {
    for (const risk of sector.risks) {
      entries.push({
        id: risk.id,
        sectorId: sector.id,
        sectorName: sector.name,
        type: 'risk',
        difficulty: risk.difficulty,
        title: risk.title,
        snippet: risk.description,
        keywords: risk.keywords,
        route: { page: 'sector', sectorId: sector.id, highlightId: risk.id },
      });

      entries.push({
        id: `${risk.id}-ex`,
        sectorId: sector.id,
        sectorName: sector.name,
        type: 'example',
        difficulty: risk.difficulty,
        title: {
          ar: `${risk.exampleType === 'documented' ? 'مثال موثق' : 'مثال توضيحي'}: ${risk.title.ar}`,
          en: `${risk.exampleType === 'documented' ? 'Documented Case' : 'Illustrative Example'}: ${risk.title.en}`,
        },
        snippet: risk.exampleText,
        keywords: [...risk.keywords, 'مثال', 'example', 'حالة'],
        route: { page: 'sector', sectorId: sector.id, highlightId: risk.id },
      });
    }

    for (const ctrl of sector.controls) {
      entries.push({
        id: ctrl.id,
        sectorId: sector.id,
        sectorName: sector.name,
        type: 'control',
        difficulty: ctrl.difficulty,
        title: ctrl.title,
        snippet: ctrl.description,
        keywords: ctrl.keywords,
        route: { page: 'sector', sectorId: sector.id, highlightId: ctrl.id },
      });

      entries.push({
        id: `${ctrl.id}-ex`,
        sectorId: sector.id,
        sectorName: sector.name,
        type: 'example',
        difficulty: ctrl.difficulty,
        title: {
          ar: `تطبيق عملي: ${ctrl.title.ar}`,
          en: `Practical Application: ${ctrl.title.en}`,
        },
        snippet: ctrl.practicalExample,
        keywords: [...ctrl.keywords, 'تطبيق', 'مثال', 'practical'],
        route: { page: 'sector', sectorId: sector.id, highlightId: ctrl.id },
      });
    }
  }

  return entries;
}

export function serializeSiteKnowledge(lang: Lang): string {
  const sectorLines = SECTORS_DATA.map((s) => {
    const risks = s.risks.map((r) => `- ${r.title[lang]}: ${r.description[lang]}`).join('\n');
    const ctrls = s.controls
      .map((c) => `- ${c.title[lang]}: ${c.description[lang]} (${c.steps.map((st) => st[lang]).join(' | ')})`)
      .join('\n');
    return `## ${s.name[lang]}\n${s.shortDesc[lang]}\nRisks:\n${risks}\nControls:\n${ctrls}\nGolden Tip: ${s.goldenTip[lang]}`;
  }).join('\n\n');

  const docLines = INTERNATIONAL_DOCS.map((d) => `- ${d.title[lang]}: ${d.summary[lang]} (${d.officialUrl})`).join('\n');
  const rulesLines = SMART_SCALE_DATA.goldenRules.map((r, i) => `${i + 1}. ${r[lang]}`).join('\n');
  const faqLines = HOME_FAQS.map((f) => `Q: ${f.question[lang]}\nA: ${f.answer[lang]}`).join('\n');

  return `${sectorLines}\n\n## International Docs\n${docLines}\n\n## Golden Rules\n${rulesLines}\n\n## FAQs\n${faqLines}`;
}

export interface LocalBotReply {
  reply: string;
  suggestedSectorId?: SectorId;
  needsClarification?: boolean;
}

const SECTOR_TRIGGERS: { id: SectorId; patterns: string[] }[] = [
  { id: 'education', patterns: ['قطاع التعليم', 'التعليم', 'education sector', 'واجب', 'مذاكرة', 'امتحان', 'طالب', 'غش', 'homework', 'cheating'] },
  { id: 'research', patterns: ['قطاع البحث العلمي', 'البحث العلمي', 'بحث علمي', 'مراجع', 'رسالة', 'علمي', 'research', 'citation', 'doi', 'cope'] },
  { id: 'media', patterns: ['قطاع الإعلام', 'الإعلام', 'صناعة المحتوى', 'صحافة', 'أخبار', 'media', 'journalism', 'content creation'] },
  { id: 'deepfake', patterns: ['التزييف العميق', 'كشف التزييف', 'فيديو مزيف', 'صوت مزيف', 'deepfake', 'fake video', 'impersonation'] },
  { id: 'cybersecurity', patterns: ['الأمن السيبراني', 'سيبراني', 'اختراق', 'تصيد', 'حقن الأوامر', 'كود', 'cybersecurity', 'phishing', 'owasp', 'prompt injection'] },
  { id: 'privacy', patterns: ['الخصوصية', 'بيئة العمل', 'بيانات شخصية', 'سامسونج', 'توظيف', 'privacy', 'workplace', 'pii', 'confidential'] },
];

export function answerFromKnowledgeBase(query: string, lang: Lang): LocalBotReply {
  const q = query.trim().toLowerCase();

  if (q.length < 3 || ['مرحبا', 'أهلا', 'اهلا', 'سلام', 'hi', 'hello', 'hey', '?'].includes(q)) {
    return {
      reply:
        lang === 'ar'
          ? 'أهلًا بك في مساعد «الوعي الذكي»! سؤالك عام قليلًا — هل ترغب في معرفة ضوابط قطاع محدد (مثل التعليم، البحث العلمي، الإعلام، كشف التزييف العميق، الأمن السيبراني، أو الخصوصية وبيئة العمل) أم تبحث عن الميزان الذكي أو الاختبار التفاعلي؟'
          : 'Welcome to Smart Awareness! Your message is a bit brief—would you like guidance on a specific sector (Education, Research, Media, Deepfake Detection, Cybersecurity, or Privacy & Workplace), the Smart Scale, or the Ethics Quiz?',
      needsClarification: true,
    };
  }

  // Exact sector navigation phrases
  for (const s of SECTORS_DATA) {
    const arName = s.name.ar.toLowerCase();
    const enName = s.name.en.toLowerCase();
    if (
      q === arName ||
      q === `قطاع ${arName}` ||
      q === enName ||
      q.includes(`افتح قطاع ${arName}`) ||
      q.includes(`اذهب الى ${arName}`) ||
      q.includes(`open ${enName}`)
    ) {
      return {
        suggestedSectorId: s.id,
        reply:
          lang === 'ar'
            ? `إليك ملخص «${s.name.ar}»: ${s.shortDesc.ar}\n\nأبرز نصيحة ذهبية: «${s.goldenTip.ar}».\n\nيمكنك الانتقال مباشرة إلى صفحة قطاع ${s.name.ar} بالضغط على الزر أدناه للاطلاع على المخاطر والضوابط ودراسة الحالة.`
            : `Here is an overview of **${s.name.en}**: ${s.shortDesc.en}\n\nGolden Tip: "${s.goldenTip.en}".\n\nClick the button below to jump straight to the ${s.name.en} sector page.`,
      };
    }
  }

  // Specific suggested prompt: research without cheating
  if ((q.includes('بحث') || q.includes('research')) && (q.includes('غش') || q.includes('cheat') || q.includes('من غير'))) {
    const edu = SECTORS_DATA.find((s) => s.id === 'education')!;
    const res = SECTORS_DATA.find((s) => s.id === 'research')!;
    return {
      suggestedSectorId: 'research',
      reply:
        lang === 'ar'
          ? `لاستخدام الذكاء الاصطناعي في البحث دون غش، اتبع هذه الضوابط المعتمدة في قطاعي التعليم والبحث العلمي:\n1. فكّر واكتب مسودتك ومخططك البحثي بنفسك أولًا.\n2. استخدم الأداة لاقتراح كلمات مفتاحية أو لتوضيح المفاهيم، ولا تنسخ نصوصها كعمل نهائي.\n3. تحقق من كل مرجع ومعرف DOI عبر Google Scholar أو Scopus ولا تعتمد على مراجع غير مقروءة.\n4. التزم بسياسة أستاذ المادة وأفصح بوضوح عن أي مساعدة تقنية.\n\nنصيحة ${edu.name.ar}: «${edu.goldenTip.ar}»\nونصيحة ${res.name.ar}: «${res.goldenTip.ar}»`
          : `To use AI in research without cheating, follow these safeguards from our Education & Research sectors:\n1. Draft your own outline and ideas before prompting.\n2. Use AI only to brainstorm search keywords or clarify concepts—never submit generated text as your own.\n3. Verify every citation and DOI directly in Google Scholar or Scopus.\n4. Disclose permitted assistance honestly per your syllabus or journal rules.`,
    };
  }

  // Specific suggested prompt: fake video / deepfake
  if (q.includes('فيديو مزيف') || q.includes('تزييف') || q.includes('مقطع مزيف') || q.includes('deepfake') || q.includes('fake video')) {
    const df = SECTORS_DATA.find((s) => s.id === 'deepfake')!;
    return {
      suggestedSectorId: 'deepfake',
      reply:
        lang === 'ar'
          ? `لمعرفة الفيديو المزيف (التزييف العميق)، طبّق الخطوات الأربع من قطاع كشف التزييف العميق:\n1. الفحص البصري: أبطئ الفيديو وراقب حواف الوجه والنظارات والأسنان وتطابق الإضاءة والظلال.\n2. الفحص السمعي: استمع لرتابة الصوت أو الانقطاعات غير الطبيعية في التنفس.\n3. البحث العكسي والتحقق من المصادر الرسمية والوكالات الموثوقة قبل المشاركة.\n4. في المكالمات المالية العاجلة: أغلق فورًا واتصل بالرقم الرسمي المسجل مسبقًا (Callback).\n\nنصيحة القطاع: «${df.goldenTip.ar}»`
          : `To spot a deepfake video, apply these 4 safeguards from our Deepfake Detection sector:\n1. Visual check: slow playback to inspect facial edges, glasses, teeth, and shadow direction.\n2. Audio check: listen for flat cadence or unnatural breathing gaps.\n3. Context check: run reverse image search and verify via official news channels.\n4. For urgent financial calls: hang up and call back on a saved trusted number.\n\nGolden Tip: "${df.goldenTip.en}"`,
    };
  }

  // Specific suggested prompt: privacy controls
  if (q.includes('خصوصية') || q.includes('بيانات') || q.includes('privacy') || q.includes('data')) {
    const prv = SECTORS_DATA.find((s) => s.id === 'privacy')!;
    return {
      suggestedSectorId: 'privacy',
      reply:
        lang === 'ar'
          ? `أهم ضوابط الخصوصية وحماية البيانات في منصة الوعي الذكي:\n1. احذف أو أخفِ الأسماء وأرقام الهواتف والهويات والعناوين قبل إدخال أي نص (Anonymization).\n2. لا ترفع عقود عمل أو بيانات عملاء أو أكواد برمجية سرية في أدوات عامة.\n3. استخدم المنصات المعتمدة مؤسسيًا وعطّل خيار استخدام المحادثات في التدريب متى أمكن.\n4. تذكر أن قرارات التوظيف والتقييم تتطلب إشرافًا بشريًا كاملًا.\n\nنصيحة القطاع: «${prv.goldenTip.ar}»`
          : `Key privacy safeguards from our Privacy & Workplace sector:\n1. Redact names, phone numbers, IDs, and addresses before prompting (Anonymization).\n2. Never paste client contracts, health data, or proprietary code into public AI tools.\n3. Stick to IT-approved enterprise tools and disable training history where available.\n4. Keep human oversight over hiring and staff evaluations.\n\nGolden Tip: "${prv.goldenTip.en}"`,
    };
  }

  // Score all sectors & FAQs by keyword overlap
  let bestSector: SectorId | undefined;
  let bestScore = 0;

  for (const trigger of SECTOR_TRIGGERS) {
    let score = 0;
    for (const p of trigger.patterns) {
      if (q.includes(p)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestSector = trigger.id;
    }
  }

  // Also check individual words across search index
  const words = q.split(/\s+/).filter((w) => w.length >= 2);
  const index = buildSearchIndex();
  const matchedItems = index
    .map((item) => {
      const haystack = `${item.title[lang]} ${item.snippet[lang]} ${item.keywords.join(' ')}`.toLowerCase();
      let hits = 0;
      for (const w of words) {
        if (haystack.includes(w)) hits++;
      }
      return { item, hits };
    })
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits);

  if (bestSector && bestScore >= 2) {
    const sector = SECTORS_DATA.find((s) => s.id === bestSector)!;
    const topControls = sector.controls.slice(0, 2).map((c) => `• ${c.title[lang]}: ${c.description[lang]}`).join('\n');
    const topRisks = sector.risks.slice(0, 2).map((r) => `• ${r.title[lang]}`).join('\n');
    return {
      suggestedSectorId: sector.id,
      reply:
        lang === 'ar'
          ? `بناءً على محتوى قطاع «${sector.name.ar}»:\n\nأبرز المخاطر:\n${topRisks}\n\nأهم الضوابط العملية:\n${topControls}\n\nالقاعدة الذهبية: «${sector.goldenTip.ar}»`
          : `From our **${sector.name.en}** sector:\n\nKey Risks:\n${topRisks}\n\nPractical Controls:\n${topControls}\n\nGolden Tip: "${sector.goldenTip.en}"`,
    };
  }

  if (matchedItems.length > 0) {
    const top = matchedItems.slice(0, 2);
    const lines = top
      .map((m) => `• **${m.item.title[lang]}** (${m.item.sectorName[lang]}): ${m.item.snippet[lang]}`)
      .join('\n\n');
    return {
      suggestedSectorId: top[0].item.sectorId,
      reply:
        lang === 'ar'
          ? `إليك أقرب النتائج الموثقة من محتوى المنصة:\n\n${lines}`
          : `Here are the closest verified entries from our platform content:\n\n${lines}`,
    };
  }

  return {
    needsClarification: true,
    reply:
      lang === 'ar'
        ? 'لم أجد تطابقًا مباشرًا مع سؤالك في قاعدة معرفة المنصة. هل يمكنك توضيح القطاع الذي تسأل عنه (مثل: التعليم، البحث العلمي، الإعلام، كشف التزييف العميق، الأمن السيبراني، أو الخصوصية وبيئة العمل)؟'
        : 'I could not find a direct match in the platform’s knowledge base. Could you clarify which sector or topic you are asking about (Education, Research, Media, Deepfake Detection, Cybersecurity, or Privacy & Workplace)?',
  };
}
