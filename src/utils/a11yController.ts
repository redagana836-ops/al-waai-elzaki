import type { Lang } from '../types';

export type VoiceGender = 'female' | 'male';
export type SpeechSpeed = 'slow' | 'normal' | 'fast';

export interface ReadableSegment {
  text: string;
  element: HTMLElement;
  sectionElement: HTMLElement | null;
  sectionLabel: string;
}

export interface SkipResult {
  skippedFromLabel: string;
  targetElement: HTMLElement;
  targetLabel: string;
  focusElement: HTMLElement;
}

const AR_LETTER_NAMES: Record<string, string> = {
  a: 'إيه',
  b: 'بي',
  c: 'سي',
  d: 'دي',
  e: 'إي',
  f: 'إف',
  g: 'جي',
  h: 'إتش',
  i: 'آي',
  j: 'جيه',
  k: 'كيه',
  l: 'إل',
  m: 'إم',
  n: 'إن',
  o: 'أو',
  p: 'بي',
  q: 'كيو',
  r: 'آر',
  s: 'إس',
  t: 'تي',
  u: 'يو',
  v: 'في',
  w: 'دبليو',
  x: 'إكس',
  y: 'واي',
  z: 'زد',
  '0': 'صفر',
  '1': 'واحد',
  '2': 'اثنان',
  '3': 'ثلاثة',
  '4': 'أربعة',
  '5': 'خمسة',
  '6': 'ستة',
  '7': 'سبعة',
  '8': 'ثمانية',
  '9': 'تسعة',
  '.': 'نقطة',
  _: 'شرطة سفلية',
  '-': 'شرطة',
  '+': 'زائد',
};

const AR_COMMON_DOMAINS: Record<string, string> = {
  'gmail.com': 'جيميل دوت كوم',
  'outlook.com': 'أوت لوك دوت كوم',
  'yahoo.com': 'ياهو دوت كوم',
  'university.edu': 'يونيفيرسيتي دوت إي دي يو',
};

export function formatEmailForSpeech(email: string, lang: Lang): string {
  const parts = email.split('@');
  if (parts.length !== 2) return email;
  const [local, domain] = parts;

  if (lang === 'ar') {
    const spelledLocal = Array.from(local.toLowerCase())
      .map((ch) => AR_LETTER_NAMES[ch] ?? ch)
      .join('، ');
    const lowerDomain = domain.toLowerCase();
    const spokenDomain =
      AR_COMMON_DOMAINS[lowerDomain] ??
      lowerDomain
        .split('.')
        .map((seg) =>
          seg.length <= 3
            ? Array.from(seg)
                .map((c) => AR_LETTER_NAMES[c] ?? c)
                .join('، ')
            : seg
        )
        .join(' دوت ');
    return `البريد الإلكتروني: ${spelledLocal}، آت ${spokenDomain}`;
  }

  const spelledLocal = Array.from(local)
    .map((ch) => (ch === '.' ? 'dot' : ch === '_' ? 'underscore' : ch === '-' ? 'dash' : ch))
    .join(', ');
  const spokenDomain = domain.replace(/\./g, ' dot ');
  return `Email address: ${spelledLocal}, at ${spokenDomain}`;
}

export function formatTextForSpeech(raw: string, lang: Lang): string {
  let out = raw.replace(/\s+/g, ' ').trim();
  if (!out) return '';

  out = out.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (match) =>
    formatEmailForSpeech(match, lang)
  );

  if (lang === 'ar') {
    out = out.replace(/(\d+)\s*%/g, '$1 في المئة');
    out = out.replace(/\s*·\s*/g, '، ');
    out = out.replace(/\s*\|\s*/g, '، ');
  } else {
    out = out.replace(/(\d+)\s*%/g, '$1 percent');
    out = out.replace(/\s*·\s*/g, ', ');
    out = out.replace(/\s*\|\s*/g, ', ');
  }

  return out;
}

export function isElementVisible(el: Element | null): el is HTMLElement {
  if (!el || !(el instanceof HTMLElement)) return false;
  if (el.hasAttribute('hidden') || el.getAttribute('aria-hidden') === 'true') return false;
  if (el.hasAttribute('data-skip-section-btn')) return false;

  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') {
    return false;
  }
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return false;
  // Ignore visually sr-only helpers unless explicitly visible
  if (rect.width <= 2 && rect.height <= 2 && style.overflow === 'hidden') return false;
  return true;
}

function getReadableTextForControl(el: HTMLElement): string {
  const aria = el.getAttribute('aria-label')?.trim();
  if (aria) return aria;
  const labelledBy = el.getAttribute('aria-labelledby');
  if (labelledBy) {
    const labelEl = document.getElementById(labelledBy);
    if (labelEl?.innerText?.trim()) return labelEl.innerText.trim();
  }
  const clone = el.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('[aria-hidden="true"], svg').forEach((n) => n.remove());
  const text = (clone.textContent || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
  return text;
}

export function getSectionLabel(el: Element, lang: Lang): string {
  const custom = el.getAttribute('data-a11y-section')?.trim();
  if (custom) return custom;
  const aria = el.getAttribute('aria-label')?.trim();
  if (aria) return aria;
  const heading = el.querySelector('h1, h2, h3');
  if (heading instanceof HTMLElement) {
    const t = getReadableTextForControl(heading);
    if (t) return t;
  }
  if (el.tagName === 'FOOTER') {
    return lang === 'ar' ? 'تذييل الصفحة وروابط التواصل' : 'Page Footer and Contact Links';
  }
  return lang === 'ar' ? 'القسم التالي' : 'Next Section';
}

export function collectSemanticQueue(lang: Lang): ReadableSegment[] {
  const activeDialog = document.querySelector('[role="dialog"][aria-modal="true"]');
  const root =
    activeDialog instanceof HTMLElement && isElementVisible(activeDialog)
      ? activeDialog
      : document.getElementById('main-content');
  if (!root) return [];

  const segments: ReadableSegment[] = [];
  let lastAnnouncedSection: HTMLElement | null = null;
  const seenImages = new Set<HTMLImageElement>();

  const announceSectionIfNeeded = (el: HTMLElement) => {
    const sec = el.closest('section, [data-skip-target], footer') as HTMLElement | null;
    if (sec && sec !== lastAnnouncedSection && root.contains(sec)) {
      lastAnnouncedSection = sec;
      const label = getSectionLabel(sec, lang);
      const prefix = lang === 'ar' ? 'قسم' : 'Section:';
      const spokenLabel = formatTextForSpeech(
        label.startsWith('قسم') || label.startsWith('Section') ? label : `${prefix} ${label}`,
        lang
      );
      if (spokenLabel) {
        segments.push({
          text: spokenLabel,
          element: sec,
          sectionElement: sec,
          sectionLabel: label,
        });
      }
    }
    return sec;
  };

  // Strict reading order per section / block: Title -> Text -> Controls/Links -> Images
  const visitContainer = (container: HTMLElement) => {
    if (!isElementVisible(container)) return;

    const tags = container.querySelectorAll(
      'h1, h2, h3, h4, p, li, dt, dd, th, td, label, button, a[href], img, [role="status"]'
    );

    const orderedNodes = Array.from(tags).filter((node): node is HTMLElement => {
      if (!(node instanceof HTMLElement)) return false;
      if (node.closest('[aria-hidden="true"]')) return false;
      if (node.hasAttribute('data-skip-section-btn')) return false;
      if (!isElementVisible(node)) return false;
      // Avoid duplicate reading if a heading/link sits inside an already read button or vice versa
      if (node.tagName !== 'IMG' && node.closest('button, a[href]') && node !== node.closest('button, a[href]')) {
        return false;
      }
      return true;
    });

    // Ensure within each section, headings precede body text, interactive buttons/links, then visible images
    const groupedBySection = new Map<HTMLElement | null, {
      headings: HTMLElement[];
      texts: HTMLElement[];
      controls: HTMLElement[];
      images: HTMLElement[];
    }>();

    for (const node of orderedNodes) {
      const sec = (node.closest('section, [data-skip-target], footer') as HTMLElement | null) ?? container;
      if (!groupedBySection.has(sec)) {
        groupedBySection.set(sec, { headings: [], texts: [], controls: [], images: [] });
      }
      const bucket = groupedBySection.get(sec)!;
      const tag = node.tagName;
      if (tag === 'H1' || tag === 'H2' || tag === 'H3' || tag === 'H4') {
        bucket.headings.push(node);
      } else if (tag === 'IMG') {
        bucket.images.push(node);
      } else if (tag === 'BUTTON' || tag === 'A') {
        bucket.controls.push(node);
      } else {
        bucket.texts.push(node);
      }
    }

    for (const [sec, bucket] of groupedBySection.entries()) {
      const sectionEl = sec ?? container;
      const orderedInSection = [
        ...bucket.headings,
        ...bucket.texts,
        ...bucket.controls,
        ...bucket.images,
      ];

      for (const el of orderedInSection) {
        const currentSec = announceSectionIfNeeded(el) ?? sectionEl;
        const secLabel = getSectionLabel(currentSec, lang);
        const tag = el.tagName;

        if (tag === 'IMG') {
          const img = el as HTMLImageElement;
          if (seenImages.has(img)) continue;
          seenImages.add(img);
          const alt = img.getAttribute('alt')?.trim();
          if (!alt) continue;
          segments.push({
            text: formatTextForSpeech(
              lang === 'ar' ? `وصف الصورة: ${alt}` : `Image description: ${alt}`,
              lang
            ),
            element: img,
            sectionElement: currentSec,
            sectionLabel: secLabel,
          });
          continue;
        }

        if (tag === 'BUTTON') {
          const label = getReadableTextForControl(el);
          if (!label) continue;
          const clean = formatTextForSpeech(
            lang === 'ar' ? `زر ${label}` : `Button: ${label}`,
            lang
          );
          segments.push({
            text: clean,
            element: el,
            sectionElement: currentSec,
            sectionLabel: secLabel,
          });
          continue;
        }

        if (tag === 'A') {
          const label = getReadableTextForControl(el);
          const href = el.getAttribute('href') || '';
          if (!label) continue;
          const formatted = href.startsWith('mailto:')
            ? formatEmailForSpeech(href.replace(/^mailto:/i, '').split('?')[0], lang)
            : formatTextForSpeech(
                lang === 'ar' ? `رابط ${label}` : `Link: ${label}`,
                lang
              );
          segments.push({
            text: formatted,
            element: el,
            sectionElement: currentSec,
            sectionLabel: secLabel,
          });
          continue;
        }

        // Skip text nodes inside another text container we already captured
        if (el.parentElement && orderedInSection.includes(el.parentElement)) continue;

        const text = getReadableTextForControl(el);
        if (!text) continue;
        const formatted = formatTextForSpeech(text, lang);
        if (formatted) {
          segments.push({
            text: formatted,
            element: el,
            sectionElement: currentSec,
            sectionLabel: secLabel,
          });
        }
      }
    }
  };

  visitContainer(root);

  // Also include footer when reading main page
  if (!activeDialog) {
    const footer = document.querySelector('footer');
    if (footer instanceof HTMLElement && isElementVisible(footer)) {
      visitContainer(footer);
    }
  }

  return segments;
}

export function chunkReadableSegments(segments: ReadableSegment[], maxChars = 340): ReadableSegment[] {
  const chunks: ReadableSegment[] = [];
  let bufferText = '';
  let bufferAnchor: ReadableSegment | null = null;

  const flush = () => {
    if (bufferAnchor && bufferText.trim()) {
      chunks.push({
        ...bufferAnchor,
        text: bufferText.trim(),
      });
    }
    bufferText = '';
    bufferAnchor = null;
  };

  for (const seg of segments) {
    if (!seg.text.trim()) continue;
    const sameSection = bufferAnchor && bufferAnchor.sectionElement === seg.sectionElement;
    if (
      bufferAnchor &&
      (!sameSection || bufferText.length + seg.text.length + 2 > maxChars)
    ) {
      flush();
    }
    if (!bufferAnchor) {
      bufferAnchor = seg;
      bufferText = seg.text;
    } else {
      bufferText = `${bufferText}. ${seg.text}`;
    }
  }
  flush();
  return chunks;
}

export function findStartChunkIndex(chunks: ReadableSegment[]): number {
  if (chunks.length === 0) return 0;

  const active = document.activeElement;
  if (active instanceof HTMLElement && active !== document.body) {
    const main = document.getElementById('main-content');
    if (main?.contains(active)) {
      const directIdx = chunks.findIndex(
        (c) => c.element === active || c.element.contains(active) || active.contains(c.element)
      );
      if (directIdx >= 0) return directIdx;

      const activeSec = active.closest('section, [data-skip-target], footer');
      if (activeSec) {
        const secIdx = chunks.findIndex((c) => c.sectionElement === activeSec);
        if (secIdx >= 0) return secIdx;
      }
    }
  }

  // Otherwise start from the first visible block currently inside or just below the top of the viewport
  const topThreshold = 90;
  for (let i = 0; i < chunks.length; i++) {
    const rect = chunks[i].element.getBoundingClientRect();
    if (rect.height > 0 && rect.bottom > topThreshold && rect.top < window.innerHeight * 0.85) {
      return i;
    }
  }
  return 0;
}

export function getSkipTargets(): HTMLElement[] {
  const main = document.getElementById('main-content');
  const candidates: HTMLElement[] = [];

  if (main) {
    const found = main.querySelectorAll('section, [data-skip-target]');
    found.forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      if (!isElementVisible(el)) return;
      // Avoid nested sections already covered by parent skip target unless explicitly marked data-skip-target
      const parentSec = el.parentElement?.closest('section');
      if (parentSec && main.contains(parentSec) && !el.hasAttribute('data-skip-target')) return;
      candidates.push(el);
    });
  }

  const footer = document.querySelector('footer');
  if (footer instanceof HTMLElement && isElementVisible(footer)) {
    candidates.push(footer);
  }

  return candidates;
}

export function findFocusEntryForTarget(target: HTMLElement): HTMLElement {
  const explicit = target.querySelector('[data-section-entry]');
  if (explicit instanceof HTMLElement && isElementVisible(explicit)) {
    if (!explicit.hasAttribute('tabindex')) explicit.tabIndex = -1;
    return explicit;
  }

  const heading = target.querySelector('h1, h2, h3');
  if (heading instanceof HTMLElement && isElementVisible(heading)) {
    if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
    return heading;
  }

  const focusable = target.querySelector(
    'a[href]:not([data-skip-section-btn]), button:not([data-skip-section-btn]):not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled)'
  );
  if (focusable instanceof HTMLElement && isElementVisible(focusable)) {
    return focusable;
  }

  if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
  return target;
}

export function skipCurrentSection(
  lang: Lang,
  stopAnimations: boolean,
  sourceEl?: HTMLElement | null
): SkipResult | null {
  const targets = getSkipTargets();
  if (targets.length === 0) return null;

  const active = sourceEl ?? (document.activeElement as HTMLElement | null);
  let targetIndex = 0;
  let skippedFromLabel = lang === 'ar' ? 'القائمة العلوية' : 'Header Navigation';

  if (active && active !== document.body) {
    // 1) If focus is in header, drawer, floating menu, or sidebar <aside> outside #main-content -> jump to first main content section
    const inHeader = Boolean(active.closest('header, [data-skip-to-main-trigger]'));
    const inAsideSidebar = Boolean(
      active.closest('aside') && !document.getElementById('main-content')?.contains(active)
    );
    const inFloatingA11y = Boolean(active.closest('[data-a11y-panel]'));

    if (inHeader || inAsideSidebar || inFloatingA11y) {
      if (inAsideSidebar) {
        window.dispatchEvent(new CustomEvent('waai:close-drawer'));
      }
      targetIndex = 0;
      skippedFromLabel = inAsideSidebar
        ? lang === 'ar'
          ? 'القائمة الجانبية'
          : 'Sidebar Menu'
        : lang === 'ar'
          ? 'القائمة العلوية'
          : 'Top Navigation';
    } else {
      // 2) If inside an explicit carousel or long list group ([data-skip-group]), find the next target strictly AFTER that group
      const skipGroup = active.closest('[data-skip-group]') as HTMLElement | null;
      if (skipGroup) {
        const groupTarget =
          (skipGroup.getAttribute('data-skip-next')
            ? document.getElementById(skipGroup.getAttribute('data-skip-next')!)
            : null) ||
          targets.find((t) => !skipGroup.contains(t) && Boolean(skipGroup.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING));

        if (groupTarget instanceof HTMLElement) {
          targetIndex = targets.indexOf(groupTarget);
          skippedFromLabel = getSectionLabel(skipGroup, lang);
        } else {
          const parentTarget = skipGroup.closest('section, [data-skip-target], footer') as HTMLElement | null;
          const idx = parentTarget ? targets.indexOf(parentTarget) : -1;
          targetIndex = idx >= 0 ? (idx + 1) % targets.length : 0;
          skippedFromLabel = getSectionLabel(skipGroup, lang);
        }
      } else {
        // 3) Check which skip target contains current focused element
        let containingIdx = -1;
        for (let i = targets.length - 1; i >= 0; i--) {
          if (targets[i] === active || targets[i].contains(active)) {
            containingIdx = i;
            break;
          }
        }
        if (containingIdx >= 0) {
          skippedFromLabel = getSectionLabel(targets[containingIdx], lang);
          targetIndex = (containingIdx + 1) % targets.length;
        } else {
          // Focus might be on a sibling inside #main-content or on body -> detect by viewport scroll position
          targetIndex = detectViewportNextTargetIndex(targets, lang);
          skippedFromLabel =
            targetIndex > 0 ? getSectionLabel(targets[targetIndex - 1], lang) : skippedFromLabel;
        }
      }
    }
  } else {
    // No active element focused -> detect current visible section in viewport and move to next one
    targetIndex = detectViewportNextTargetIndex(targets, lang);
    skippedFromLabel =
      targetIndex > 0 ? getSectionLabel(targets[targetIndex - 1], lang) : skippedFromLabel;
  }

  const nextTarget = targets[targetIndex] ?? targets[0];
  const targetLabel = getSectionLabel(nextTarget, lang);
  const focusElement = findFocusEntryForTarget(nextTarget);

  if (typeof nextTarget.scrollIntoView === 'function') {
    nextTarget.scrollIntoView({
      behavior: stopAnimations ? 'auto' : 'smooth',
      block: 'start',
    });
  }
  focusElement.focus({ preventScroll: true });

  return {
    skippedFromLabel,
    targetElement: nextTarget,
    targetLabel,
    focusElement,
  };
}

function detectViewportNextTargetIndex(targets: HTMLElement[], _lang: Lang): number {
  const anchorY = 120;
  let currentIdx = -1;
  for (let i = 0; i < targets.length; i++) {
    const rect = targets[i].getBoundingClientRect();
    if (rect.top <= anchorY && rect.bottom > anchorY) {
      currentIdx = i;
      break;
    }
    if (rect.top > anchorY) {
      return i === 0 && window.scrollY < 40 ? 0 : i;
    }
  }
  if (currentIdx >= 0) {
    return (currentIdx + 1) % targets.length;
  }
  return 0;
}
