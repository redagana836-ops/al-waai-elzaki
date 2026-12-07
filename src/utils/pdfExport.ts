import { jsPDF } from 'jspdf';
import { domToJpeg } from 'modern-screenshot';
import type { Lang, SectorData } from '../types';
import {
  LIBRARY_INFOGRAPHICS,
  LIBRARY_PRESENTATIONS,
  LIBRARY_VIDEOS,
} from '../data/otherData';
import { UI_STRINGS } from '../data/uiStrings';

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;
const PAGE_PADDING_X = 42;
const PAGE_HEADER_HEIGHT = 48;
const PAGE_FOOTER_HEIGHT = 46;
const CONTENT_WIDTH_PX = A4_WIDTH_PX - PAGE_PADDING_X * 2; // 710px
const MAX_CONTENT_HEIGHT_PX = A4_HEIGHT_PX - PAGE_HEADER_HEIGHT - PAGE_FOOTER_HEIGHT - 28; // ~1001px
const BLOCK_GAP_PX = 14;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFontFamily(lang: Lang): string {
  return lang === 'ar'
    ? "'Tajawal', 'Cairo', 'Segoe UI', Tahoma, Arial, sans-serif"
    : "'Tajawal', 'Cairo', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
}

function createBlock(html: string, lang: Lang): HTMLElement {
  const el = document.createElement('div');
  el.dir = lang === 'ar' ? 'rtl' : 'ltr';
  el.style.width = `${CONTENT_WIDTH_PX}px`;
  el.style.boxSizing = 'border-box';
  el.style.fontFamily = getFontFamily(lang);
  el.style.color = '#1E293B';
  el.innerHTML = html;
  return el;
}

function createRunningHeader(docTitle: string, lang: Lang, isFirstPage: boolean): HTMLElement {
  const header = document.createElement('div');
  header.dir = lang === 'ar' ? 'rtl' : 'ltr';
  header.style.height = `${PAGE_HEADER_HEIGHT}px`;
  header.style.padding = `16px ${PAGE_PADDING_X}px 8px ${PAGE_PADDING_X}px`;
  header.style.boxSizing = 'border-box';
  header.style.display = 'flex';
  header.style.alignItems = 'center';
  header.style.justifyContent = 'space-between';
  header.style.borderBottom = isFirstPage ? 'none' : '1.5px solid #B3E5FC';
  header.style.fontFamily = getFontFamily(lang);

  const brandLabel = lang === 'ar' ? 'منصة الوعي الذكي' : 'Smart Awareness Platform';
  header.innerHTML = isFirstPage
    ? `
      <span style="font-size:11px;font-weight:700;color:#0288D1;">${escapeHtml(brandLabel)}</span>
      <span style="font-size:10px;font-weight:600;color:#64748B;">${escapeHtml(UI_STRINGS.brandSubtitle[lang])}</span>
    `
    : `
      <span style="font-size:11px;font-weight:800;color:#0D47A1;">${escapeHtml(brandLabel)}</span>
      <span style="font-size:11px;font-weight:700;color:#0288D1;max-width:440px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(docTitle)}</span>
    `;
  return header;
}

function createRunningFooter(pageIndex: number, totalPages: number, lang: Lang): HTMLElement {
  const footer = document.createElement('div');
  footer.dir = lang === 'ar' ? 'rtl' : 'ltr';
  footer.style.height = `${PAGE_FOOTER_HEIGHT}px`;
  footer.style.padding = `8px ${PAGE_PADDING_X}px 14px ${PAGE_PADDING_X}px`;
  footer.style.boxSizing = 'border-box';
  footer.style.display = 'flex';
  footer.style.alignItems = 'center';
  footer.style.justifyContent = 'space-between';
  footer.style.borderTop = '1px solid #E2E8F0';
  footer.style.fontFamily = getFontFamily(lang);

  const dateText = new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const pageText =
    lang === 'ar'
      ? `صفحة ${pageIndex} من ${totalPages}`
      : `Page ${pageIndex} of ${totalPages}`;
  const noteText =
    lang === 'ar'
      ? 'مستند توعوي — مشروع الوعي الذكي'
      : 'Awareness Document — Smart Awareness';

  footer.innerHTML = `
    <span style="font-size:10px;font-weight:600;color:#64748B;">${escapeHtml(noteText)} · ${escapeHtml(dateText)}</span>
    <span style="font-size:10px;font-weight:700;color:#0D47A1;">${escapeHtml(pageText)}</span>
  `;
  return footer;
}

async function waitForImages(container: HTMLElement): Promise<void> {
  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          const timer = window.setTimeout(resolve, 2500);
          img.onload = () => {
            window.clearTimeout(timer);
            resolve();
          };
          img.onerror = () => {
            window.clearTimeout(timer);
            resolve();
          };
        })
    )
  );
}

async function capturePageAsJpeg(pageEl: HTMLElement): Promise<string> {
  try {
    return await domToJpeg(pageEl, {
      width: A4_WIDTH_PX,
      height: A4_HEIGHT_PX,
      scale: 2,
      quality: 0.92,
      backgroundColor: '#ffffff',
      timeout: 8000,
    });
  } catch {
    return await domToJpeg(pageEl, {
      width: A4_WIDTH_PX,
      height: A4_HEIGHT_PX,
      scale: 2,
      quality: 0.92,
      backgroundColor: '#ffffff',
      font: false,
      timeout: 8000,
    });
  }
}

function triggerFileDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function generateAndDownloadPdf(options: {
  docTitle: string;
  lang: Lang;
  filename: string;
  blocks: HTMLElement[];
}): Promise<void> {
  const { docTitle, lang, filename, blocks } = options;

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Ignore font readiness errors and proceed with available fonts
  }

  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.position = 'fixed';
  host.style.left = '-99999px';
  host.style.top = '0';
  host.style.width = `${A4_WIDTH_PX}px`;
  host.style.pointerEvents = 'none';
  host.style.zIndex = '-1';
  host.style.background = '#ffffff';
  document.body.appendChild(host);

  try {
    // Stage 1: Measure every block height cleanly
    const measureBox = document.createElement('div');
    measureBox.dir = lang === 'ar' ? 'rtl' : 'ltr';
    measureBox.style.width = `${CONTENT_WIDTH_PX}px`;
    measureBox.style.padding = '0';
    measureBox.style.margin = '0';
    measureBox.style.fontFamily = getFontFamily(lang);
    host.appendChild(measureBox);

    blocks.forEach((b) => {
      b.style.marginBottom = `${BLOCK_GAP_PX}px`;
      measureBox.appendChild(b);
    });

    await waitForImages(measureBox);

    const heights = blocks.map((b) => b.getBoundingClientRect().height + BLOCK_GAP_PX);

    // Stage 2: Paginate blocks into A4 pages without cutting blocks mid-way
    const pagesBlocks: HTMLElement[][] = [];
    let currentPage: HTMLElement[] = [];
    let currentHeight = 0;

    blocks.forEach((block, index) => {
      const h = heights[index];
      if (currentPage.length > 0 && currentHeight + h > MAX_CONTENT_HEIGHT_PX) {
        pagesBlocks.push(currentPage);
        currentPage = [block];
        currentHeight = h;
      } else {
        currentPage.push(block);
        currentHeight += h;
      }
    });
    if (currentPage.length > 0) {
      pagesBlocks.push(currentPage);
    }

    // Remove measure box before building pages
    host.removeChild(measureBox);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const totalPages = pagesBlocks.length;

    for (let i = 0; i < totalPages; i++) {
      const pageEl = document.createElement('div');
      pageEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
      pageEl.style.width = `${A4_WIDTH_PX}px`;
      pageEl.style.height = `${A4_HEIGHT_PX}px`;
      pageEl.style.background = '#ffffff';
      pageEl.style.display = 'flex';
      pageEl.style.flexDirection = 'column';
      pageEl.style.justifyContent = 'space-between';
      pageEl.style.boxSizing = 'border-box';
      pageEl.style.overflow = 'hidden';
      pageEl.style.fontFamily = getFontFamily(lang);

      const header = createRunningHeader(docTitle, lang, i === 0);
      const body = document.createElement('div');
      body.style.flex = '1';
      body.style.padding = `14px ${PAGE_PADDING_X}px`;
      body.style.boxSizing = 'border-box';
      body.style.overflow = 'hidden';

      pagesBlocks[i].forEach((b, bIdx) => {
        b.style.marginBottom = bIdx === pagesBlocks[i].length - 1 ? '0px' : `${BLOCK_GAP_PX}px`;
        body.appendChild(b);
      });

      const footer = createRunningFooter(i + 1, totalPages, lang);

      pageEl.appendChild(header);
      pageEl.appendChild(body);
      pageEl.appendChild(footer);
      host.appendChild(pageEl);

      const imgData = await capturePageAsJpeg(pageEl);
      if (i > 0) {
        pdf.addPage();
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

      host.removeChild(pageEl);
    }

    const pdfBlob = pdf.output('blob');
    triggerFileDownload(pdfBlob, filename);
  } finally {
    if (host.parentNode) {
      host.parentNode.removeChild(host);
    }
  }
}

function sectionTitleHtml(title: string, accentColor = '#0D47A1'): string {
  return `
    <div style="padding:10px 14px;border-radius:12px;background:#E3F2FD;border-inline-start:5px solid ${accentColor};margin-bottom:2px;">
      <h2 style="margin:0;font-size:17px;font-weight:800;color:${accentColor};">${escapeHtml(title)}</h2>
    </div>
  `;
}

export async function exportSectorToPdf(sector: SectorData, lang: Lang): Promise<void> {
  const blocks: HTMLElement[] = [];

  // 1. Hero Cover Banner
  const guideLabel = lang === 'ar' ? 'دليل القطاع المتخصص' : 'Dedicated Sector Guide';
  blocks.push(
    createBlock(
      `
      <div style="border-radius:18px;background:linear-gradient(135deg,#0D47A1 0%,#0288D1 100%);color:#FFFFFF;padding:22px 24px;display:flex;align-items:center;gap:18px;box-sizing:border-box;">
        <div style="flex:1;">
          <div style="font-size:11px;font-weight:700;color:#FFE082;margin-bottom:6px;">${escapeHtml(guideLabel)}</div>
          <h1 style="margin:0 0 8px 0;font-size:24px;font-weight:800;line-height:1.3;color:#FFFFFF;">${escapeHtml(sector.name[lang])}</h1>
          <p style="margin:0;font-size:13px;line-height:1.6;color:#E3F2FD;">${escapeHtml(sector.shortDesc[lang])}</p>
        </div>
        <img src="${escapeHtml(sector.image)}" alt="${escapeHtml(sector.name[lang])}" style="width:140px;height:105px;object-fit:cover;border-radius:12px;border:2px solid rgba(255,255,255,0.35);flex-shrink:0;" />
      </div>
      `,
      lang
    )
  );

  // 2. Introduction
  blocks.push(
    createBlock(
      `
      <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #B3E5FC;padding:16px 18px;">
        <h2 style="margin:0 0 10px 0;font-size:16px;font-weight:800;color:#0D47A1;">
          ${escapeHtml(lang === 'ar' ? 'أولًا: مقدمة القطاع' : '1. Sector Introduction')}
        </h2>
        <p style="margin:0 0 8px 0;font-size:12.5px;line-height:1.75;color:#1E293B;">${escapeHtml(sector.introParagraphs[0][lang])}</p>
        <p style="margin:0;font-size:12.5px;line-height:1.75;color:#1E293B;">${escapeHtml(sector.introParagraphs[1][lang])}</p>
      </div>
      `,
      lang
    )
  );

  // 3. Role of AI
  blocks.push(
    createBlock(
      sectionTitleHtml(
        lang === 'ar' ? 'ثانيًا: دور الذكاء الاصطناعي في هذا القطاع' : '2. Role of AI in This Sector',
        '#0D47A1'
      ),
      lang
    )
  );

  for (let i = 0; i < sector.roles.length; i += 2) {
    const pair = sector.roles.slice(i, i + 2);
    const cardsHtml = pair
      .map(
        (role, idx) => `
        <div style="flex:1;border-radius:12px;background:#F4FAFF;border:1px solid #B3E5FC;padding:12px 14px;box-sizing:border-box;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="width:22px;height:22px;border-radius:6px;background:#0288D1;color:#FFFFFF;font-size:11px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${i + idx + 1}</span>
            <h3 style="margin:0;font-size:13px;font-weight:800;color:#0D47A1;">${escapeHtml(role.title[lang])}</h3>
          </div>
          <p style="margin:0;font-size:11.8px;line-height:1.65;color:#1E293B;">${escapeHtml(role.description[lang])}</p>
        </div>
      `
      )
      .join('');
    blocks.push(
      createBlock(`<div style="display:flex;gap:12px;align-items:stretch;">${cardsHtml}</div>`, lang)
    );
  }

  // 4. Risks
  blocks.push(
    createBlock(
      sectionTitleHtml(
        lang === 'ar' ? 'ثالثًا: المخاطر والتحديات الموثقة' : '3. Risks & Documented Challenges',
        '#C62828'
      ),
      lang
    )
  );

  sector.risks.forEach((risk, idx) => {
    const diffLabel =
      risk.difficulty === 'beginner'
        ? UI_STRINGS.common.beginner[lang]
        : risk.difficulty === 'intermediate'
          ? UI_STRINGS.common.intermediate[lang]
          : UI_STRINGS.common.advanced[lang];
    const tagLabel =
      risk.exampleType === 'documented'
        ? UI_STRINGS.common.documentedTag[lang]
        : UI_STRINGS.common.illustrativeTag[lang];
    const harmPrefix =
      lang === 'ar' ? 'الضرر المحتمل عند التجاهل: ' : 'Potential Harm if Ignored: ';

    blocks.push(
      createBlock(
        `
        <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #EF9A9A;padding:14px 16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px;">
            <h3 style="margin:0;font-size:14px;font-weight:800;color:#C62828;">${idx + 1}. ${escapeHtml(risk.title[lang])}</h3>
            <span style="font-size:10.5px;font-weight:700;color:#0D47A1;background:#E3F2FD;padding:2px 8px;border-radius:6px;flex-shrink:0;">${escapeHtml(diffLabel)}</span>
          </div>
          <p style="margin:0 0 8px 0;font-size:12px;line-height:1.65;color:#1E293B;">${escapeHtml(risk.description[lang])}</p>
          <div style="border-radius:10px;background:#FFF6F6;border:1px solid #FFCDD2;padding:10px 12px;margin-bottom:8px;">
            <div style="font-size:10.5px;font-weight:800;color:#C62828;margin-bottom:3px;">${escapeHtml(tagLabel)}</div>
            <p style="margin:0;font-size:11.5px;line-height:1.6;color:#1E293B;">${escapeHtml(risk.exampleText[lang])}</p>
            ${
              risk.exampleSource
                ? `<div style="margin-top:4px;font-size:10.5px;font-weight:700;color:#0288D1;">${escapeHtml(risk.exampleSource[lang])}</div>`
                : ''
            }
          </div>
          <div style="border-radius:10px;background:#F4FAFF;border:1px solid #B3E5FC;padding:8px 12px;font-size:11.5px;line-height:1.6;">
            <strong style="color:#0D47A1;">${escapeHtml(harmPrefix)}</strong>
            <span style="color:#1E293B;">${escapeHtml(risk.potentialHarm[lang])}</span>
          </div>
        </div>
        `,
        lang
      )
    );
  });

  // 5. Practical Controls
  blocks.push(
    createBlock(
      sectionTitleHtml(
        lang === 'ar' ? 'رابعًا: الضوابط والحلول العملية' : '4. Practical Controls & Solutions',
        '#1B7F56'
      ),
      lang
    )
  );

  sector.controls.forEach((ctrl, idx) => {
    const stepsHtml = ctrl.steps
      .map(
        (st) =>
          `<div style="padding:6px 10px;border-radius:8px;background:#F4FAFF;border:1px solid #E3F2FD;font-size:11.5px;line-height:1.55;color:#1E293B;margin-bottom:5px;">${escapeHtml(st[lang])}</div>`
      )
      .join('');
    const examplePrefix = lang === 'ar' ? 'مثال عملي: ' : 'Practical Example: ';

    blocks.push(
      createBlock(
        `
        <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #81C784;padding:14px 16px;">
          <h3 style="margin:0 0 6px 0;font-size:14px;font-weight:800;color:#1B7F56;">${idx + 1}. ${escapeHtml(ctrl.title[lang])}</h3>
          <p style="margin:0 0 8px 0;font-size:12px;line-height:1.65;color:#1E293B;">${escapeHtml(ctrl.description[lang])}</p>
          <div style="font-size:11px;font-weight:700;color:#0D47A1;margin-bottom:5px;">${escapeHtml(lang === 'ar' ? 'خطوات التطبيق:' : 'Implementation Steps:')}</div>
          ${stepsHtml}
          <div style="border-radius:10px;background:#EEF9F3;border:1px solid #A5D6A7;padding:9px 12px;font-size:11.5px;line-height:1.6;margin-top:4px;">
            <strong style="color:#1B7F56;">${escapeHtml(examplePrefix)}</strong>
            <span style="color:#1E293B;">${escapeHtml(ctrl.practicalExample[lang])}</span>
          </div>
        </div>
        `,
        lang
      )
    );
  });

  // 6. When to use vs avoid
  const appropriateItems = sector.whenToUse.appropriate
    .map((item) => `<li style="margin-bottom:6px;line-height:1.55;">✓ ${escapeHtml(item[lang])}</li>`)
    .join('');
  const avoidItems = sector.whenToUse.avoid
    .map((item) => `<li style="margin-bottom:6px;line-height:1.55;">✕ ${escapeHtml(item[lang])}</li>`)
    .join('');

  blocks.push(
    createBlock(
      `
      <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #B3E5FC;padding:16px 18px;">
        <h2 style="margin:0 0 12px 0;font-size:16px;font-weight:800;color:#0D47A1;">
          ${escapeHtml(
            lang === 'ar'
              ? 'خامسًا: متى يكون استخدام أداة الذكاء الاصطناعي مناسبًا ومتى يجب تجنبه؟'
              : '5. When to Use AI vs. When to Avoid It'
          )}
        </h2>
        <div style="display:flex;gap:12px;align-items:stretch;">
          <div style="flex:1;border-radius:12px;background:#EEF9F3;border:1.5px solid #81C784;padding:12px 14px;">
            <h3 style="margin:0 0 8px 0;font-size:13.5px;font-weight:800;color:#1B7F56;">
              ${escapeHtml(lang === 'ar' ? 'مناسب للاستخدام' : 'Appropriate to Use')}
            </h3>
            <ul style="margin:0;padding:0;list-style:none;font-size:11.5px;color:#1E293B;">${appropriateItems}</ul>
          </div>
          <div style="flex:1;border-radius:12px;background:#FFF6F6;border:1.5px solid #EF9A9A;padding:12px 14px;">
            <h3 style="margin:0 0 8px 0;font-size:13.5px;font-weight:800;color:#C62828;">
              ${escapeHtml(lang === 'ar' ? 'يجب تجنبه' : 'Should Be Avoided')}
            </h3>
            <ul style="margin:0;padding:0;list-style:none;font-size:11.5px;color:#1E293B;">${avoidItems}</ul>
          </div>
        </div>
      </div>
      `,
      lang
    )
  );

  // 7. Case Study
  blocks.push(
    createBlock(
      `
      <div style="border-radius:14px;background:linear-gradient(135deg,#0D47A1 0%,#0288D1 100%);color:#FFFFFF;padding:16px 18px;">
        <div style="font-size:10.5px;font-weight:700;color:#FFE082;margin-bottom:4px;">
          ${escapeHtml(lang === 'ar' ? 'سادسًا: دراسة حالة واقعية موثقة' : '6. Documented Case Study')}
        </div>
        <h2 style="margin:0 0 8px 0;font-size:16px;font-weight:800;color:#FFFFFF;">${escapeHtml(sector.caseStudy.title[lang])}</h2>
        <p style="margin:0 0 10px 0;font-size:12px;line-height:1.7;color:#E3F2FD;">${escapeHtml(sector.caseStudy.summary[lang])}</p>
        <div style="border-top:1px solid rgba(255,255,255,0.25);padding-top:8px;font-size:11px;color:#B3E5FC;">
          ${escapeHtml(lang === 'ar' ? 'المصدر الموثق: ' : 'Verified Source: ')}${escapeHtml(sector.caseStudy.sourceName[lang])}
        </div>
      </div>
      `,
      lang
    )
  );

  // 8. All FAQs Expanded
  blocks.push(
    createBlock(
      sectionTitleHtml(
        lang === 'ar' ? 'سابعًا: الأسئلة الشائعة في القطاع' : '7. Sector Frequently Asked Questions',
        '#0D47A1'
      ),
      lang
    )
  );

  sector.faqs.forEach((faq, idx) => {
    blocks.push(
      createBlock(
        `
        <div style="border-radius:12px;background:#FFFFFF;border:1.5px solid #B3E5FC;padding:12px 14px;">
          <div style="font-size:13px;font-weight:800;color:#0D47A1;margin-bottom:5px;">${idx + 1}. ${escapeHtml(faq.question[lang])}</div>
          <p style="margin:0;font-size:11.8px;line-height:1.65;color:#1E293B;">${escapeHtml(faq.answer[lang])}</p>
        </div>
        `,
        lang
      )
    );
  });

  // 9. Golden Tip & Sources
  blocks.push(
    createBlock(
      `
      <div style="border-radius:14px;background:#FFF9EB;border:2px solid #D9A441;padding:14px 18px;">
        <div style="font-size:13px;font-weight:800;color:#0D47A1;margin-bottom:4px;">
          ★ ${escapeHtml(lang === 'ar' ? 'النصيحة الذهبية للقطاع' : 'Sector Golden Advice')}
        </div>
        <p style="margin:0;font-size:13px;font-weight:700;line-height:1.65;color:#1E293B;">«${escapeHtml(sector.goldenTip[lang])}»</p>
      </div>
      `,
      lang
    )
  );

  const sourcesHtml = sector.sources
    .map(
      (src) => `
      <div style="flex:1;border-radius:10px;background:#F4FAFF;border:1px solid #B3E5FC;padding:10px 12px;">
        <div style="font-size:10.5px;font-weight:700;color:#0288D1;margin-bottom:3px;">${escapeHtml(src.publisher[lang])}</div>
        <div style="font-size:11.5px;font-weight:700;color:#0D47A1;line-height:1.45;margin-bottom:4px;">${escapeHtml(src.title[lang])}</div>
        <div style="font-size:9.5px;color:#475569;word-break:break-all;">${escapeHtml(src.url)}</div>
      </div>
    `
    )
    .join('');

  blocks.push(
    createBlock(
      `
      <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #B3E5FC;padding:14px 16px;">
        <h2 style="margin:0 0 10px 0;font-size:15px;font-weight:800;color:#0D47A1;">
          ${escapeHtml(lang === 'ar' ? 'ثامنًا: المصادر والمراجع الموثوقة' : '8. Verified Authoritative Sources')}
        </h2>
        <div style="display:flex;gap:10px;align-items:stretch;">${sourcesHtml}</div>
      </div>
      `,
      lang
    )
  );

  await generateAndDownloadPdf({
    docTitle: sector.name[lang],
    lang,
    filename: `smart-awareness-${sector.id}-${lang}.pdf`,
    blocks,
  });
}

export async function exportLibraryToPdf(lang: Lang): Promise<void> {
  const blocks: HTMLElement[] = [];

  // 1. Header Banner
  blocks.push(
    createBlock(
      `
      <div style="border-radius:18px;background:linear-gradient(135deg,#0D47A1 0%,#0288D1 100%);color:#FFFFFF;padding:22px 24px;">
        <div style="font-size:11px;font-weight:700;color:#FFE082;margin-bottom:6px;">
          ${escapeHtml(lang === 'ar' ? 'مكتبة معرفية منظمة' : 'Curated Knowledge Library')}
        </div>
        <h1 style="margin:0 0 8px 0;font-size:24px;font-weight:800;color:#FFFFFF;">
          ${escapeHtml(UI_STRINGS.nav.library[lang])}
        </h1>
        <p style="margin:0;font-size:13px;line-height:1.65;color:#E3F2FD;">
          ${escapeHtml(
            lang === 'ar'
              ? 'موضوعات مقترحة للعروض التوعوية القصيرة، وأفكار إنفوجرافيك، وخمسة مصادر فيديو تعليمية حقيقية من جامعات ومؤسسات علمية موثوقة.'
              : 'Awareness presentation outlines, infographic concepts, and five verified educational video resources from trusted institutions.'
          )}
        </p>
      </div>
      `,
      lang
    )
  );

  // 2. Presentations
  blocks.push(
    createBlock(
      sectionTitleHtml(
        lang === 'ar'
          ? '1. ثلاثة موضوعات مقترحة لعروض توعوية قصيرة'
          : '1. Three Awareness Presentation Topics',
        '#0D47A1'
      ),
      lang
    )
  );

  LIBRARY_PRESENTATIONS.forEach((pres, idx) => {
    const outlineHtml = pres.slidesOutline
      .map(
        (s) =>
          `<li style="padding:5px 9px;border-radius:7px;background:#F4FAFF;border:1px solid #E3F2FD;margin-bottom:4px;font-size:11.5px;color:#1E293B;">${escapeHtml(s[lang])}</li>`
      )
      .join('');

    blocks.push(
      createBlock(
        `
        <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #B3E5FC;padding:14px 16px;">
          <div style="font-size:10.5px;font-weight:700;color:#0288D1;margin-bottom:4px;">${escapeHtml(pres.duration[lang])} · ${escapeHtml(pres.audience[lang])}</div>
          <h3 style="margin:0 0 6px 0;font-size:15px;font-weight:800;color:#0D47A1;">${idx + 1}. ${escapeHtml(pres.title[lang])}</h3>
          <p style="margin:0 0 8px 0;font-size:12px;line-height:1.6;color:#1E293B;">${escapeHtml(pres.coreIdea[lang])}</p>
          <div style="font-size:11px;font-weight:700;color:#0D47A1;margin-bottom:4px;">
            ${escapeHtml(lang === 'ar' ? 'محاور العرض المقترحة:' : 'Proposed Slide Outline:')}
          </div>
          <ul style="margin:0 0 8px 0;padding:0;list-style:none;">${outlineHtml}</ul>
          <div style="border-radius:9px;background:#EEF9F3;border:1px solid #A5D6A7;padding:8px 11px;font-size:11.5px;line-height:1.55;">
            <strong style="color:#1B7F56;">${escapeHtml(lang === 'ar' ? 'مثال تطبيقي: ' : 'Practical Example: ')}</strong>
            <span style="color:#1E293B;">${escapeHtml(pres.practicalExample[lang])}</span>
          </div>
          <div style="margin-top:6px;font-size:10px;color:#0288D1;word-break:break-all;">
            ${escapeHtml(pres.referenceTitle[lang])} — ${escapeHtml(pres.referenceUrl)}
          </div>
        </div>
        `,
        lang
      )
    );
  });

  // 3. Infographics
  blocks.push(
    createBlock(
      sectionTitleHtml(
        lang === 'ar'
          ? '2. ثلاث أفكار لإنفوجرافيك توعوي'
          : '2. Three Awareness Infographic Concepts',
        '#0288D1'
      ),
      lang
    )
  );

  LIBRARY_INFOGRAPHICS.forEach((inf, idx) => {
    const stepsHtml = inf.steps
      .map(
        (st) =>
          `<div style="padding:6px 10px;border-radius:8px;background:#F4FAFF;border:1px solid #B3E5FC;margin-bottom:4px;font-size:11.5px;color:#1E293B;">${escapeHtml(st[lang])}</div>`
      )
      .join('');

    blocks.push(
      createBlock(
        `
        <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #B3E5FC;padding:14px 16px;">
          <div style="font-size:10.5px;font-weight:700;color:#0288D1;margin-bottom:4px;">${escapeHtml(inf.focus[lang])}</div>
          <h3 style="margin:0 0 6px 0;font-size:15px;font-weight:800;color:#0D47A1;">${idx + 1}. ${escapeHtml(inf.title[lang])}</h3>
          <p style="margin:0 0 8px 0;font-size:12px;line-height:1.6;color:#1E293B;">${escapeHtml(inf.coreIdea[lang])}</p>
          ${stepsHtml}
          <div style="border-radius:9px;background:#FFF9EB;border:1px solid #D9A441;padding:8px 11px;font-size:11.5px;line-height:1.55;margin-top:6px;color:#1E293B;">
            ${escapeHtml(inf.example[lang])}
          </div>
          <div style="margin-top:6px;font-size:10px;color:#0288D1;word-break:break-all;">
            ${escapeHtml(inf.referenceTitle[lang])} — ${escapeHtml(inf.referenceUrl)}
          </div>
        </div>
        `,
        lang
      )
    );
  });

  // 4. Educational Videos
  blocks.push(
    createBlock(
      sectionTitleHtml(
        lang === 'ar'
          ? '3. خمسة فيديوهات ومقررات مرئية حقيقية من جهات موثوقة'
          : '3. Five Verified Educational Video Resources',
        '#0D47A1'
      ),
      lang
    )
  );

  LIBRARY_VIDEOS.forEach((vid, idx) => {
    const takeawaysHtml = vid.keyTakeaways
      .map(
        (kt) =>
          `<li style="padding:4px 8px;border-radius:6px;background:#F4FAFF;border:1px solid #E3F2FD;margin-bottom:4px;font-size:11.3px;color:#1E293B;">${escapeHtml(kt[lang])}</li>`
      )
      .join('');

    blocks.push(
      createBlock(
        `
        <div style="border-radius:14px;background:#FFFFFF;border:1.5px solid #B3E5FC;padding:14px 16px;">
          <div style="font-size:10.5px;font-weight:700;color:#0288D1;margin-bottom:4px;">${escapeHtml(vid.publisher[lang])}</div>
          <h3 style="margin:0 0 6px 0;font-size:14.5px;font-weight:800;color:#0D47A1;">${idx + 1}. ${escapeHtml(vid.title[lang])}</h3>
          <p style="margin:0 0 6px 0;font-size:12px;line-height:1.6;color:#1E293B;">${escapeHtml(vid.description[lang])}</p>
          <div style="border-radius:8px;background:#E3F2FD;padding:7px 10px;font-size:11.5px;font-weight:600;color:#0D47A1;margin-bottom:7px;">
            ${escapeHtml(vid.coreIdea[lang])}
          </div>
          <ul style="margin:0 0 6px 0;padding:0;list-style:none;">${takeawaysHtml}</ul>
          <div style="font-size:10px;color:#0288D1;word-break:break-all;">${escapeHtml(vid.watchUrl)}</div>
        </div>
        `,
        lang
      )
    );
  });

  await generateAndDownloadPdf({
    docTitle: UI_STRINGS.nav.library[lang],
    lang,
    filename: `smart-awareness-library-${lang}.pdf`,
    blocks,
  });
}
