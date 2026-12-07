import type { Lang, PageRoute } from '../types';
import { SECTORS_DATA } from '../data/sectorsData';
import {
  ETHICS_QUIZ_QUESTIONS,
  GLOSSARY_TERMS,
  HOME_FAQS,
  INTERNATIONAL_DOCS,
  INTRO_VIDEO,
  JOURNEY_QUIZ_QUESTIONS,
  LEARNING_JOURNEY_LESSONS,
  LIBRARY_INFOGRAPHICS,
  LIBRARY_PRESENTATIONS,
  LIBRARY_VIDEOS,
  PLATFORM_GUIDE_VIDEO,
  SMART_SCALE_DATA,
} from '../data/otherData';
import { UI_STRINGS } from '../data/uiStrings';

export interface GlobalSearchEntry {
  id: string;
  categoryLabel: { ar: string; en: string };
  title: { ar: string; en: string };
  snippet: { ar: string; en: string };
  searchableText: { ar: string; en: string };
  route: PageRoute;
}

/**
 * Normalizes Arabic and English text for forgiving, instant search:
 * - Removes Arabic diacritics (tashkeel) and tatweel
 * - Normalizes alef variants (أ/إ/آ -> ا), teh marbuta (ة -> ه), alef maksura (ى -> ي)
 * - Lowercases and collapses whitespace
 */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildGlobalSearchIndex(): GlobalSearchEntry[] {
  const entries: GlobalSearchEntry[] = [];

  // 1. Core Site Sections & Pages
  const pageSections: {
    id: string;
    category: { ar: string; en: string };
    title: { ar: string; en: string };
    snippet: { ar: string; en: string };
    extraKeywords: { ar: string; en: string };
    route: PageRoute;
  }[] = [
    {
      id: 'page-home',
      category: { ar: 'الصفحة الرئيسية', en: 'Home Page' },
      title: UI_STRINGS.brandName,
      snippet: UI_STRINGS.hero.intro,
      extraKeywords: {
        ar: `${UI_STRINGS.hero.headline.ar} ${UI_STRINGS.home.introVideoTitle.ar} ${UI_STRINGS.home.statsHeading.ar} ${UI_STRINGS.home.feedbackHeading.ar} خريطة المنصة التفاعلية`,
        en: `${UI_STRINGS.hero.headline.en} ${UI_STRINGS.home.introVideoTitle.en} ${UI_STRINGS.home.statsHeading.en} ${UI_STRINGS.home.feedbackHeading.en} interactive map`,
      },
      route: { page: 'home' },
    },
    {
      id: 'page-sectors',
      category: { ar: 'قسم رئيسي', en: 'Main Section' },
      title: UI_STRINGS.home.sectorsHeading,
      snippet: UI_STRINGS.home.sectorsDesc,
      extraKeywords: {
        ar: 'القطاعات التعليم البحث العلمي الإعلام التزييف العميق الأمن السيبراني الخصوصية',
        en: 'sectors education research media deepfake cybersecurity privacy',
      },
      route: { page: 'sectors' },
    },
    {
      id: 'page-smart-scale',
      category: { ar: 'قسم تفاعلي', en: 'Interactive Tool' },
      title: UI_STRINGS.nav.smartScale,
      snippet: SMART_SCALE_DATA.quote,
      extraKeywords: {
        ar: 'الميزان الذكي قائمة التحقق الخماسية الفوائد والمخاطر القواعد الذهبية افعل ولا تفعل',
        en: 'smart scale pre-publish checklist benefits risks golden rules do and dont',
      },
      route: { page: 'smart-scale' },
    },
    {
      id: 'page-journey',
      category: { ar: 'قسم تعليمي', en: 'Learning Section' },
      title: UI_STRINGS.nav.journey,
      snippet: {
        ar: 'مسار تعليمي تفاعلي من 9 دروس يشرح كيف يعمل الذكاء الاصطناعي ومعمارية Transformer ومختبر الكلمات وقاموس المصطلحات.',
        en: 'A 9-lesson interactive journey explaining how AI works, Transformer architecture, Token Lab, and 18-term scientific glossary.',
      },
      extraKeywords: {
        ar: 'الرحلة التعليمية مختبر الكلمات قاموس المصطلحات الشبكات العصبية تعلم الآلة',
        en: 'learning journey token lab glossary neural networks machine learning transformer',
      },
      route: { page: 'journey', lessonIndex: 0 },
    },
    {
      id: 'page-library',
      category: { ar: 'قسم رئيسي', en: 'Main Section' },
      title: UI_STRINGS.nav.library,
      snippet: {
        ar: 'عروض تقديمية توعوية وإنفوجرافيك ومكتبة فيديوهات علمية موثوقة حول النزاهة وحماية البيانات وكشف التزييف.',
        en: 'Educational presentations, infographics, and verified scientific video lectures on integrity, privacy, and deepfake detection.',
      },
      extraKeywords: {
        ar: 'المكتبة والوسائط عروض تقديمية إنفوجرافيك فيديوهات تعليمية',
        en: 'library media presentations infographics educational videos',
      },
      route: { page: 'library' },
    },
    {
      id: 'page-reports',
      category: { ar: 'مرجعيات عالمية', en: 'Global References' },
      title: UI_STRINGS.nav.reports,
      snippet: {
        ar: 'الوثائق والتشريعات الدولية الرسمية: توصية اليونسكو وإرشادات التعليم وقرار الأمم المتحدة وقانون الذكاء الاصطناعي الأوروبي.',
        en: 'Official international policy frameworks: UNESCO Recommendation, UNESCO GenAI Guidance, UN Resolution, and EU AI Act.',
      },
      extraKeywords: {
        ar: 'الوثائق الدولية اليونسكو الأمم المتحدة الاتحاد الأوروبي اقتباسات APA',
        en: 'international documents unesco un eu ai act citations',
      },
      route: { page: 'reports' },
    },
    {
      id: 'page-quiz',
      category: { ar: 'اختبار تفاعلي', en: 'Interactive Quiz' },
      title: UI_STRINGS.nav.quiz,
      snippet: {
        ar: 'اختبر وعيك عبر 5 مواقف واقعية في النزاهة الأكاديمية والخصوصية وكشف التزييف والملكية الفكرية مع تصحيح فوري.',
        en: 'Test your judgment across 5 real-world scenarios on academic integrity, privacy, deepfakes, and IP with instant explanations.',
      },
      extraKeywords: {
        ar: 'الاختبار التفاعلي أسئلة سيناريوهات تقييم الوعي الأخلاقي',
        en: 'ethics quiz scenarios assessment interactive test',
      },
      route: { page: 'quiz' },
    },
    {
      id: 'page-chatbot',
      category: { ar: 'مساعد ذكي', en: 'AI Assistant' },
      title: UI_STRINGS.nav.chatbot,
      snippet: {
        ar: 'اسأل الشات بوت التوعوي عن أي قطاع أو ضابط أخلاقي أو خطر معلوماتي لتحصل على إجابة فورية مستندة إلى محتوى المنصة.',
        en: 'Ask the Smart Awareness Chatbot about any sector, risk, or safeguard for instant guidance grounded in platform content.',
      },
      extraKeywords: {
        ar: 'الشات بوت المساعد الذكي محادثة استفسار سؤال وجواب',
        en: 'chatbot ai assistant chat q&a help',
      },
      route: { page: 'chatbot' },
    },
    {
      id: 'page-search',
      category: { ar: 'أداة بحث', en: 'Search Tool' },
      title: UI_STRINGS.search.title,
      snippet: UI_STRINGS.search.subtitle,
      extraKeywords: {
        ar: 'البحث المتقدم تصفية حسب القطاع ومستوى الصعوبة والمخاطر والضوابط',
        en: 'advanced search filter by sector difficulty risks controls',
      },
      route: { page: 'search' },
    },
    {
      id: 'page-about',
      category: { ar: 'عن المنصة', en: 'About Project' },
      title: { ar: 'من نحن: مشروع الوعي الذكي', en: 'About Us: Smart Awareness Project' },
      snippet: {
        ar: 'مشروع أكاديمي توعوي غير ربحي يهدف إلى بناء ثقافة علمية وأخلاقية عملية حول استخدام أدوات الذكاء الاصطناعي للطلاب والباحثين والإعلاميين.',
        en: 'A non-profit academic awareness initiative dedicated to building practical scientific and ethical AI literacy for students, researchers, and creators.',
      },
      extraKeywords: {
        ar: 'رسالة المشروع الفئة المستهدفة أهدافنا الأساسية طلاب الجامعات الباحثون',
        en: 'mission target audience objectives university students researchers',
      },
      route: { page: 'about' },
    },
    {
      id: 'page-contact',
      category: { ar: 'التواصل', en: 'Contact' },
      title: { ar: 'تواصل معنا', en: 'Contact Us' },
      snippet: {
        ar: 'نرحب باستفسارات الطلاب والباحثين ومقترحات التطوير الأكاديمي عبر نموذج المراسلة أو البريد المباشر ganaelala@gmail.com و nohabadrynhy0@gmail.com و Jana.mamdouh2007007@gmail.com و redagana836@gmail.com.',
        en: 'Send academic inquiries or feedback via our direct contact form or email ganaelala@gmail.com, nohabadrynhy0@gmail.com, Jana.mamdouh2007007@gmail.com, or redagana836@gmail.com.',
      },
      extraKeywords: {
        ar: 'بريد إلكتروني مراسلة تواصل استفسار مقترح ganaelala@gmail.com nohabadrynhy0@gmail.com Jana.mamdouh2007007@gmail.com redagana836@gmail.com',
        en: 'email message contact feedback ganaelala@gmail.com nohabadrynhy0@gmail.com Jana.mamdouh2007007@gmail.com redagana836@gmail.com',
      },
      route: { page: 'contact' },
    },
    {
      id: 'page-support',
      category: { ar: 'المساعدة التقنية', en: 'Technical Support' },
      title: { ar: 'الدعم الفني ومركز المساعدة', en: 'Technical Support & Help Center' },
      snippet: {
        ar: 'حلول سريعة لمشكلات الصوت والفيديو وتصدير PDF واستخدام الشات بوت والوضع الليلي واللغة، مع نموذج إرسال بلاغ دعم فني.',
        en: 'Troubleshooting guides for audio/video playback, PDF export, chatbot, language/theme switching, and support ticket submission.',
      },
      extraKeywords: {
        ar: 'الدعم الفني مشكلة تقنية بلاغ مساعدة صوت فيديو PDF وضع ليلي',
        en: 'technical support ticket troubleshooting audio video pdf dark mode',
      },
      route: { page: 'support' },
    },
    {
      id: 'page-auth',
      category: { ar: 'الحساب', en: 'Account' },
      title: { ar: 'تسجيل الدخول وحساب جديد', en: 'Sign In & Create Account' },
      snippet: {
        ar: 'أنشئ حسابًا أو سجّل الدخول لحفظ جلستك ومتابعة رحلتك التعليمية.',
        en: 'Sign in or create a new account to save your session and track your learning journey.',
      },
      extraKeywords: {
        ar: 'تسجيل الدخول حساب جديد مستخدم كلمة المرور',
        en: 'sign in login sign up register account password',
      },
      route: { page: 'auth', mode: 'login' },
    },
  ];

  for (const p of pageSections) {
    entries.push({
      id: p.id,
      categoryLabel: p.category,
      title: p.title,
      snippet: p.snippet,
      searchableText: {
        ar: `${p.category.ar} ${p.title.ar} ${p.snippet.ar} ${p.extraKeywords.ar}`,
        en: `${p.category.en} ${p.title.en} ${p.snippet.en} ${p.extraKeywords.en}`,
      },
      route: p.route,
    });
  }

  // 2. All 6 Sectors & Their Full Content (Intro, Roles, Risks, Controls, Case Study, FAQs, Sources, Videos)
  for (const sector of SECTORS_DATA) {
    const appropriateTextAr = sector.whenToUse.appropriate.map((i) => i.ar).join(' ');
    const appropriateTextEn = sector.whenToUse.appropriate.map((i) => i.en).join(' ');
    const avoidTextAr = sector.whenToUse.avoid.map((i) => i.ar).join(' ');
    const avoidTextEn = sector.whenToUse.avoid.map((i) => i.en).join(' ');

    entries.push({
      id: `sector-overview-${sector.id}`,
      categoryLabel: { ar: 'قطاع رئيسي', en: 'Core Sector' },
      title: sector.name,
      snippet: sector.shortDesc,
      searchableText: {
        ar: `${sector.name.ar} ${sector.shortDesc.ar} ${sector.introParagraphs.map((p) => p.ar).join(' ')} ${sector.goldenTip.ar} ${appropriateTextAr} ${avoidTextAr}`,
        en: `${sector.name.en} ${sector.shortDesc.en} ${sector.introParagraphs.map((p) => p.en).join(' ')} ${sector.goldenTip.en} ${appropriateTextEn} ${avoidTextEn}`,
      },
      route: { page: 'sector', sectorId: sector.id },
    });

    for (const role of sector.roles) {
      entries.push({
        id: `role-${sector.id}-${role.id}`,
        categoryLabel: { ar: `${sector.name.ar} · دور الذكاء الاصطناعي`, en: `${sector.name.en} · AI Role` },
        title: role.title,
        snippet: role.description,
        searchableText: {
          ar: `${sector.name.ar} ${role.title.ar} ${role.description.ar}`,
          en: `${sector.name.en} ${role.title.en} ${role.description.en}`,
        },
        route: { page: 'sector', sectorId: sector.id },
      });
    }

    for (const risk of sector.risks) {
      entries.push({
        id: `risk-${risk.id}`,
        categoryLabel: { ar: `${sector.name.ar} · مخاطر`, en: `${sector.name.en} · Risk` },
        title: risk.title,
        snippet: risk.description,
        searchableText: {
          ar: `${sector.name.ar} مخاطر ${risk.title.ar} ${risk.description.ar} ${risk.exampleText.ar} ${risk.potentialHarm.ar} ${risk.keywords.join(' ')}`,
          en: `${sector.name.en} risk ${risk.title.en} ${risk.description.en} ${risk.exampleText.en} ${risk.potentialHarm.en} ${risk.keywords.join(' ')}`,
        },
        route: { page: 'sector', sectorId: sector.id, highlightId: risk.id },
      });
    }

    for (const ctrl of sector.controls) {
      const stepsAr = ctrl.steps.map((s) => s.ar).join(' ');
      const stepsEn = ctrl.steps.map((s) => s.en).join(' ');
      entries.push({
        id: `ctrl-${ctrl.id}`,
        categoryLabel: { ar: `${sector.name.ar} · ضوابط`, en: `${sector.name.en} · Control` },
        title: ctrl.title,
        snippet: ctrl.description,
        searchableText: {
          ar: `${sector.name.ar} ضوابط ${ctrl.title.ar} ${ctrl.description.ar} ${stepsAr} ${ctrl.practicalExample.ar} ${ctrl.keywords.join(' ')}`,
          en: `${sector.name.en} control ${ctrl.title.en} ${ctrl.description.en} ${stepsEn} ${ctrl.practicalExample.en} ${ctrl.keywords.join(' ')}`,
        },
        route: { page: 'sector', sectorId: sector.id, highlightId: ctrl.id },
      });
    }

    entries.push({
      id: `case-${sector.id}`,
      categoryLabel: { ar: `${sector.name.ar} · دراسة حالة`, en: `${sector.name.en} · Case Study` },
      title: sector.caseStudy.title,
      snippet: sector.caseStudy.summary,
      searchableText: {
        ar: `${sector.name.ar} دراسة حالة ${sector.caseStudy.title.ar} ${sector.caseStudy.summary.ar} ${sector.caseStudy.sourceName.ar}`,
        en: `${sector.name.en} case study ${sector.caseStudy.title.en} ${sector.caseStudy.summary.en} ${sector.caseStudy.sourceName.en}`,
      },
      route: { page: 'sector', sectorId: sector.id },
    });

    for (const faq of sector.faqs) {
      entries.push({
        id: `sfaq-${sector.id}-${faq.id}`,
        categoryLabel: { ar: `${sector.name.ar} · سؤال شائع`, en: `${sector.name.en} · FAQ` },
        title: faq.question,
        snippet: faq.answer,
        searchableText: {
          ar: `${sector.name.ar} ${faq.question.ar} ${faq.answer.ar}`,
          en: `${sector.name.en} ${faq.question.en} ${faq.answer.en}`,
        },
        route: { page: 'sector', sectorId: sector.id },
      });
    }

    entries.push({
      id: `svid-${sector.id}`,
      categoryLabel: { ar: `${sector.name.ar} · فيديو توعوي`, en: `${sector.name.en} · Video` },
      title: sector.video.title,
      snippet: sector.video.transcript,
      searchableText: {
        ar: `${sector.name.ar} فيديو ${sector.video.title.ar} ${sector.video.transcript.ar} ${sector.video.summaryPoints.map((p) => p.ar).join(' ')}`,
        en: `${sector.name.en} video ${sector.video.title.en} ${sector.video.transcript.en} ${sector.video.summaryPoints.map((p) => p.en).join(' ')}`,
      },
      route: { page: 'sector', sectorId: sector.id },
    });
  }

  // 3. Home FAQs & Intro Videos
  for (const faq of HOME_FAQS) {
    entries.push({
      id: `home-faq-${faq.id}`,
      categoryLabel: { ar: 'الرئيسية · الأسئلة الشائعة', en: 'Home · FAQ' },
      title: faq.question,
      snippet: faq.answer,
      searchableText: {
        ar: `${faq.question.ar} ${faq.answer.ar}`,
        en: `${faq.question.en} ${faq.answer.en}`,
      },
      route: { page: 'home' },
    });
  }

  entries.push({
    id: 'home-intro-video',
    categoryLabel: { ar: 'الرئيسية · فيديو تعريفي', en: 'Home · Intro Video' },
    title: INTRO_VIDEO.title,
    snippet: INTRO_VIDEO.transcript,
    searchableText: {
      ar: `${INTRO_VIDEO.title.ar} ${INTRO_VIDEO.transcript.ar} ${INTRO_VIDEO.summaryPoints.map((p) => p.ar).join(' ')}`,
      en: `${INTRO_VIDEO.title.en} ${INTRO_VIDEO.transcript.en} ${INTRO_VIDEO.summaryPoints.map((p) => p.en).join(' ')}`,
    },
    route: { page: 'home' },
  });

  entries.push({
    id: 'home-guide-video',
    categoryLabel: { ar: 'الرئيسية · دليل الاستخدام', en: 'Home · Walkthrough' },
    title: PLATFORM_GUIDE_VIDEO.title,
    snippet: PLATFORM_GUIDE_VIDEO.transcript,
    searchableText: {
      ar: `${PLATFORM_GUIDE_VIDEO.title.ar} ${PLATFORM_GUIDE_VIDEO.transcript.ar} ${PLATFORM_GUIDE_VIDEO.summaryPoints.map((p) => p.ar).join(' ')}`,
      en: `${PLATFORM_GUIDE_VIDEO.title.en} ${PLATFORM_GUIDE_VIDEO.transcript.en} ${PLATFORM_GUIDE_VIDEO.summaryPoints.map((p) => p.en).join(' ')}`,
    },
    route: { page: 'home' },
  });

  // 4. Smart Scale Cards, Rules & Terms
  for (const card of SMART_SCALE_DATA.doDontCards) {
    entries.push({
      id: `scale-${card.id}`,
      categoryLabel: { ar: 'الميزان الذكي · بطاقة إرشادية', en: 'Smart Scale · Guide Card' },
      title: card.title,
      snippet: {
        ar: `${card.doText.ar} — ${card.dontText.ar}`,
        en: `${card.doText.en} — ${card.dontText.en}`,
      },
      searchableText: {
        ar: `الميزان الذكي ${card.title.ar} ${card.doText.ar} ${card.dontText.ar} ${card.checkNote.ar}`,
        en: `Smart Scale ${card.title.en} ${card.doText.en} ${card.dontText.en} ${card.checkNote.en}`,
      },
      route: { page: 'smart-scale' },
    });
  }

  entries.push({
    id: 'scale-checklist-rules',
    categoryLabel: { ar: 'الميزان الذكي · قائمة التحقق والقواعد الذهبية', en: 'Smart Scale · Checklist & Golden Rules' },
    title: {
      ar: 'قائمة التحقق الخماسية قبل النشر والقواعد الذهبية الخمس',
      en: '5-Point Pre-Publish Checklist & Golden Rules',
    },
    snippet: SMART_SCALE_DATA.closingVerbatim,
    searchableText: {
      ar: `${SMART_SCALE_DATA.goldenRules.map((r) => r.ar).join(' ')} ${SMART_SCALE_DATA.checklistQuestions.map((c) => c.ar).join(' ')} ${SMART_SCALE_DATA.benefitsNote.ar} ${SMART_SCALE_DATA.risksNote.ar} ${SMART_SCALE_DATA.balancedNote.ar} ${SMART_SCALE_DATA.closingVerbatim.ar} ${SMART_SCALE_DATA.terms.map((t) => `${t.term} ${t.ar}`).join(' ')}`,
      en: `${SMART_SCALE_DATA.goldenRules.map((r) => r.en).join(' ')} ${SMART_SCALE_DATA.checklistQuestions.map((c) => c.en).join(' ')} ${SMART_SCALE_DATA.benefitsNote.en} ${SMART_SCALE_DATA.risksNote.en} ${SMART_SCALE_DATA.balancedNote.en} ${SMART_SCALE_DATA.closingVerbatim.en} ${SMART_SCALE_DATA.terms.map((t) => `${t.term} ${t.en}`).join(' ')}`,
    },
    route: { page: 'smart-scale' },
  });

  // 5. Learning Journey Lessons, Glossary Terms & Journey Quiz
  for (const lesson of LEARNING_JOURNEY_LESSONS) {
    const sectionsAr = lesson.sections.map((s) => `${s.heading.ar} ${s.body.ar}`).join(' ');
    const sectionsEn = lesson.sections.map((s) => `${s.heading.en} ${s.body.en}`).join(' ');
    entries.push({
      id: `journey-${lesson.id}`,
      categoryLabel: { ar: `الرحلة التعليمية · الدرس ${lesson.index + 1}`, en: `AI Journey · Lesson ${lesson.index + 1}` },
      title: lesson.title,
      snippet: lesson.sections[0]?.body ?? lesson.keyTakeaway,
      searchableText: {
        ar: `الرحلة التعليمية ${lesson.title.ar} ${lesson.subtitle.ar} ${sectionsAr} ${lesson.keyTakeaway.ar}`,
        en: `AI Journey ${lesson.title.en} ${lesson.subtitle.en} ${sectionsEn} ${lesson.keyTakeaway.en}`,
      },
      route: { page: 'journey', lessonIndex: lesson.index },
    });
  }

  for (const term of GLOSSARY_TERMS) {
    entries.push({
      id: `glossary-${term.id}`,
      categoryLabel: { ar: 'الرحلة التعليمية · قاموس المصطلحات', en: 'AI Journey · Scientific Glossary' },
      title: {
        ar: `${term.termAr} (${term.termEn})`,
        en: `${term.termEn} (${term.termAr})`,
      },
      snippet: term.definition,
      searchableText: {
        ar: `قاموس المصطلحات ${term.termAr} ${term.termEn} ${term.definition.ar} ${term.example.ar}`,
        en: `glossary ${term.termEn} ${term.termAr} ${term.definition.en} ${term.example.en}`,
      },
      route: { page: 'journey', lessonIndex: 7 },
    });
  }

  for (const jq of JOURNEY_QUIZ_QUESTIONS) {
    entries.push({
      id: `jquiz-${jq.id}`,
      categoryLabel: { ar: 'الرحلة التعليمية · الاختبار النهائي', en: 'AI Journey · Final Quiz' },
      title: jq.question,
      snippet: jq.explanation,
      searchableText: {
        ar: `${jq.question.ar} ${jq.options.map((o) => o.text.ar).join(' ')} ${jq.explanation.ar}`,
        en: `${jq.question.en} ${jq.options.map((o) => o.text.en).join(' ')} ${jq.explanation.en}`,
      },
      route: { page: 'journey', lessonIndex: 8 },
    });
  }

  // 6. Library Presentations, Infographics & Videos
  for (const pres of LIBRARY_PRESENTATIONS) {
    entries.push({
      id: `lib-${pres.id}`,
      categoryLabel: { ar: 'المكتبة والوسائط · عرض تقديمي', en: 'Library · Presentation' },
      title: pres.title,
      snippet: pres.coreIdea,
      searchableText: {
        ar: `عرض تقديمي ${pres.title.ar} ${pres.audience.ar} ${pres.coreIdea.ar} ${pres.slidesOutline.map((s) => s.ar).join(' ')} ${pres.practicalExample.ar}`,
        en: `presentation ${pres.title.en} ${pres.audience.en} ${pres.coreIdea.en} ${pres.slidesOutline.map((s) => s.en).join(' ')} ${pres.practicalExample.en}`,
      },
      route: { page: 'library' },
    });
  }

  for (const info of LIBRARY_INFOGRAPHICS) {
    entries.push({
      id: `lib-${info.id}`,
      categoryLabel: { ar: 'المكتبة والوسائط · إنفوجرافيك', en: 'Library · Infographic' },
      title: info.title,
      snippet: info.coreIdea,
      searchableText: {
        ar: `إنفوجرافيك ${info.title.ar} ${info.focus.ar} ${info.coreIdea.ar} ${info.steps.map((s) => s.ar).join(' ')} ${info.example.ar}`,
        en: `infographic ${info.title.en} ${info.focus.en} ${info.coreIdea.en} ${info.steps.map((s) => s.en).join(' ')} ${info.example.en}`,
      },
      route: { page: 'library' },
    });
  }

  for (const vid of LIBRARY_VIDEOS) {
    entries.push({
      id: `lib-${vid.id}`,
      categoryLabel: { ar: 'المكتبة والوسائط · فيديو علمي', en: 'Library · Scientific Video' },
      title: vid.title,
      snippet: vid.description,
      searchableText: {
        ar: `فيديو ${vid.title.ar} ${vid.publisher.ar} ${vid.description.ar} ${vid.coreIdea.ar} ${vid.keyTakeaways.map((k) => k.ar).join(' ')}`,
        en: `video ${vid.title.en} ${vid.publisher.en} ${vid.description.en} ${vid.coreIdea.en} ${vid.keyTakeaways.map((k) => k.en).join(' ')}`,
      },
      route: { page: 'library' },
    });
  }

  // 7. International Documents
  for (const doc of INTERNATIONAL_DOCS) {
    entries.push({
      id: `doc-${doc.id}`,
      categoryLabel: { ar: `الوثائق الدولية · ${doc.issuerLabel.ar}`, en: `Global Docs · ${doc.issuerLabel.en}` },
      title: doc.title,
      snippet: doc.summary,
      searchableText: {
        ar: `${doc.issuerLabel.ar} ${doc.year} ${doc.title.ar} ${doc.summary.ar} ${doc.principles.map((p) => p.ar).join(' ')} ${doc.studentApplication.ar} ${doc.citationAr}`,
        en: `${doc.issuerLabel.en} ${doc.year} ${doc.title.en} ${doc.summary.en} ${doc.principles.map((p) => p.en).join(' ')} ${doc.studentApplication.en} ${doc.citationEn}`,
      },
      route: { page: 'reports' },
    });
  }

  // 8. Ethics Quiz Questions
  for (const q of ETHICS_QUIZ_QUESTIONS) {
    entries.push({
      id: `quiz-${q.id}`,
      categoryLabel: { ar: `الاختبار التفاعلي · ${q.topic.ar}`, en: `Ethics Quiz · ${q.topic.en}` },
      title: q.question,
      snippet: q.scenario,
      searchableText: {
        ar: `${q.topic.ar} ${q.scenario.ar} ${q.question.ar} ${q.options.map((o) => `${o.text.ar} ${o.wrongRisk?.ar ?? ''}`).join(' ')} ${q.correctExplanation.ar}`,
        en: `${q.topic.en} ${q.scenario.en} ${q.question.en} ${q.options.map((o) => `${o.text.en} ${o.wrongRisk?.en ?? ''}`).join(' ')} ${q.correctExplanation.en}`,
      },
      route: { page: 'quiz' },
    });
  }

  // 9. Support Topics
  const supportTopics: {
    id: string;
    title: { ar: string; en: string };
    snippet: { ar: string; en: string };
  }[] = [
    {
      id: 'sup-audio-video',
      title: { ar: 'مشاكل الصوت والفيديو التوضيحي', en: 'Audio & Awareness Video Playback' },
      snippet: {
        ar: 'إرشادات حل مشاكل توقف الصوت أو عدم تزامن العرض في الفيديو التعريفي وفيديوهات القطاعات.',
        en: 'Troubleshooting audio playback or narration sync in the intro walkthrough and sector videos.',
      },
    },
    {
      id: 'sup-pdf',
      title: { ar: 'تصدير وحفظ ملفات PDF', en: 'Exporting & Saving PDF Guides' },
      snippet: {
        ar: 'كيفية تحميل الأدلة والملخصات بصيغة PDF أو طباعتها بوضوح من أي صفحة.',
        en: 'How to download guides and summaries as PDF files or print cleanly from any page.',
      },
    },
    {
      id: 'sup-chatbot-scale',
      title: { ar: 'استخدام الشات بوت والميزان الذكي', en: 'Using the Chatbot & Smart Scale' },
      snippet: {
        ar: 'الحصول على أدق إجابات من المساعد الذكي وتقييم مستوى الأمان عبر الميزان الذكي.',
        en: 'Getting accurate answers from the AI assistant and evaluating safety with the Smart Scale.',
      },
    },
    {
      id: 'sup-display-lang',
      title: { ar: 'تغيير اللغة والوضع الليلي والتصفح', en: 'Language, Dark Mode & Navigation' },
      snippet: {
        ar: 'تبديل الواجهة بين العربية والإنجليزية وتفعيل الوضع النهاري أو الليلي بسهولة.',
        en: 'Switching the interface between Arabic and English and toggling light or dark themes.',
      },
    },
  ];

  for (const st of supportTopics) {
    entries.push({
      id: st.id,
      categoryLabel: { ar: 'الدعم الفني', en: 'Technical Support' },
      title: st.title,
      snippet: st.snippet,
      searchableText: {
        ar: `الدعم الفني ${st.title.ar} ${st.snippet.ar}`,
        en: `Technical Support ${st.title.en} ${st.snippet.en}`,
      },
      route: { page: 'support' },
    });
  }

  return entries;
}

export function searchGlobalSite(
  entries: GlobalSearchEntry[],
  rawQuery: string,
  lang: Lang
): GlobalSearchEntry[] {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return [];

  const terms = normalizedQuery.split(' ').filter(Boolean);

  const scored: { entry: GlobalSearchEntry; score: number }[] = [];

  for (const entry of entries) {
    const titleNorm = normalizeSearchText(entry.title[lang]);
    const titleOtherNorm = normalizeSearchText(entry.title[lang === 'ar' ? 'en' : 'ar']);
    const catNorm = normalizeSearchText(entry.categoryLabel[lang]);
    const snippetNorm = normalizeSearchText(entry.snippet[lang]);
    const fullNorm = normalizeSearchText(
      `${entry.searchableText.ar} ${entry.searchableText.en}`
    );

    const allTermsMatch = terms.every((term) => fullNorm.includes(term));
    if (!allTermsMatch) continue;

    let score = 1;
    if (titleNorm.includes(normalizedQuery) || titleOtherNorm.includes(normalizedQuery)) {
      score += 120;
    } else if (terms.every((t) => titleNorm.includes(t) || titleOtherNorm.includes(t))) {
      score += 80;
    }

    if (catNorm.includes(normalizedQuery)) {
      score += 40;
    }

    if (snippetNorm.includes(normalizedQuery)) {
      score += 25;
    }

    for (const term of terms) {
      if (titleNorm.includes(term)) score += 15;
      if (catNorm.includes(term)) score += 8;
      if (snippetNorm.includes(term)) score += 5;
    }

    // Slightly boost core section pages for broad queries
    if (entry.id.startsWith('page-') || entry.id.startsWith('sector-overview-')) {
      score += 12;
    }

    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.entry);
}
