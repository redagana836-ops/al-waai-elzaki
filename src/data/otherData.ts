import type {
  FAQItem,
  GlossaryTerm,
  InternationalDoc,
  JourneyLesson,
  LibraryInfographic,
  LibraryPresentation,
  LibraryVideo,
  QuizScenario,
  VideoModalData,
} from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_ai_awareness_1796352291514.jpg';

export const INTRO_VIDEO: VideoModalData = {
  title: {
    ar: 'مقدمة منصة الوعي الذكي: الذكاء الاصطناعي بين المعرفة والمسؤولية',
    en: 'Smart Awareness Intro: AI Between Knowledge and Responsibility',
  },
  durationLabel: '00:45',
  durationSeconds: 45,
  thumbnail: HERO_IMAGE,
  sourceLabel: {
    ar: 'دليل اليونسكو لأخلاقيات الذكاء الاصطناعي (2021)',
    en: 'UNESCO Recommendation on the Ethics of AI (2021)',
  },
  sourceUrl: 'https://unesco.org.uk/site/assets/files/14137/unesco_recommendation_on_the_ethics_of_artificial_intelligence_-_key_facts.pdf',
  summaryPoints: [
    {
      ar: 'الذكاء الاصطناعي أداة مساعدة قوية، لكن الإنسان يظل مسؤولًا عن التحقق والقرار النهائي.',
      en: 'AI is a powerful assistive tool, yet humans remain accountable for verification and final decisions.',
    },
    {
      ar: 'تغطي المنصة ستة قطاعات حيوية: التعليم، البحث العلمي، الإعلام، كشف التزييف العميق، الأمن السيبراني، والخصوصية.',
      en: 'The platform covers six vital sectors: Education, Research, Media, Deepfake Detection, Cybersecurity, and Privacy.',
    },
    {
      ar: 'استخدم الميزان الذكي وقائمة التحقق قبل تسليم أي عمل أكاديمي أو نشر أي محتوى.',
      en: 'Use the Smart Scale and Pre-Publish Checklist before submitting academic work or publishing content.',
    },
  ],
  transcript: {
    ar: 'أهلًا بكم في منصة «الوعي الذكي». نعيش اليوم عصرًا تتسارع فيه أدوات الذكاء الاصطناعي التوليدي في الجامعات وغرف الأخبار وبيئات العمل. ورغم فوائدها الكبيرة في تلخيص المعرفة وتنظيم الأفكار، إلا أن الاعتماد الأعمى عليها قد يوقعنا في أخطاء الهلوسة المعلوماتية أو انتهاك الخصوصية أو فقدان النزاهة الأكاديمية. عبر ستة قطاعات عملية وميزان ذكي تفاعلي ورحلة تعليمية مبسطة، نضع بين يديك الضوابط الواضحة لتستفيد من الأداة بوعي وأمان دون أن تفقد مسؤوليتك العلمية والأخلاقية.',
    en: 'Welcome to Smart Awareness. Generative AI tools are rapidly transforming universities, newsrooms, and workplaces. While they accelerate comprehension and idea organization, blind reliance risks factual hallucinations, privacy leaks, and academic misconduct. Through six practical sectors, an interactive Smart Scale, and a structured learning journey, we equip you with clear safeguards so you can benefit responsibly without surrendering human judgment.',
  },
  subtitles: [
    {
      startSec: 0,
      endSec: 11,
      ar: 'أهلًا بكم في منصة «الوعي الذكي» — الذكاء الاصطناعي بين المعرفة والمسؤولية.',
      en: 'Welcome to Smart Awareness — AI Between Knowledge and Responsibility.',
    },
    {
      startSec: 11,
      endSec: 23,
      ar: 'أدوات الذكاء الاصطناعي تسرّع الفهم وتنظم الأفكار، لكنها قد تختلق معلومات أو تعرض بياناتك للخطر.',
      en: 'AI tools accelerate understanding and organize ideas, yet they can fabricate facts or expose private data.',
    },
    {
      startSec: 23,
      endSec: 34,
      ar: 'استكشف القطاعات الستة لتتعرف على المخاطر الموثقة والضوابط التطبيقية خطوة بخطوة.',
      en: 'Explore the six sectors to learn documented risks and step-by-step practical safeguards.',
    },
    {
      startSec: 34,
      endSec: 45,
      ar: 'تذكر دائمًا: الإنسان مسؤول عن المراجعة والتحقق والقرار النهائي.',
      en: 'Always remember: humans remain responsible for review, verification, and the final decision.',
    },
  ],
};

export const PLATFORM_GUIDE_VIDEO: VideoModalData = {
  title: {
    ar: 'دليل الاستخدام التفاعلي: جرّب المنصة خطوة بخطوة',
    en: 'Interactive Screen Guide: How to Use Smart Awareness Step by Step',
  },
  durationLabel: '01:52',
  durationSeconds: 112,
  thumbnail: HERO_IMAGE,
  sourceLabel: {
    ar: 'جولة عملية تفاعلية — منصة الوعي الذكي',
    en: 'Interactive Screen Walkthrough — Smart Awareness',
  },
  sourceUrl: 'https://unesco.org.uk/site/assets/files/14137/unesco_recommendation_on_the_ethics_of_artificial_intelligence_-_key_facts.pdf',
  summaryPoints: [
    {
      ar: 'أولًا: من الصفحة الرئيسية، اضغط على أي فرع في الخريطة التفاعلية أو ابحث مباشرة في شريط البحث.',
      en: 'Step 1: From the Home Page, click any branch on the Interactive Map or type into Quick Search.',
    },
    {
      ar: 'ثانيًا: افتح أي قطاع من القطاعات الستة لاستعراض المخاطر والضوابط، واضغط «تحميل PDF» لحفظ الدليل أو طباعته.',
      en: 'Step 2: Open any of the 6 Sectors to view risks and controls, then click Download PDF to save or print.',
    },
    {
      ar: 'ثالثًا: ادخل على «الميزان الذكي» واضغط على «نعم» أو «لا» في قائمة التحقق الخماسية للتأكد من جاهزية عملك قبل النشر.',
      en: 'Step 3: Open the Smart Scale and answer the 5-Point Pre-Publish Checklist before publishing.',
    },
    {
      ar: 'رابعًا: تعلّم في «الرحلة التعليمية» ومختبر الكلمات، ثم اختبر قراراتك في «الاختبار التفاعلي» مع التصحيح الفوري.',
      en: 'Step 4: Learn in the AI Journey & Token Lab, then test your judgment in the Ethics Quiz.',
    },
    {
      ar: 'خامسًا: في «الوثائق الدولية» انسخ الاقتباس بضغطة واحدة، واسأل «الشات بوت» الذكي عن أي استفسار.',
      en: 'Step 5: Copy ready citations in Global Docs, browse the Library, and ask the Chatbot anytime.',
    },
    {
      ar: 'سادسًا: من الشريط العلوي، بدّل بسهولة بين الوضع النهاري والليلي وبين العربية والإنجليزية.',
      en: 'Step 6: Switch smoothly between Light/Dark themes and Arabic/English from the top bar.',
    },
    {
      ar: 'سابعًا: من أعلى الصفحة، اضغط «تسجيل الدخول» أو «حساب جديد» لتأمين جلستك بتشفير آمن على الخادم، ومتابعة رحلتك التعليمية بحسابك مباشرة.',
      en: 'Step 7: Click Sign In or Sign Up at the top to secure your session with server-side encryption and continue your Learning Journey directly.',
    },
    {
      ar: 'ثامنًا: من قسم «التفاعل والملاحظات الأكاديمية» بالصفحة الرئيسية، اكتب اسمك وملاحظتك واضغط «أضف ملاحظتك» لتظهر فورًا في جدار التفاعل الحي.',
      en: 'Step 8: In Visitor Interaction & Feedback on the Home Page, enter your name and note and click Post Feedback to share it live on the wall.',
    },
    {
      ar: 'تاسعًا: من صفحة «من نحن»، تعرّف على رسالة مشروع الوعي الذكي وأهدافه الأكاديمية غير الربحية والفئات المستهدفة.',
      en: 'Step 9: Open About Us to learn about Smart Awareness’s non-profit academic mission, core goals, and target audience.',
    },
    {
      ar: 'عاشرًا: من صفحة «تواصل معنا»، أرسل استفسارك أو مقترحك عبر نموذج المراسلة المباشر أو البريد الإلكتروني الرسمي للمشروع.',
      en: 'Step 10: Open Contact Us to send questions or suggestions via the direct form or the official project email.',
    },
  ],
  transcript: {
    ar: 'أهلاً بك، تعال نجرب مع بعض خطوة بخطوة إزاي تستخدم منصة الوعي الذكي وتستفيد من كل قسم فيها. أول ما تبدأ من الصفحة الرئيسية، هتلاقي الخريطة التفاعلية؛ لما تضغط على أي فرع زي القطاعات، هينقلك فورًا ليه، وكمان تقدر تكتب أي كلمة في البحث السريع. تاني خطوة، لما تدخل على أي قطاع، هتلاقي المخاطر الموثقة والضوابط العملية، ومن فوق تقدر تضغط هنا على تحميل PDF عشان تحفظ الدليل كامل وتطبعه في أي وقت. تالت خطوة، في صفحة الميزان الذكي، بتوازن بين الفوائد والمخاطر، وتنزل لقائمة التحقق الخماسية وتجاوب بنعم أو لا عشان تتأكد إن عملك آمن وجاهز للنشر. رابع خطوة، ادخل على الرحلة التعليمية عشان تفهم الذكاء الاصطناعي من البداية مع مختبر الكلمات، وبعدها اختبر نفسك في الاختبار التفاعلي وشوف النتيجة والشرح فورًا. خامس خطوة، في الوثائق الدولية تقدر تضغط على نسخ الاقتباس عشان تستخدمه في بحثك، ولو عندك أي سؤال اسأل الشات بوت وهيجاوبك حالًا. سادس خطوة، من الشريط العلوي فوق، تقدر تبدل بين الوضع الليلي والنهاري وتختار اللغة العربية أو الإنجليزية بكل سهولة. سابع خطوة، إزاي تسجل دخول في الموقع؟ من فوق اضغط على تسجيل الدخول أو حساب جديد عشان تحفظ جلستك بتشفير آمن، وبعد التسجيل بيظهر اسمك في الشريط العلوي وتقدر تكمّل رحلتك التعليمية مباشرة. وتامن خطوة، تقدر تسيب تعليقات أو ملاحظات من قسم التفاعل في الصفحة الرئيسية؛ اكتب اسمك وملاحظتك واضغط أضف ملاحظتك وهتظهر فورًا في جدار التفاعل الحقيقي. وتاسع خطوة، افتح صفحة من نحن لتتعرف على رسالة المشروع وأهدافنا الأكاديمية والفئات المستهدفة. وعاشر خطوة، من صفحة تواصل معنا تقدر تبعت استفسارك أو مقترحك عبر النموذج المباشر أو البريد الرسمي للمشروع.',
    en: 'Welcome! Let us walk through the Smart Awareness platform together step by step so you can get the most out of every feature. Starting on the Home Page, click any branch on the Interactive Map—like Sectors—to jump straight there, or type any keyword in Quick Search. Second, inside any sector guide, review documented risks and practical controls, then click Download PDF at the top to save or print the full guide anytime. Third, open the Smart Scale to weigh benefits and risks, check the Do and Don’t cards, and complete the 5-question Pre-Publish Checklist to verify your work is safe to submit. Fourth, explore the 9-lesson AI Learning Journey and Token Lab, then challenge yourself in the Interactive Quiz with instant feedback. Fifth, open Global Docs to copy ready academic citations with one click, and ask the Smart Chatbot any question for an immediate grounded answer. Sixth, use the top navigation bar anytime to switch between Dark and Light mode or Arabic and English. Seventh, click Sign In or Sign Up at the top to secure your academic session with server-side encryption; once signed in, your profile appears in the top bar with a direct shortcut to continue your Learning Journey. Eighth, scroll to Visitor Interaction & Feedback on the Home Page to leave comments or suggestions and see them appear immediately on the live feedback wall. Ninth, visit About Us to read the project mission, objectives, and target audience. Tenth, open Contact Us to message the team directly or via the official project email.',
  },
  subtitles: [
    {
      startSec: 0,
      endSec: 11,
      ar: 'أهلاً بك في منصة الوعي الذكي. أول ما تبدأ من الصفحة الرئيسية، هتلاقي الخريطة التفاعلية؛ اضغط على أي فرع زي القطاعات، وهينقلك فورًا للقسم المطلوب، أو اكتب في شريط البحث السريع.',
      en: 'Welcome to Smart Awareness. Starting on the Home Page, click any branch on the Interactive Map—like Sectors—to jump straight there, or type into Quick Search.',
    },
    {
      startSec: 11,
      endSec: 22,
      ar: 'تاني خطوة، جوه أي قطاع هتلاقي المخاطر الموثقة والضوابط العملية، ومن فوق تقدر تضغط على تحميل PDF عشان تحفظ الدليل كامل وتطبعه في أي وقت.',
      en: 'Second, inside any Sector guide you will find documented risks and practical controls, and you can click Download PDF at the top to save or print it anytime.',
    },
    {
      startSec: 22,
      endSec: 33,
      ar: 'تالت خطوة، في الميزان الذكي تقدر توازن بين الفوائد والمخاطر، وتنزل لقائمة التحقق الخماسية وتختار نعم على كل بند عشان تتأكد إن عملك آمن وجاهز للنشر.',
      en: 'Third, in the Smart Scale you can balance benefits and risks, then answer Yes on the five-point checklist to confirm your work is safe to publish.',
    },
    {
      startSec: 33,
      endSec: 44,
      ar: 'رابع خطوة، تقدر تتابع دروس الرحلة التعليمية ومختبر الكلمات، وبعدها تجرب الاختبار التفاعلي وتختار الإجابة الصح عشان يظهر لك الشرح والتقييم فورًا.',
      en: 'Fourth, explore the AI Learning Journey lessons and Token Lab, then test yourself in the Interactive Quiz to get instant explanations.',
    },
    {
      startSec: 44,
      endSec: 55,
      ar: 'خامس خطوة، في الوثائق الدولية تقدر تضغط على نسخ الاقتباس عشان تستخدمه في بحثك، وكمان تسأل الشات بوت الذكي أي سؤال وهيرد عليك حالًا.',
      en: 'Fifth, in Global Docs you can click Copy Citation for your research papers, and ask the Smart Chatbot any question for an immediate answer.',
    },
    {
      startSec: 55,
      endSec: 65,
      ar: 'سادس خطوة، من الشريط العلوي فوق، تقدر تبدل بضغطة واحدة بين الوضع النهاري والوضع الليلي المريح للعين، وكمان تغيّر اللغة بين العربية والإنجليزية.',
      en: 'Sixth, from the top navigation bar, switch with one click between Light and Dark mode, as well as Arabic and English.',
    },
    {
      startSec: 65,
      endSec: 78,
      ar: 'وسابع خطوة، إزاي تسجل دخول في الموقع؟ من فوق اضغط على تسجيل الدخول أو اختار حساب جديد. بنسجل دخول عشان نحفظ جلستك بتشفير آمن على الخادم، وبعد التسجيل بيظهر اسمك فوق وتقدر تكمّل رحلتك التعليمية مباشرة.',
      en: 'Seventh, how do you sign in? Click Sign In from the top bar or switch to Sign Up. Signing in secures your academic session with server-side encryption, and once signed in, your name appears in the top bar with a direct button to continue your Learning Journey.',
    },
    {
      startSec: 78,
      endSec: 90,
      ar: 'وثامن خطوة، تقدر تشارك برأيك وتسيب تعليقات أو ملاحظات من قسم التفاعل في الصفحة الرئيسية؛ اكتب اسمك وصفتك وملاحظتك واضغط أضف ملاحظتك، وهتظهر فورًا في جدار التفاعل الحقيقي.',
      en: 'Eighth, you can leave comments or feedback in the Visitor Interaction section on the Home Page; enter your name, academic role, and note, then click Post Feedback to publish it live on the transparent wall.',
    },
    {
      startSec: 90,
      endSec: 101,
      ar: 'وتاسع خطوة، لو حابب تعرف أكتر عن فكرة المشروع، افتح صفحة من نحن من القائمة الجانبية أو أسفل الموقع، هتلاقي رسالتنا وأهدافنا الأكاديمية والفئات المستهدفة.',
      en: 'Ninth, to learn more about the project, open About Us from the menu or footer to explore our non-profit mission, objectives, and target audience.',
    },
    {
      startSec: 101,
      endSec: 112,
      ar: 'وعاشر خطوة، من صفحة تواصل معنا، تقدر تبعت أي استفسار أو مقترح تطوير لفريق المشروع من خلال نموذج المراسلة أو البريد الإلكتروني الرسمي المباشر.',
      en: 'Tenth, on the Contact Us page, you can send any inquiry or suggestion to the project team using the direct contact form or official academic email.',
    },
  ],
};

export const HOME_FAQS: FAQItem[] = [
  {
    id: 'hfaq-1',
    question: {
      ar: 'هل تمنع منصة «الوعي الذكي» استخدام أدوات الذكاء الاصطناعي في الدراسة؟',
      en: 'Does Smart Awareness prohibit using AI tools in academic study?',
    },
    answer: {
      ar: 'لا، المنصة لا تدعو إلى المنع المطلق، بل إلى الاستخدام الواعي والمسؤول؛ أي توظيف الأداة لتوضيح المفاهيم وتنظيم الأفكار مع التحقق من المصادر، والإفصاح عند الحاجة، والالتزام بسياسات الجامعة والبحث العلمي.',
      en: 'No. The platform advocates informed, responsible use—leveraging AI to clarify concepts and organize drafts while verifying primary sources, disclosing assistance when required, and respecting institutional integrity policies.',
    },
  },
  {
    id: 'hfaq-2',
    question: {
      ar: 'كيف أضمن أن المعلومات التي يعرضها الشات بوت موثوقة؟',
      en: 'How can I ensure the information provided by the chatbot is reliable?',
    },
    answer: {
      ar: 'الشات بوت مرتبط مباشرة بقاعدة المعرفة الموثقة داخل الموقع ومصادره الدولية الرسمية. ومع ذلك، تظل مراجعة الروابط المرجعية الأصلية خطوة أساسية قبل الاستشهاد الأكاديمي.',
      en: 'The chatbot is grounded directly in this platform’s verified knowledge base and official international references. Still, reviewing primary source links remains essential before academic citation.',
    },
  },
  {
    id: 'hfaq-3',
    question: {
      ar: 'ما الفرق بين الهلوسة المعلوماتية (Hallucination) والتحيز (Bias)؟',
      en: 'What is the difference between AI Hallucination and Algorithmic Bias?',
    },
    answer: {
      ar: 'الهلوسة المعلوماتية تعني توليد معلومات أو مراجع مختلقة تبدو مقنعة لغويًا لكنها غير موجودة في الواقع، بينما التحيز ينتج عن بيانات تدريب غير متوازنة تؤدي إلى تفضيل أو تهميش فئات أو وجهات نظر معينة.',
      en: 'Hallucination occurs when a model fabricates plausible-sounding facts or citations that do not exist, whereas bias stems from imbalanced training data leading to skewed or unfair outputs.',
    },
  },
  {
    id: 'hfaq-4',
    question: {
      ar: 'هل تُحفظ بياناتي الشخصية أو أسئلتي داخل المنصة؟',
      en: 'Are my personal data or questions permanently stored on the platform?',
    },
    answer: {
      ar: 'تلتزم المنصة بمبدأ تقليل البيانات؛ فالتقدم التعليمي واللغة يُحفظان محليًا في متصفحك فقط، ولا نجمع بيانات حساسة في الاختبارات أو الميزان الذكي.',
      en: 'The platform follows data minimization: learning progress and language preferences stay locally in your browser, and no sensitive personal data is collected in quizzes or the Smart Scale.',
    },
  },
];

export const INTERNATIONAL_DOCS: InternationalDoc[] = [
  {
    id: 'unesco-ethics-2021',
    issuer: 'UNESCO',
    issuerLabel: { ar: 'اليونسكو (UNESCO)', en: 'UNESCO' },
    year: '2021',
    title: {
      ar: 'توصية اليونسكو بشأن أخلاقيات الذكاء الاصطناعي 2021',
      en: 'UNESCO Recommendation on the Ethics of Artificial Intelligence (2021)',
    },
    summary: {
      ar: 'أول معيار عالمي تضعه الدول الأعضاء في اليونسكو لوضع إطار أخلاقي شامل يربط تطوير الذكاء الاصطناعي بحقوق الإنسان وكرامته، ويرسخ العدالة وعدم التمييز والشفافية والمساءلة البشرية في جميع مراحل دورة حياة الأنظمة الذكية.',
      en: 'The first global normative instrument adopted by UNESCO Member States establishing a comprehensive ethical framework grounded in human dignity, fairness, non-discrimination, transparency, and human accountability across the AI lifecycle.',
    },
    principles: [
      {
        ar: 'احترام وحماية كرامة الإنسان وحقوقه الأساسية وحرياته في جميع استخدامات الذكاء الاصطناعي.',
        en: 'Respecting and protecting human dignity, fundamental rights, and freedoms across all AI uses.',
      },
      {
        ar: 'العدالة وعدم التمييز ومنع تعميق الفجوات الرقمية والاجتماعية.',
        en: 'Fairness, non-discrimination, and preventing the widening of digital and social divides.',
      },
      {
        ar: 'الشفافية وقابلية التفسير بحيث يفهم المستخدم متى يتفاعل مع نظام ذكاء اصطناعي.',
        en: 'Transparency and explainability so users clearly know when they are interacting with an AI system.',
      },
      {
        ar: 'الإشراف البشري والمساءلة: لا يجوز إسناد المسؤولية الأخلاقية أو القانونية إلى خوارزمية.',
        en: 'Human oversight and accountability: moral and legal responsibility can never be delegated to an algorithm.',
      },
    ],
    studentApplication: {
      ar: 'بالنسبة للطلاب والباحثين، تعني التوصية أن الأداة لا تحل محل الحكم البشري النقدي؛ يجب مراجعة كل مخرج وتدقيقه، والكشف بوضوح عن استخدام النماذج، وتجنب الاعتماد على مخرجات متحيزة أو غير موثقة في الأبحاث والقرارات.',
      en: 'For students and researchers, this means AI never replaces human critical judgment: every output must be audited and verified, AI use must be transparently disclosed, and biased or unverified outputs must never enter research decisions.',
    },
    officialUrl: 'https://unesco.org.uk/site/assets/files/14137/unesco_recommendation_on_the_ethics_of_artificial_intelligence_-_key_facts.pdf',
    citationAr:
      'منظمة الأمم المتحدة للتربية والعلم والثقافة (اليونسكو). (2021). التوصية الخاصة بأخلاقيات الذكاء الاصطناعي. باريس / لندن: اللجنة الوطنية البريطانية لليونسكو. https://unesco.org.uk/site/assets/files/14137/unesco_recommendation_on_the_ethics_of_artificial_intelligence_-_key_facts.pdf',
    citationEn:
      'UNESCO. (2021). Recommendation on the Ethics of Artificial Intelligence. Paris / London: UK National Commission for UNESCO. https://unesco.org.uk/site/assets/files/14137/unesco_recommendation_on_the_ethics_of_artificial_intelligence_-_key_facts.pdf',
  },
  {
    id: 'unesco-genai-2023',
    issuer: 'UNESCO',
    issuerLabel: { ar: 'اليونسكو (UNESCO)', en: 'UNESCO' },
    year: '2023',
    title: {
      ar: 'إرشادات اليونسكو بشأن الذكاء الاصطناعي التوليدي في التعليم والبحث 2023',
      en: 'UNESCO Guidance for Generative AI in Education and Research (2023)',
    },
    summary: {
      ar: 'دليل توجيهي عالمي يساعد وزارات التعليم والجامعات والباحثين على تنظيم استخدام أدوات الذكاء الاصطناعي التوليدي، مع التركيز على حماية وكالة الإنسان، وخصوصية المتعلمين، والضوابط العمرية، وتطوير أساليب التقييم الأكاديمي.',
      en: 'A global policy guide assisting ministries, universities, and researchers in governing generative AI tools with focus on human agency, learner privacy, age appropriateness, and assessment redesign.',
    },
    principles: [
      {
        ar: 'النهج المتمحور حول الإنسان: تعزيز قدرات الطالب والباحث الفكرية لا استبدالها.',
        en: 'Human-centered approach: augmenting rather than replacing students’ and researchers’ intellectual capacities.',
      },
      {
        ar: 'حماية خصوصية المتعلمين ومنع استغلال بيانات الطلاب في تدريب نماذج تجارية.',
        en: 'Protecting learner privacy and preventing student data from being exploited to train commercial models.',
      },
      {
        ar: 'مراعاة الاعتبارات العمرية والنضج المعرفي قبل إتاحة أدوات المحادثة التوليدية للقُصّر.',
        en: 'Enforcing age-appropriate safeguards before exposing minors to conversational generative AI.',
      },
      {
        ar: 'إعادة تصميم التقييمات الأكاديمية لتقييم الفهم والتفكير النقدي والعمليات البحثية الفعلية.',
        en: 'Redesigning academic assessments to measure genuine understanding, critical thinking, and research process.',
      },
    ],
    studentApplication: {
      ar: 'يشدد الدليل على ضرورة عدم إدخال البيانات البحثية غير المنشورة أو البيانات الشخصية للطلاب والمشاركين في أدوات عامة، مع الالتزام بالإفصاح الصريح عن أي استخدام للذكاء الاصطناعي في صياغة أو تنظيم البحث.',
      en: 'The guidance emphasizes never entering unpublished research data or participants’ personal data into public tools, and explicitly disclosing any generative AI assistance in drafting or structuring academic work.',
    },
    officialUrl: 'https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
    citationAr:
      'Miao, F., & Holmes, W. / اليونسكو. (2023). إرشادات الذكاء الاصطناعي التوليدي في التعليم والبحث العلمي. باريس: اليونسكو (نسخة PDF الرسمية). https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
    citationEn:
      'Miao, F., & Holmes, W. / UNESCO. (2023). Guidance for generative AI in education and research. Paris: UNESCO (Official PDF). https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
  },
  {
    id: 'un-res-78-265',
    issuer: 'UN',
    issuerLabel: { ar: 'الأمم المتحدة (UN)', en: 'United Nations (UN)' },
    year: '2024',
    title: {
      ar: 'قرار الجمعية العامة للأمم المتحدة A/RES/78/265 لعام 2024',
      en: 'UN General Assembly Resolution A/RES/78/265 (2024)',
    },
    summary: {
      ar: 'أول قرار جامع تتبناه الجمعية العامة للأمم المتحدة بتوافق الآراء حول اغتنام فرص أنظمة الذكاء الاصطناعي الآمنة والمأمونة والموثوقة من أجل التنمية المستدامة، مع ضمان احترام حقوق الإنسان وتقليص الفجوة الرقمية عالميًا.',
      en: 'The landmark consensus UN General Assembly resolution on seizing the opportunities of safe, secure, and trustworthy artificial intelligence systems for sustainable development while upholding human rights and bridging digital divides.',
    },
    principles: [
      {
        ar: 'السلامة والموثوقية والأمان في تصميم وتشغيل أنظمة الذكاء الاصطناعي.',
        en: 'Safety, security, and trustworthiness throughout AI system design and deployment.',
      },
      {
        ar: 'احترام وحماية حقوق الإنسان والحريات الأساسية والملكية الفكرية والخصوصية.',
        en: 'Respecting and protecting human rights, fundamental freedoms, intellectual property, and privacy.',
      },
      {
        ar: 'سد الفجوة الرقمية ودعم بناء القدرات المعرفية في الدول النامية والمؤسسات التعليمية.',
        en: 'Bridging the digital divide and strengthening AI literacy and capacity building worldwide.',
      },
      {
        ar: 'الحوكمة الشاملة والتعاون الدولي متعدد الأطراف لتقييم المخاطر وضمان الشفافية.',
        en: 'Inclusive global governance and multi-stakeholder cooperation for risk evaluation and transparency.',
      },
    ],
    studentApplication: {
      ar: 'يوضح القرار كيف يمكن للطلاب والجامعات توظيف الذكاء الاصطناعي لتوسيع فرص الوصول إلى المعرفة والتعلم متعدد اللغات، بشرط ألا يتم ذلك على حساب الخصوصية الشخصية أو انتهاك حقوق الملكية الفكرية للمؤلفين.',
      en: 'Demonstrates how students and universities can harness AI to widen access to knowledge and multilingual learning, provided it never compromises personal privacy or authors’ intellectual property rights.',
    },
    officialUrl: 'https://undocs.org/A/RES/78/265',
    citationAr:
      'الجمعية العامة للأمم المتحدة. (2024). القرار A/RES/78/265: اغتنام الفرص التي تتيحها نظم الذكاء الاصطناعي المأمونة والآمنة والموثوق بها لتحقيق التنمية المستدامة. https://undocs.org/A/RES/78/265',
    citationEn:
      'United Nations General Assembly. (2024). Resolution A/RES/78/265: Seizing the opportunities of safe, secure and trustworthy artificial intelligence systems for sustainable development. https://undocs.org/A/RES/78/265',
  },
  {
    id: 'eu-ai-act-2024',
    issuer: 'EU',
    issuerLabel: { ar: 'الاتحاد الأوروبي (EUR-Lex)', en: 'European Union (EUR-Lex)' },
    year: '2024',
    title: {
      ar: 'قانون الذكاء الاصطناعي الأوروبي EU AI Act 2024 (اللائحة 2024/1689)',
      en: 'European Union Artificial Intelligence Act — Regulation (EU) 2024/1689',
    },
    summary: {
      ar: 'أول إطار تشريعي شامل عالميًا لتنظيم الذكاء الاصطناعي وفق نهج قائم على مستوى المخاطر، يصنّف الأنظمة إلى مخاطر غير مقبولة (محظورة)، ومخاطر عالية تخضع لرقابة صارمة، ومتطلبات شفافية واضحة للمحتوى التوليدي.',
      en: 'The world’s first comprehensive legal framework regulating AI through a risk-based approach—banning unacceptable-risk systems, imposing strict oversight on high-risk systems, and mandating transparency for generative content.',
    },
    principles: [
      {
        ar: 'التصنيف القائم على المخاطر: تتناسب الالتزامات القانونية طرديًا مع حجم الضرر المحتمل على الحقوق والسلامة.',
        en: 'Risk-based classification: legal obligations scale proportionally with potential harm to rights and safety.',
      },
      {
        ar: 'الأنظمة المحظورة ذات المخاطر غير المقبولة مثل التلاعب السلوكي الضار أو التصنيف الاجتماعي.',
        en: 'Prohibited unacceptable-risk systems such as harmful behavioral manipulation or social scoring.',
      },
      {
        ar: 'الإشراف البشري الصارم وتوثيق البيانات على الأنظمة عالية المخاطر (مثل القبول الجامعي والتوظيف).',
        en: 'Strict human oversight, risk management, and data documentation for high-risk systems (e.g., education admissions, hiring).',
      },
      {
        ar: 'التزامات الشفافية للمحتوى المولد أو المعدل اصطناعيًا (مثل التزييف العميق) لتمييزه بوضوح.',
        en: 'Transparency obligations requiring AI-generated or manipulated media (including deepfakes) to be clearly labeled.',
      },
    ],
    studentApplication: {
      ar: 'يعزز القانون حق المستخدم في معرفة ما إذا كان يتعامل مع محتوى مولد آليًا، ويوجب على صنّاع المحتوى والطلبة عدم تمرير مواد مولدة بالذكاء الاصطناعي على أنها حقيقية، وفهم مخاطر أنظمة التقييم المؤتمتة.',
      en: 'Reinforces users’ right to know when content is synthetically generated, obligating creators and students not to pass AI-generated media off as authentic and to scrutinize automated decision systems.',
    },
    officialUrl: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
    citationAr:
      'البرلمان الأوروبي ومجلس الاتحاد الأوروبي. (2024). اللائحة (EU) 2024/1689 بشأن وضع قواعد منسقة للذكاء الاصطناعي (قانون الذكاء الاصطناعي). EUR-Lex. https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
    citationEn:
      'European Parliament and Council of the European Union. (2024). Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (Artificial Intelligence Act). EUR-Lex. https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
  },
];

export const LIBRARY_PRESENTATIONS: LibraryPresentation[] = [
  {
    id: 'pres-integrity',
    title: {
      ar: 'النزاهة الأكاديمية في عصر الذكاء الاصطناعي التوليدي',
      en: 'Academic Integrity in the Age of Generative AI',
    },
    audience: { ar: 'طلاب الجامعات وأعضاء هيئة التدريس', en: 'University Students & Faculty' },
    duration: { ar: '15 دقيقة (عرض توعوي قصير)', en: '15 Minutes (Short Awareness Talk)' },
    coreIdea: {
      ar: 'الفرق الدقيق بين الاستعانة بالذكاء الاصطناعي لتنظيم الفهم، وبين الانتحال الآلي وتسليم نصوص لم يكتبها الطالب أو يراجعها.',
      en: 'Drawing the clear line between using AI to structure understanding versus automated plagiarism and unreviewed submission.',
    },
    slidesOutline: [
      { ar: '1. مقدمة: لماذا تغير الذكاء الاصطناعي التوليدي قواعد البحث والكتابة؟', en: '1. Intro: How generative AI shifted research and writing norms.' },
      { ar: '2. الفرق بين الاستعانة المشروعة (العصف الذهني) والانتحال الأكاديمي.', en: '2. Distinguishing legitimate brainstorming from academic dishonesty.' },
      { ar: '3. ظاهرة الهلوسة العلمية: أمثلة حقيقية لمراجع وهمية.', en: '3. Scientific hallucinations: real cases of fabricated citations.' },
      { ar: '4. ضوابط الإفصاح الأكاديمي الموصى بها في إرشادات اليونسكو 2023.', en: '4. Recommended academic disclosure norms per UNESCO 2023.' },
      { ar: '5. قائمة التحقق الخماسية قبل تسليم أي تكليف جامعي.', en: '5. Five-step checklist before submitting any assignment.' },
    ],
    practicalExample: {
      ar: 'اطلب من الأداة اقتراح محاور لمناقشة بحث، ثم اقرأ المراجع المعتمدة بنفسك واكتب التحليل بأسلوبك مع تذييل يوضح دور الأداة.',
      en: 'Ask AI to suggest discussion angles, then read primary sources yourself, write the analysis in your own voice, and include a brief disclosure note.',
    },
    referenceTitle: { ar: 'إرشادات اليونسكو للذكاء الاصطناعي في التعليم 2023 (PDF)', en: 'UNESCO GenAI Education Guidance 2023 (PDF)' },
    referenceUrl: 'https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
  },
  {
    id: 'pres-privacy',
    title: {
      ar: 'حماية البيانات الشخصية والملكية الفكرية عند استخدام أدوات الدردشة',
      en: 'Protecting Personal Data & Intellectual Property in AI Chats',
    },
    audience: { ar: 'الباحثون والموظفون وطلاب الدراسات العليا', en: 'Researchers, Staff & Graduate Students' },
    duration: { ar: '12 دقيقة', en: '12 Minutes' },
    coreIdea: {
      ar: 'كل نص ترفعه إلى نموذج عام قد يُخزن أو يُراجع لتحسين النموذج ما لم تتبع إعدادات الخصوصية وإخفاء الهوية.',
      en: 'Prompts submitted to public models may be logged or used for training unless privacy controls and anonymization are applied.',
    },
    slidesOutline: [
      { ar: '1. كيف تتعامل المنصات العامة مع مدخلات المستخدم؟', en: '1. How public AI platforms process and retain user prompts.' },
      { ar: '2. مخاطر تسريب البيانات البحثية غير المنشورة وأسرار العمل.', en: '2. Risks of leaking unpublished research and workplace secrets.' },
      { ar: '3. تقنية إخفاء الهوية (Anonymization) قبل إدخال النصوص.', en: '3. Data anonymization techniques before prompting.' },
      { ar: '4. مقارنة بين الأدوات العامة وبيئات المؤسسات المحمية.', en: '4. Comparing public consumer tools vs enterprise-protected workspaces.' },
    ],
    practicalExample: {
      ar: 'استبدال أسماء المرضى أو العملاء وأرقامهم الوطنية برموز مثل [مشارك أ] قبل طلب تلخيص الملاحظات.',
      en: 'Replacing patient or client names and IDs with neutral codes like [Participant A] prior to summarizing notes.',
    },
    referenceTitle: { ar: 'دليل هيئة ICO لحماية البيانات والذكاء الاصطناعي', en: 'ICO Guidance on AI and Data Protection' },
    referenceUrl: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/',
  },
  {
    id: 'pres-deepfake',
    title: {
      ar: 'الوعي الإعلامي ومهارات كشف التزييف العميق في الحياة اليومية',
      en: 'Media Literacy & Deepfake Detection Skills in Daily Life',
    },
    audience: { ar: 'جميع المستخدمين والإعلاميين والطلاب', en: 'General Public, Journalists & Students' },
    duration: { ar: '15 دقيقة', en: '15 Minutes' },
    coreIdea: {
      ar: 'الجمع بين الملاحظة البصرية والسمعية الدقيقة، والتحقق من المصدر الأصلي، وتقنيات توثيق الأصل الرقمي مثل C2PA.',
      en: 'Combining visual/auditory scrutiny, source triangulation, and provenance standards like C2PA.',
    },
    slidesOutline: [
      { ar: '1. ما هو التزييف العميق الصوتي والمرئي وكيف يُنتج؟', en: '1. What audio/video deepfakes are and how they are synthesized.' },
      { ar: '2. علامات الخلل التقنية في الإضاءة والشفاه والظلال.', en: '2. Technical cues: lighting, lip-sync, and shadow inconsistencies.' },
      { ar: '3. التحقق عبر القنوات المعاكسة في المكالمات والطلبات المالية.', en: '3. Out-of-band verification for urgent calls or financial requests.' },
      { ar: '4. دور معايير توثيق المحتوى C2PA في استعادة الثقة الرقمية.', en: '4. Role of C2PA provenance credentials in restoring digital trust.' },
    ],
    practicalExample: {
      ar: 'عند تلقي رسالة صوتية عاجلة من زميل أو قريب يطلب تحويلًا ماليًا، أغلق وأعد الاتصال عبر رقم معروف مسبقًا.',
      en: 'If an urgent voice note from a colleague or relative requests money, hang up and call back on a known trusted number.',
    },
    referenceTitle: { ar: 'تحالف مصدر المحتوى والأصالة C2PA', en: 'Coalition for Content Provenance and Authenticity (C2PA)' },
    referenceUrl: 'https://c2pa.org',
  },
];

export const LIBRARY_INFOGRAPHICS: LibraryInfographic[] = [
  {
    id: 'info-privacy',
    title: { ar: 'إنفوجرافيك: حماية الخصوصية والبيانات', en: 'Infographic: Protecting Privacy & Data' },
    focus: { ar: 'الخصوصية والأمان الرقمي', en: 'Privacy & Digital Safety' },
    coreIdea: {
      ar: 'قاعدة ذهبية بسيطة: لا تكتب في نافذة الدردشة أي معلومة لا تقبل نشرها علنًا.',
      en: 'A simple golden rule: never type into a public AI prompt anything you would not publish openly.',
    },
    steps: [
      { ar: '1. امسح الأسماء وأرقام الهواتف والهويات والعناوين قبل اللصق.', en: '1. Strip names, phone numbers, IDs, and addresses before pasting.' },
      { ar: '2. لا ترفع مستندات سرية أو أكواد برمجية خاصة بالشركة في أدوات عامة.', en: '2. Never upload confidential documents or proprietary code to public tools.' },
      { ar: '3. راجع إعدادات الخصوصية وعطّل خيار استخدام المحادثات في التدريب متى أمكن.', en: '3. Review privacy settings and opt out of training history whenever possible.' },
      { ar: '4. تحقّق من سياسة مؤسستك الأكاديمية أو المهنية للأدوات المعتمدة.', en: '4. Verify which tools are approved by your university or organization.' },
    ],
    example: {
      ar: 'مثال: قبل تلخيص محضر اجتماع، استبدل أسماء الموظفين والأرقام المالية بمتغيرات عامة.',
      en: 'Example: Before summarizing meeting minutes, replace staff names and financial figures with generic placeholders.',
    },
    referenceTitle: { ar: 'دليل ICO للذكاء الاصطناعي وحماية البيانات', en: 'ICO AI & Data Protection Guidance' },
    referenceUrl: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/',
  },
  {
    id: 'info-deepfake',
    title: { ar: 'إنفوجرافيك: خطوات اكتشاف التزييف العميق', en: 'Infographic: Detecting Deepfakes' },
    focus: { ar: 'التحقق البصري والسمعي', en: 'Visual & Audio Verification' },
    coreIdea: {
      ar: 'لا تعتمد على الانطباع الأول؛ افحص السياق التقني والمصدر الرسمي معًا.',
      en: 'Never trust first impressions; inspect both technical cues and official provenance.',
    },
    steps: [
      { ar: '1. راقب حركة الشفاه والأسنان وحواف الوجه والنظارات عند الحركة السريعة.', en: '1. Watch lip-sync, teeth edges, face boundaries, and glasses during rapid motion.' },
      { ar: '2. استمع إلى نبرة الصوت: هل هناك رتابة آلية أو تقطّع غير طبيعي في التنفس؟', en: '2. Listen to vocal cadence for robotic flatness or unnatural breathing gaps.' },
      { ar: '3. تحقق من إضاءة الوجه مقارنة بظلال الخلفية.', en: '3. Compare facial lighting against background shadows.' },
      { ar: '4. ابحث عن الخبر في الوكالات الرسمية أو نفّذ بحثًا عكسيًا للصور.', en: '4. Cross-check with official agencies or run a reverse image search.' },
    ],
    example: {
      ar: 'مثال: تجربة منصة Detect Fakes البحثية لتدريب العين على تمييز الوجوه المولدة.',
      en: 'Example: Practicing visual discernment using the Detect Fakes academic research project.',
    },
    referenceTitle: { ar: 'مشروع Detect Fakes البحثي', en: 'Detect Fakes Research Project' },
    referenceUrl: 'https://detectfakes.kellogg.northwestern.edu/',
  },
  {
    id: 'info-factcheck',
    title: { ar: 'إنفوجرافيك: التحقق من المعلومات التي ينتجها الذكاء الاصطناعي', en: 'Infographic: Fact-Checking AI Outputs' },
    focus: { ar: 'جودة المعلومات ومكافحة الهلوسة', en: 'Information Quality & Anti-Hallucination' },
    coreIdea: {
      ar: 'السلاسة اللغوية ليست دليلًا على الصحة العلمية؛ كل معلومة تحتاج مصدرًا مستقلًا.',
      en: 'Linguistic fluency does not prove factual accuracy; every claim needs an independent source.',
    },
    steps: [
      { ar: '1. افصل بين الأفكار التنظيمية وبين الحقائق والأرقام والمراجع.', en: '1. Separate organizational outlines from hard facts, numbers, and citations.' },
      { ar: '2. ابحث عن كل مرجع بالاسم والمؤلف وسنة النشر ومعرف DOI في قواعد البيانات العلمية.', en: '2. Verify every citation by title, author, year, and DOI in scholarly databases.' },
      { ar: '3. قارن الإجابة بمصدرين مستقلين موثوقين على الأقل.', en: '3. Cross-check every factual claim against at least two independent primary sources.' },
      { ar: '4. راجع الأرقام والحسابات والنسب المئوية يدويًا.', en: '4. Manually recalculate numbers, formulas, and percentages.' },
    ],
    example: {
      ar: 'مثال: عند طلب ملخص ورقة بحثية، قارن النتيجة بملف PDF الأصلي للورقة.',
      en: 'Example: When summarizing a paper, compare every extracted figure against the original PDF.',
    },
    referenceTitle: { ar: 'معايير اللجنة الدولية لمحرري المجلات الطبية ICMJE', en: 'ICMJE Recommendations on Authorship & AI' },
    referenceUrl: 'https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html',
  },
];

export const LIBRARY_VIDEOS: LibraryVideo[] = [
  {
    id: 'vid-mit-101',
    title: { ar: 'مقدمة في الذكاء الاصطناعي — MIT AI 101', en: 'AI 101 Video Presentation — MIT OpenCourseWare' },
    publisher: { ar: 'معهد ماساتشوستس للتكنولوجيا (MIT OCW)', en: 'MIT OpenCourseWare' },
    description: {
      ar: 'عرض تقديمي أكاديمي مبسط من MIT يشرح المبادئ الأساسية للذكاء الاصطناعي، وتطبيقاته، وحدوده التقنية لغير المتخصصين.',
      en: 'An accessible MIT academic presentation explaining core principles of artificial intelligence, real applications, and technical boundaries.',
    },
    watchUrl: 'https://www.youtube.com/watch?v=KsHOdr5UYZ0',
    coreIdea: {
      ar: 'فهم ما يستطيع الذكاء الاصطناعي فعله فعليًا مقابل ما هو خارج نطاق قدراته الحالية.',
      en: 'Understanding what AI can realistically accomplish versus what lies beyond current capabilities.',
    },
    keyTakeaways: [
      { ar: 'التمييز بين الذكاء البشري الشامل والأنظمة الضيقة المتخصصة.', en: 'Distinguishing general human intelligence from narrow task-specific systems.' },
      { ar: 'أهمية جودة البيانات في تحديد دقة المخرجات.', en: 'How data quality governs output accuracy.' },
      { ar: 'ضرورة الإشراف البشري في التطبيقات الحساسة.', en: 'Why human oversight remains vital in sensitive domains.' },
    ],
  },
  {
    id: 'vid-3b1b-nn',
    title: { ar: 'كيف تعمل الشبكات العصبية وآلية الانتباه (سلسلة مرئية)', en: 'Neural Networks & Attention Visual Video Series' },
    publisher: { ar: '3Blue1Brown (Grant Sanderson)', en: '3Blue1Brown (Grant Sanderson)' },
    description: {
      ar: 'سلسلة شروحات مرئية عميقة ومبسطة توضح البنية الرياضية والهندسية للشبكات العصبية ومعمارية المحولات Transformer.',
      en: 'Acclaimed visual deep-dive series explaining the intuition behind neural networks, backpropagation, and Transformer attention.',
    },
    watchUrl: 'https://www.youtube.com/watch?v=aircAruvnKk',
    coreIdea: {
      ar: 'الشبكة العصبية تعتمد على حسابات خطية ولاخطية وأوزان متعلمة، وليس على التفكير الواعي.',
      en: 'Neural networks rely on layered mathematical weights and vector transformations, not conscious thought.',
    },
    keyTakeaways: [
      { ar: 'توضيح الطبقات المخفية والأوزان والانحيازات بصريًا.', en: 'Visual breakdown of hidden layers, weights, and biases.' },
      { ar: 'كيف تُحوّل الكلمات إلى متجهات Embeddings.', en: 'How words become numerical vectors (Embeddings).' },
      { ar: 'دور آلية الانتباه Attention في ربط السياق.', en: 'How Attention links contextual relationships across tokens.' },
    ],
  },
  {
    id: 'vid-mit-deep',
    title: { ar: 'مقدمة في التعلم العميق — MIT 6.S191', en: 'Introduction to Deep Learning — MIT 6.S191' },
    publisher: { ar: 'معهد ماساتشوستس للتكنولوجيا (MIT 6.S191)', en: 'MIT 6.S191' },
    description: {
      ar: 'محاضرات جامعية مفتوحة تغطي أساسيات التعلم العميق والشبكات العصبية والنماذج التوليدية الحديثة.',
      en: 'Open university lecture series covering deep learning foundations, sequence modeling, and modern generative models.',
    },
    watchUrl: 'https://www.youtube.com/watch?v=II4giR4vOOo',
    coreIdea: {
      ar: 'الربط المنهجي بين النظرية الرياضية للتعلم العميق وتطبيقاتها العملية وأخلاقياتها.',
      en: 'Connecting mathematical foundations of deep learning to real-world applications and ethical considerations.',
    },
    keyTakeaways: [
      { ar: 'فهم العلاقة بين تعلم الآلة والتعلم العميق.', en: 'Understanding the hierarchy between ML and Deep Learning.' },
      { ar: 'مقدمة إلى النماذج اللغوية الكبيرة والتوليد.', en: 'Foundations of Large Language Models and generation.' },
      { ar: 'تحديات التحيز وتفسير قرارات النماذج.', en: 'Challenges of bias and model interpretability.' },
    ],
  },
  {
    id: 'vid-mit-6034',
    title: { ar: 'محاضرات الذكاء الاصطناعي الكلاسيكي والحديث — MIT 6.034', en: 'Artificial Intelligence Video Lectures — MIT 6.034' },
    publisher: { ar: 'MIT OpenCourseWare', en: 'MIT OpenCourseWare' },
    description: {
      ar: 'سلسلة محاضرات تاريخية وأكاديمية رصينة حول مفاهيم البحث والتمثيل المعرفي والتعلم في الذكاء الاصطناعي.',
      en: 'Classic university video lectures covering search, knowledge representation, reasoning, and learning in AI.',
    },
    watchUrl: 'https://www.youtube.com/watch?v=TjZBTDzGeGg',
    coreIdea: {
      ar: 'إدراك الجذور العلمية لمجال الذكاء الاصطناعي منذ القواعد المنطقية حتى الأنظمة الحديثة.',
      en: 'Tracing AI’s scientific roots from symbolic logic to modern statistical learning.',
    },
    keyTakeaways: [
      { ar: 'الذكاء الاصطناعي أوسع بكثير من نماذج المحادثة فقط.', en: 'AI is far broader than conversational chatbots alone.' },
      { ar: 'كيف تطورت خوارزميات الاستدلال والتعلم.', en: 'How inference and learning algorithms evolved.' },
      { ar: 'الفرق بين الأنظمة القائمة على القواعد وتعلم الآلة.', en: 'Difference between rule-based systems and machine learning.' },
    ],
  },
  {
    id: 'vid-detect-fakes',
    title: { ar: 'مختبر اكتشاف التزييف العميق — Detect Fakes', en: 'Detect Fakes Interactive Media Lab' },
    publisher: { ar: 'جامعة نورثويسترن / مشروع MIT Media Lab', en: 'Northwestern / MIT Media Lab Project' },
    description: {
      ar: 'مورد علمي تفاعلي يعرض مقاطع ووجوهًا حقيقية ومولدة بالذكاء الاصطناعي لتدريب المستخدمين على ملاحظة التزييف.',
      en: 'An interactive scientific project showcasing real versus AI-synthesized faces and clips to train human discernment.',
    },
    watchUrl: 'https://detectfakes.kellogg.northwestern.edu/',
    coreIdea: {
      ar: 'الوعي البشري المدعوم بالأمثلة العلمية هو خط الدفاع الأول ضد التضليل البصري.',
      en: 'Trained human perception backed by scientific benchmarks is the first defense against visual misinformation.',
    },
    keyTakeaways: [
      { ar: 'تحدي التمييز بالعين المجردة في الأجيال الحديثة من التوليد.', en: 'Limits of naked-eye detection in modern generative media.' },
      { ar: 'العلامات الدقيقة في الأنسجة والملامح والخلفيات.', en: 'Subtle artifacts in textures, features, and backgrounds.' },
      { ar: 'أهمية التحقق السياقي وعدم الاكتفاء بالانطباع.', en: 'Why contextual verification beats gut instinct.' },
    ],
  },
];

export const SMART_SCALE_DATA = {
  quote: {
    ar: 'الميزان الحقيقي ليس في كثرة الاعتماد على الأداة، بل في وعي المستخدم وقدرته على المراجعة والقرار السليم',
    en: 'The true scale lies not in how heavily we rely on the tool, but in the user’s awareness and ability to review and decide wisely',
  },
  benefitsNote: {
    ar: 'تفعيل كفة الفوائد: الذكاء الاصطناعي يسرّع العصف الذهني، وتلخيص النصوص الطويلة التي قرأتها، وتنظيم المسودات، واكتشاف الأنماط في البيانات البحثية عند اقترانه بمراجعة بشرية واعية.',
    en: 'Benefits Tilted: AI accelerates brainstorming, summarizing texts you have read, structuring drafts, and spotting patterns in data when paired with vigilant human review.',
  },
  risksNote: {
    ar: 'تحذير كفة المخاطر: الاعتماد الكلي دون تحقق يؤدي إلى اختلاق مراجع (Hallucination)، وترسيخ التحيز (Bias)، وانتهاك النزاهة الأكاديمية، وتسريب البيانات الشخصية أو السرية.',
    en: 'Risks Warning: Unchecked reliance invites fabricated citations (Hallucination), algorithmic Bias, academic integrity violations, and accidental leakage of private or confidential data.',
  },
  balancedNote: {
    ar: 'حالة التوازن المثالية: استفد من قدرات الأداة في المراحل المساندة، واحتفظ دائمًا بزمام التحقق العلمي وحماية الخصوصية والقرار النهائي.',
    en: 'Optimal Balance: Leverage AI for assistive tasks while keeping scientific verification, privacy protection, and final judgment firmly in human hands.',
  },
  doDontCards: [
    {
      id: 'card-refs',
      title: { ar: 'تلخيص المراجع', en: 'Summarizing References' },
      doText: {
        ar: 'استخدم الأداة لتلخيص مرجع قرأته وفهمته، ثم راجع الملخص بنفسك.',
        en: 'Use the tool to summarize a reference you have already read and understood, then verify the summary yourself.',
      },
      dontText: {
        ar: 'لا تعتمد على تلخيص مرجع لم تقرأه أصلًا.',
        en: 'Do not rely on summaries of references you have never actually read.',
      },
      checkNote: {
        ar: 'تحقق من العنوان واسم المؤلف وسنة النشر، وقارن الملخص بالمصدر الأصلي.',
        en: 'Verify title, author name, and publication year, and compare the summary against the original source.',
      },
    },
    {
      id: 'card-homework',
      title: { ar: 'الواجبات الدراسية', en: 'Academic Assignments' },
      doText: {
        ar: 'استخدم الذكاء الاصطناعي لتنظيم الأفكار وإعداد مسودة أولية، ثم أعد صياغتها بأسلوبك.',
        en: 'Use AI to organize ideas and prepare a rough outline, then rewrite it in your own voice and reasoning.',
      },
      dontText: {
        ar: 'لا تسلّم عملًا كتبته الأداة بالكامل دون مراجعة أو توضيح استخدامها.',
        en: 'Do not submit work written entirely by an AI tool without review or required disclosure.',
      },
      checkNote: {
        ar: 'تحقق من المعلومات والتزم بقواعد النزاهة الأكاديمية.',
        en: 'Fact-check all claims and strictly adhere to academic integrity rules.',
      },
    },
    {
      id: 'card-media',
      title: { ar: 'الصور والفيديوهات', en: 'Images & Videos' },
      doText: {
        ar: 'وضّح أن الصورة أو الفيديو تم إنشاؤه بالذكاء الاصطناعي عندما يكون ذلك مناسبًا.',
        en: 'Clearly disclose when an image or video was generated by AI wherever appropriate.',
      },
      dontText: {
        ar: 'لا تنشر محتوى مولدًا باعتباره صورة أو تسجيلًا حقيقيًا.',
        en: 'Do not publish synthetic media as an authentic photograph or real-world recording.',
      },
      checkNote: {
        ar: 'تحقق من المصدر والأصالة قبل النشر.',
        en: 'Verify provenance and authenticity before publishing or sharing.',
      },
    },
    {
      id: 'card-privacy',
      title: { ar: 'البيانات الشخصية', en: 'Personal Data' },
      doText: {
        ar: 'احذف أو أخفِ البيانات الحساسة قبل استخدام أي أداة.',
        en: 'Remove or redact sensitive data before entering any text into an AI tool.',
      },
      dontText: {
        ar: 'لا تدخل أسماء أو أرقام هواتف أو بيانات عملاء أو مستندات خاصة في أدوات عامة.',
        en: 'Do not enter names, phone numbers, client records, or private documents into public AI tools.',
      },
      checkNote: {
        ar: 'راجع المحتوى قبل إرساله وتأكد من عدم وجود بيانات تعريفية أو سرية.',
        en: 'Inspect content before sending to ensure zero identifying or confidential details remain.',
      },
    },
  ],
  goldenRules: [
    { ar: 'تحقق من المعلومات من مصدر موثوق.', en: 'Verify information against reliable primary sources.' },
    { ar: 'لا تشارك بياناتك الخاصة.', en: 'Never share your private or sensitive data.' },
    { ar: 'أفصح عن استخدام أدوات الذكاء الاصطناعي عند الحاجة.', en: 'Disclose AI tool usage whenever required.' },
    { ar: 'راجع المحتوى قبل نشره أو تسليمه.', en: 'Review all content thoroughly before publishing or submitting.' },
    { ar: 'تذكر أن الإنسان مسؤول عن القرار النهائي.', en: 'Remember that humans are responsible for the final decision.' },
  ],
  checklistQuestions: [
    {
      id: 'chk-1',
      ar: 'هل تحققت من المعلومات من مصدر موثوق؟',
      en: 'Have I verified the information from a reliable source?',
    },
    {
      id: 'chk-2',
      ar: 'هل راجعت النص وأعدت صياغته بأسلوبي؟',
      en: 'Have I reviewed the text and rewritten it in my own style?',
    },
    {
      id: 'chk-3',
      ar: 'هل وضحت استخدام أداة الذكاء الاصطناعي عند الحاجة؟',
      en: 'Have I disclosed AI tool usage where needed?',
    },
    {
      id: 'chk-4',
      ar: 'هل تأكدت من أن الصورة أو الفيديو ليس مزيفًا أو مضللًا؟',
      en: 'Have I confirmed that the image or video is not synthetic or misleading?',
    },
    {
      id: 'chk-5',
      ar: 'هل تأكدت من عدم مشاركة بيانات شخصية أو خاصة؟',
      en: 'Have I ensured no personal or private data was shared?',
    },
  ],
  terms: [
    {
      term: 'Hallucination',
      ar: 'معلومات مختلقة تبدو صحيحة، مثل مرجع غير موجود.',
      en: 'Fabricated information presented confidently as true, such as a non-existent academic citation.',
    },
    {
      term: 'Bias',
      ar: 'تحيز ناتج عن بيانات تدريب غير متوازنة قد يؤدي إلى نتائج غير عادلة.',
      en: 'Systematic skew resulting from imbalanced training data that can produce unfair outcomes.',
    },
  ],
  closingVerbatim: {
    ar: 'يبقى الذكاء الاصطناعي أداة مساعدة فعالة عندما نضعه في موضعه الصحيح: نبدأ به لتسريع الفهم وتنظيم الأفكار الاستفادة، ونحمي بياناتنا ونتحقق من دقة ومصداقية كل معلومة قبل اعتمادها الأمان، ونلتزم بقواعد النزاهة والشفافية في الدراسة والعمل المسؤولية. فالميزان الحقيقي ليس في كثرة الاعتماد على الأداة، بل في وعي المستخدم وقدرته على المراجعة والقرار السليم.',
    en: 'Artificial intelligence remains an effective assistive tool when placed in its proper role: we begin with it to accelerate comprehension and organize ideas (Benefit), protect our data and verify the accuracy and credibility of every fact before adopting it (Safety), and uphold integrity and transparency in study and work (Responsibility). For the true scale lies not in heavy reliance on the tool, but in the user’s awareness and capacity for sound review and judgment.',
  },
};

export const ETHICS_QUIZ_QUESTIONS: QuizScenario[] = [
  {
    id: 'eq-1',
    topic: { ar: 'النزاهة الأكاديمية', en: 'Academic Integrity' },
    scenario: {
      ar: 'طلب أستاذ المادة من الطالب «كريم» كتابة تقرير تحليلي من 5 صفحات حول أثر الطاقة المتجددة، وأرفق أداة الذكاء الاصطناعي قائمة بـ 6 مراجع علمية تبدو دقيقة للغاية.',
      en: 'An instructor asked a student to write a 5-page analytical report on renewable energy. An AI tool generated the essay along with 6 seemingly precise scholarly references.',
    },
    question: {
      ar: 'ما التصرف الأكثر مسؤولية ونزاهة أكاديمية قبل تسليم التقرير؟',
      en: 'What is the most responsible and academically honest course of action before submitting?',
    },
    options: [
      {
        key: 'A',
        text: {
          ar: 'تسليم التقرير والمراجع كما هي لأن تنسيقها مطابق لنظام APA.',
          en: 'Submit the report and references as-is because their APA formatting looks accurate.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر جسيم: النماذج اللغوية كثيرًا ما تختلق مراجع وهمية (Hallucination)، وقد يؤدي تسليمها دون قراءة إلى عقوبة انتحال أو رسوب أكاديمي.',
          en: 'High risk: language models frequently hallucinate non-existent citations, risking academic sanctions.',
        },
      },
      {
        key: 'B',
        text: {
          ar: 'الاحتفاظ بالنص المولد مع حذف قائمة المراجع لتفادي اكتشاف الأخطاء.',
          en: 'Keep the AI-written body text and delete the reference list to avoid error detection.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: حذف المراجع يُضعف التوثيق العلمي، كما أن تسليم نص كتبته الأداة بالكامل دون صياغة شخصية يخالف النزاهة الأكاديمية.',
          en: 'Risk: removing citations undermines scholarship, and submitting unedited AI prose violates academic integrity.',
        },
      },
      {
        key: 'C',
        text: {
          ar: 'قراءة المصادر الأصلية في قواعد البيانات العلمية، وكتابة التحليل بأسلوبك الشخصي، والإفصاح عن استخدام الأداة في التنظيم إن لزم.',
          en: 'Verify and read the primary sources in scholarly databases, write the analysis in your own voice, and disclose AI outlining help if required.',
        },
        isCorrect: true,
      },
      {
        key: 'D',
        text: {
          ar: 'طلب إعادة صياغة النص من أداة أخرى لتمرير برامج كشف الانتحال.',
          en: 'Run the text through an AI paraphraser to bypass plagiarism detectors.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: التحايل على أدوات الكشف يكرس الغش الأكاديمي ولا يعالج عدم دقة المعلومات أو غياب الفهم الحقيقي.',
          en: 'Risk: evading detection is dishonest and leaves factual errors and lack of genuine comprehension unresolved.',
        },
      },
    ],
    correctExplanation: {
      ar: 'التحقق من وجود المراجع الفعلية، وقراءتها، وإعادة بناء التحليل بفهمك وأسلوبك، مع الشفافية تجاه سياسة المقرر، هو جوهر النزاهة الأكاديمية.',
      en: 'Verifying real primary sources, reading them directly, authoring the analysis in your own words, and complying with disclosure policies uphold academic integrity.',
    },
  },
  {
    id: 'eq-2',
    topic: { ar: 'الخصوصية وحماية البيانات', en: 'Privacy & Data Protection' },
    scenario: {
      ar: 'تعمل «سارة» في قسم الموارد البشرية وتريد استخدام أداة محادثة مجانية عامة لتلخيص ملاحظات تقييم الأداء السنوي لـ 15 موظفًا يتضمن أسماءهم وأرقامهم الوظيفية ومشكلاتهم الصحية.',
      en: 'Sara works in HR and wants to paste annual performance evaluations for 15 employees—including full names, employee IDs, and medical notes—into a free public AI chatbot for summarization.',
    },
    question: {
      ar: 'ما الإجراء الصحيح لحماية الخصوصية قبل التعامل مع أي أداة ذكاء اصطناعي؟',
      en: 'What is the proper privacy-preserving action before using any AI tool?',
    },
    options: [
      {
        key: 'A',
        text: {
          ar: 'لصق الملف كاملًا وطلب عدم حفظ المحادثة داخل النص الموجه للأداة.',
          en: 'Paste the full document and write "please do not save this" inside the prompt.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: كتابة طلب في المحادثة لا يمنع تقنيًا أو قانونيًا تخزين المدخلات أو معالجتها على خوادم خارجية.',
          en: 'Risk: asking inside the prompt does not technically or legally prevent external server logging or training retention.',
        },
      },
      {
        key: 'B',
        text: {
          ar: 'عدم إدخال البيانات الحساسة في أداة عامة، واستخدام أداة مؤسسية معتمدة بعد حذف كل المعرفات الشخصية.',
          en: 'Never input sensitive data into public tools; use an approved enterprise environment only after stripping all personal identifiers.',
        },
        isCorrect: true,
      },
      {
        key: 'C',
        text: {
          ar: 'حذف الاسم الأول فقط مع الإبقاء على الرقم الوظيفي والتفاصيل الصحية.',
          en: 'Delete only first names while keeping employee IDs and medical details.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: الرقم الوظيفي والبيانات الصحية تمثل بيانات تعريفية غير مباشرة وشديدة الحساسية.',
          en: 'Risk: employee IDs and medical records remain highly sensitive indirect identifiers.',
        },
      },
      {
        key: 'D',
        text: {
          ar: 'تحويل الملف إلى صورة PDF وإرسالها لأن الصور لا تُقرأ مثل النصوص.',
          en: 'Convert the file to an image PDF because images are not processed like text.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: النماذج متعددة الوسائط تقرأ النصوص داخل الصور والملفات عبر تقنيات OCR وتخزنها بنفس الطريقة.',
          en: 'Risk: multimodal AI tools extract text from images and PDFs automatically and process them similarly.',
        },
      },
    ],
    correctExplanation: {
      ar: 'حماية البيانات تتطلب عدم رفع أي بيانات تعريفية أو صحية أو سرية إلى خدمات عامة، والاقتصار على البيئات المؤسسية المصرح بها بعد إخفاء الهوية.',
      en: 'Data protection requires keeping personally identifiable and medical records out of public tools and using approved workspaces only after full anonymization.',
    },
  },
  {
    id: 'eq-3',
    topic: { ar: 'التحقق من الأخبار والتزييف العميق', en: 'Fact-Checking & Deepfakes' },
    scenario: {
      ar: 'انتشر مقطع فيديو قصير على وسائل التواصل يظهر فيه مسؤول مصرفي يعلن إغلاق جميع فروع البنك غدًا، ويدعو العملاء لسحب أموالهم فورًا عبر رابط مرفق.',
      en: 'A short viral clip shows a banking executive announcing all branches will close tomorrow and urging customers to withdraw funds immediately via an attached link.',
    },
    question: {
      ar: 'ما الخطوة الأولى والأسلم قبل إعادة نشر الفيديو أو التفاعل مع الرابط؟',
      en: 'What is the safest first step before resharing the clip or clicking the link?',
    },
    options: [
      {
        key: 'A',
        text: {
          ar: 'إعادة نشر المقطع لتحذير الأصدقاء سريعًا قبل التأكد.',
          en: 'Reshare the clip immediately to warn friends before checking.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: نشر المقاطع المزيفة يسهم في نشر الذعر المالي ومضاعفة أثر التضليل.',
          en: 'Risk: resharing unverified clips spreads panic and amplifies disinformation.',
        },
      },
      {
        key: 'B',
        text: {
          ar: 'الضغط على الرابط المرفق للتحقق من هوية الموقع.',
          en: 'Click the attached link to inspect the website.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر أمني: الروابط المرفقة بمقاطع التزييف العميق كثيرًا ما تكون صفحات تصيد احتيالي لسرقة بيانات الدخول.',
          en: 'Security risk: links paired with urgent deepfakes are frequently phishing traps designed to steal credentials.',
        },
      },
      {
        key: 'C',
        text: {
          ar: 'فحص المؤشرات البصرية والسمعية والتأكد مباشرة من الموقع الرسمي للبنك والوكالات الموثوقة قبل أي إجراء.',
          en: 'Inspect visual/auditory cues and verify directly via the bank’s official website and trusted news agencies before taking action.',
        },
        isCorrect: true,
      },
      {
        key: 'D',
        text: {
          ar: 'قراءة التعليقات أسفل الفيديو للاعتماد على رأي الأغلبية.',
          en: 'Read the comment section and trust the majority opinion.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: التعليقات قد تكون موجهة بحسابات آلية (Bots) ولا تُعد مصدر تحقق موثوقًا.',
          en: 'Risk: comment threads can be manipulated by bots and never replace official verification.',
        },
      },
    ],
    correctExplanation: {
      ar: 'مواجهة التزييف العميق والهندسة الاجتماعية تبدأ بالهدوء، وفحص التناقضات التقنية، والرجوع إلى القنوات الرسمية المستقلة.',
      en: 'Countering deepfakes and social engineering starts with pausing, inspecting technical cues, and checking independent official channels.',
    },
  },
  {
    id: 'eq-4',
    topic: { ar: 'الملكية الفكرية ونسب المحتوى', en: 'Intellectual Property & Attribution' },
    scenario: {
      ar: 'صمّم «طارق» غلافًا لكتاب ومقاطع صور توضيحية باستخدام مولد صور بالذكاء الاصطناعي بأسلوب يشبه تمامًا لوحات رسام معاصر مشهور دون إذنه، وينوي بيعها ونسبها لنفسه كرسم يدوي.',
      en: 'Tariq used an AI image generator to mimic a living artist’s signature style without permission, intending to sell the illustrations and claim he painted them by hand.',
    },
    question: {
      ar: 'أين يكمن الخلل الأخلاقي والقانوني في هذا التصرف؟',
      en: 'Where does the ethical and legal violation lie in this action?',
    },
    options: [
      {
        key: 'A',
        text: {
          ar: 'تضليل الجمهور حول أصل العمل، وانتحال أسلوب فنان حي دون موافقته، وغياب الإفصاح.',
          en: 'Misleading audiences about authorship, mimicking a living artist’s signature style for commercial gain without consent, and omitting disclosure.',
        },
        isCorrect: true,
      },
      {
        key: 'B',
        text: {
          ar: 'لا يوجد أي إشكال لأن الصور الرقمية لا تخضع لحقوق النشر.',
          en: 'There is no issue because digital images are exempt from copyright.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: الحقوق الأدبية والمادية تنطبق على الأعمال الرقمية والفنية، والادعاء الكاذب يضر بالسمعة المهنية.',
          en: 'Risk: intellectual property and moral rights apply to digital art, and false attribution damages credibility.',
        },
      },
      {
        key: 'C',
        text: {
          ar: 'الخطأ الوحيد هو استخدام دقة صورة منخفضة.',
          en: 'The only mistake is using low image resolution.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: المشكلة تتعلق بالأمانة والشفافية وحقوق المبدعين وليست مسألة تقنية.',
          en: 'Risk: the issue is honesty, transparency, and creator rights, not pixel resolution.',
        },
      },
      {
        key: 'D',
        text: {
          ar: 'يكفي تغيير ألوان الخلفية لتصبح ملكية خالصة دون إفصاح.',
          en: 'Changing background colors makes it purely original with no disclosure needed.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: التعديلات الشكلية البسيطة لا تبرر الادعاء بأن العمل المولد آليًا مرسوم يدويًا.',
          en: 'Risk: minor color tweaks do not justify claiming AI-generated work is hand-crafted.',
        },
      },
    ],
    correctExplanation: {
      ar: 'الشفافية في نسب المحتوى المولد واحترام حقوق المبدعين والأصالة المهنية مبادئ أساسية في الإعلام والتصميم المسؤول.',
      en: 'Transparent attribution of synthetic media, respecting creators’ rights, and professional honesty are foundational to ethical content creation.',
    },
  },
  {
    id: 'eq-5',
    topic: { ar: 'الاستخدام المسؤول في الحياة اليومية', en: 'Responsible AI in Daily Life' },
    scenario: {
      ar: 'شعر مستخدم بأعراض صحية مستمرة، فسأل روبوت محادثة بالذكاء الاصطناعي عن تشخيص دقيق وجرعة دواء مناسبة لحالته.',
      en: 'A user experiencing persistent symptoms asks a general AI chatbot for a definitive medical diagnosis and exact medication dosage.',
    },
    question: {
      ar: 'ما الموقف الواعي تجاه استخدام الذكاء الاصطناعي في القرارات الطبية أو القانونية المصيرية؟',
      en: 'What is the responsible stance on relying on AI for critical medical or legal decisions?',
    },
    options: [
      {
        key: 'A',
        text: {
          ar: 'الاعتماد على تشخيص الروبوت وشراء الدواء مباشرة لتوفير الوقت.',
          en: 'Follow the chatbot’s diagnosis and buy medication directly to save time.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر صحي جسيم: أدوات المحادثة العامة ليست أجهزة طبية معتمدة وقد تعطي إرشادات خاطئة أو خطرة.',
          en: 'Severe health risk: general chatbots are not licensed medical tools and may output dangerous advice.',
        },
      },
      {
        key: 'B',
        text: {
          ar: 'استخدام الأداة لفهم المصطلحات الطبية العامة فقط دون مشاركة بيانات شخصية، ثم مراجعة الطبيب المختص للتشخيص والعلاج.',
          en: 'Use the tool only to understand general medical terms without sharing personal records, then consult a licensed physician for diagnosis and treatment.',
        },
        isCorrect: true,
      },
      {
        key: 'C',
        text: {
          ar: 'رفع صورة التحاليل الطبية كاملة باسمك ورقمك الوطني لزيادة دقة الروبوت.',
          en: 'Upload full lab reports with your name and national ID so the bot can be more accurate.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر مزدوج: انتهاك شديد لخصوصية السجلات الصحية دون ضمان دقة التشخيص.',
          en: 'Double risk: severe exposure of sensitive health records with no guarantee of diagnostic safety.',
        },
      },
      {
        key: 'D',
        text: {
          ar: 'سؤال ثلاثة روبوتات مختلفة واعتماد الإجابة المتكررة كوصفة نهائية.',
          en: 'Ask three different chatbots and treat the consensus answer as a final prescription.',
        },
        isCorrect: false,
        wrongRisk: {
          ar: 'خطر: اتفاق عدة نماذج لغوية على نص عام لا يحل محل الفحص السريري البشري.',
          en: 'Risk: agreement among statistical text models never replaces clinical examination by a qualified doctor.',
        },
      },
    ],
    correctExplanation: {
      ar: 'الأدوات الذكية تساعد في الثقافة الصحية الأولية وتجهيز الأسئلة، لكن التشخيص والعلاج مسؤولية الطبيب المختص حصرًا.',
      en: 'AI can help build general health literacy and prepare questions, while diagnosis and treatment remain strictly the physician’s domain.',
    },
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'g-ai',
    termEn: 'AI (Artificial Intelligence)',
    termAr: 'الذكاء الاصطناعي',
    definition: {
      ar: 'مجال علمي وهندسي واسع يهدف إلى تصميم أنظمة حاسوبية تؤدي مهام تتطلب عادةً قدرات معرفية مثل التصنيف والتعرف على الأنماط واتخاذ القرار.',
      en: 'A broad scientific and engineering field focused on building computational systems capable of tasks such as classification, pattern recognition, and decision support.',
    },
    example: { ar: 'أنظمة التوصية، التعرف على الكلام، والمركبات ذاتية القيادة.', en: 'Recommendation engines, speech recognition, and autonomous navigation.' },
  },
  {
    id: 'g-ml',
    termEn: 'Machine Learning',
    termAr: 'تعلم الآلة',
    definition: {
      ar: 'فرع من الذكاء الاصطناعي تتعلم فيه الخوارزميات استخراج الأنماط من البيانات لتحسين أدائها دون برمجة صريحة لكل قاعدة.',
      en: 'A subfield of AI where algorithms learn statistical patterns from data to improve task performance without explicit step-by-step rules.',
    },
    example: { ar: 'تصفية البريد المزعج بناءً على رسائل سابقة.', en: 'Filtering spam email based on historical labeled examples.' },
  },
  {
    id: 'g-dl',
    termEn: 'Deep Learning',
    termAr: 'التعلم العميق',
    definition: {
      ar: 'فرع متخصص من تعلم الآلة يعتمد غالبًا على شبكات عصبية متعددة الطبقات لاستخلاص تمثيلات معقدة من الصور والنصوص والصوت.',
      en: 'A specialized branch of machine learning typically using multi-layered neural networks to extract rich representations from images, text, and audio.',
    },
    example: { ar: 'التعرف الدقيق على الوجوه وترجمة اللغات.', en: 'Image recognition and neural machine translation.' },
  },
  {
    id: 'g-nn',
    termEn: 'Neural Networks',
    termAr: 'الشبكات العصبية الاصطناعية',
    definition: {
      ar: 'نماذج رياضية مستوحاة شكليًا من الترابط العصبي، تتكون من عقد حسابية (طبقات) مرتبطة بأوزان رقمية تتعدل أثناء التدريب.',
      en: 'Mathematical models loosely inspired by biological connectivity, composed of layered computational nodes connected by trainable numeric weights.',
    },
    example: { ar: 'شبكة تصنف الأرقام المكتوبة بخط اليد عبر 3 طبقات.', en: 'A multi-layer network classifying handwritten digits.' },
  },
  {
    id: 'g-arch',
    termEn: 'Architecture',
    termAr: 'البنية المعمارية للنموذج',
    definition: {
      ar: 'التصميم الهندسي والهيكل الرياضي الذي يحدد كيفية ترابط طبقات النموذج وتدفق البيانات داخله.',
      en: 'The structural blueprint specifying how layers, attention blocks, and mathematical operations connect inside a model.',
    },
    example: { ar: 'معمارية Transformer مقارنة بالشبكات الالتفافية CNN.', en: 'Transformer architecture compared to Convolutional Neural Networks (CNN).' },
  },
  {
    id: 'g-transformer',
    termEn: 'Transformer',
    termAr: 'معمارية المحوّل (Transformer)',
    definition: {
      ar: 'معمارية حديثة ظهرت عام 2017 تعتمد على آلية الانتباه الذاتي لمعالجة التسلسلات النصية بالتوازي وفهم العلاقات البعيدة في السياق.',
      en: 'A 2017 deep-learning architecture built on self-attention that processes sequences in parallel and captures long-range contextual links.',
    },
    example: { ar: 'الأساس الهندسي لمعظم النماذج اللغوية الحديثة.', en: 'The structural backbone behind most modern Large Language Models.' },
  },
  {
    id: 'g-llms',
    termEn: 'LLMs (Large Language Models)',
    termAr: 'النماذج اللغوية الكبيرة',
    definition: {
      ar: 'نماذج عميقة مدرّبة على كميات هائلة من النصوص لتقدير احتمالات الكلمات والرموز وتوليد لغة مترابطة وتلخيص النصوص.',
      en: 'Deep neural models trained on massive text corpora to model token probabilities, generate coherent prose, and summarize text.',
    },
    example: { ar: 'نماذج عائلة GPT وGemini وLlama.', en: 'Model families such as GPT, Gemini, and Llama.' },
  },
  {
    id: 'g-gpt',
    termEn: 'GPT',
    termAr: 'المحول التوليدي المدرب مسبقًا',
    definition: {
      ar: 'اختصار Generative Pre-trained Transformer، وهي عائلة من النماذج اللغوية وليست اسم التطبيق نفسه (فـChatGPT هو تطبيق محادثة يستخدم هذه النماذج).',
      en: 'Generative Pre-trained Transformer—a family of language models, distinct from ChatGPT which is the conversational product built around those models.',
    },
    example: { ar: 'GPT-4 نموذج لغوي، بينما ChatGPT واجهة محادثة للمستخدم.', en: 'GPT is the underlying model family; ChatGPT is the user-facing chat application.' },
  },
  {
    id: 'g-tokens',
    termEn: 'Tokens',
    termAr: 'الرموز اللغوية (Tokens)',
    definition: {
      ar: 'الوحدات النصية الصغرى التي يتعامل معها النموذج؛ قد تكون كلمة كاملة أو جزءًا من كلمة أو علامة ترقيم.',
      en: 'The discrete text units processed by a language model—ranging from whole words to sub-word fragments or punctuation marks.',
    },
    example: { ar: 'كلمة «والذكاء» قد تنقسم إلى «و» + «الذكاء».', en: 'The word "unbelievable" may split into "un" + "believ" + "able".' },
  },
  {
    id: 'g-vocab',
    termEn: 'Vocabulary',
    termAr: 'قاموس مفردات النموذج',
    definition: {
      ar: 'القائمة الثابتة لجميع الرموز الممكنة التي يعرفها النموذج، ولكل رمز فيها رقم تعريفي فريد.',
      en: 'The fixed catalog of all possible tokens recognized by a model, each mapped to a unique integer ID.',
    },
    example: { ar: 'قاموس يضم 50,000 إلى 200,000 رمز ومقطع لغوي.', en: 'A tokenizer dictionary containing 50,000 to 200,000 sub-word tokens.' },
  },
  {
    id: 'g-tokenids',
    termEn: 'Token IDs',
    termAr: 'المعرفات الرقمية للرموز',
    definition: {
      ar: 'الأرقام الصحيحة المقابلة لكل Token داخل قاموس النموذج لأن الحاسوب يعالج الأرقام لا الحروف مباشرة.',
      en: 'The integer indices assigned to each token in the vocabulary so neural layers can process text numerically.',
    },
    example: { ar: 'تحويل «البنك» إلى الرقم 4821 في جدول المفردات.', en: 'Mapping the token "bank" to integer ID 4821.' },
  },
  {
    id: 'g-embeddings',
    termEn: 'Embeddings',
    termAr: 'التضمينات المتجهية',
    definition: {
      ar: 'تحويل الأرقام التعريفية إلى متجهات رقمية متعددة الأبعاد تعكس التشابه الدلالي والسياقي، مع إضافة ترميز الموضع داخل الجملة.',
      en: 'Mapping token IDs into dense multi-dimensional vectors encoding semantic similarity, combined with positional encodings.',
    },
    example: { ar: 'تقارب متجه «كتاب» مع «مكتبة» أكثر من «سيارة».', en: '"Book" and "library" sit closer in vector space than "book" and "car".' },
  },
  {
    id: 'g-attention',
    termEn: 'Attention',
    termAr: 'آلية الانتباه',
    definition: {
      ar: 'حساب رياضي يحدد مدى ارتباط كل رمز ببقية الرموز في الجملة لفهم المعنى السياقي الدقيق.',
      en: 'A weighting mechanism computing how strongly each token relates to every other token in the sequence to resolve context.',
    },
    example: { ar: 'ربط كلمة «البنك» بكلمة «إيداع» لترجيح المعنى المصرفي.', en: 'Linking "bank" strongly to "deposit" rather than "river".' },
  },
  {
    id: 'g-ffn',
    termEn: 'Feed Forward Network',
    termAr: 'شبكة التغذية الأمامية',
    definition: {
      ar: 'طبقات عصبية داخل كل كتلة Transformer تعالج التمثيل الناتج عن الانتباه لكل رمز على حدة لاستخلاص خصائص أعمق.',
      en: 'Position-wise neural layers inside each Transformer block that refine attention outputs into higher-level representations.',
    },
    example: { ar: 'المرحلة التي تلي Attention في كل طبقة من النموذج.', en: 'The dense transformation stage following self-attention in every block.' },
  },
  {
    id: 'g-params',
    termEn: 'Parameters',
    termAr: 'المعاملات (الأوزان)',
    definition: {
      ar: 'مليارات القيم الرقمية القابلة للتعديل داخل النموذج التي تتشكل أثناء التدريب وتختزن الأنماط الإحصائية للغة.',
      en: 'Billions of learned numerical weights adjusted during training that encode statistical language patterns.',
    },
    example: { ar: 'وصف نموذج بأنه يحتوي على 7 مليارات معامل (7B).', en: 'A model described as having 7 billion parameters (7B).' },
  },
  {
    id: 'g-training',
    termEn: 'Training',
    termAr: 'التدريب',
    definition: {
      ar: 'عملية حسابية متكررة يُعرض فيها النموذج على بيانات نصية ضخمة لتقليل خطأ التوقع عبر تعديل المعاملات.',
      en: 'The iterative optimization process in which a model adjusts its weights across vast datasets to minimize prediction error.',
    },
    example: { ar: 'التدريب المسبق على النصوص يليه ضبط التوجيه الآمن.', en: 'Pre-training on large text corpora followed by safety alignment.' },
  },
  {
    id: 'g-ntp',
    termEn: 'Next Token Prediction',
    termAr: 'التنبؤ بالرمز التالي',
    definition: {
      ar: 'الآلية الجوهرية في النماذج اللغوية التوليدية حيث يحسب النموذج التوزيع الاحتمالي لأكثر رمز مرجح بعد السياق المعطى.',
      en: 'The core autoregressive objective where a model computes a probability distribution over the next likely token given prior context.',
    },
    example: { ar: 'بعد «ذهبت إلى المخبز واشتريت...» ترتفع احتمالية «خبزًا».', en: 'After "I went to the bakery and bought...", "bread" receives high probability.' },
  },
  {
    id: 'g-genai',
    termEn: 'Generative AI',
    termAr: 'الذكاء الاصطناعي التوليدي',
    definition: {
      ar: 'فئة من الأنظمة الذكية القادرة على إنتاج محتوى جديد مثل النصوص والصور والصوت والفيديو استنادًا إلى الأنماط التي تدربت عليها.',
      en: 'AI systems capable of synthesizing new text, images, audio, or video grounded in learned statistical distributions.',
    },
    example: { ar: 'تلخيص مقال، إنشاء رسم توضيحي، أو صياغة مسودة رسالة.', en: 'Summarizing an article, generating an illustration, or drafting an email.' },
  },
];

export const LEARNING_JOURNEY_LESSONS: JourneyLesson[] = [
  {
    id: 'j-1',
    index: 0,
    title: { ar: 'مقدمة عامة عن الذكاء الاصطناعي والخريطة الذهنية', en: 'General Introduction & Conceptual Mind Map' },
    subtitle: { ar: 'فهم الصورة الكبرى وعلاقات الاحتواء بين المفاهيم الأساسية', en: 'Understanding the big picture and containment hierarchy' },
    diagramType: 'mindmap',
    sections: [
      {
        heading: { ar: 'لماذا نحتاج إلى فهم كيف يعمل الذكاء الاصطناعي قبل استخدامه؟', en: 'Why understand how AI works before using it?' },
        body: {
          ar: 'معرفة الآلية العلمية المبسطة وراء أدوات الذكاء الاصطناعي تحرر المستخدم من الانبهار الأعمى؛ فعندما تدرك أن النموذج اللغوي يعمل بالاحتمالات الإحصائية لا بالفهم البشري الواعي، تفهم تلقائيًا لماذا قد يخطئ أو يختلق معلومة، ولماذا تبقى المراجعة البشرية ضرورة لا غنى عنها.',
          en: 'Understanding the mechanism behind AI frees users from blind awe. Once you realize a language model predicts statistically rather than thinking consciously like a human, you immediately see why errors and hallucinations occur—and why human verification is non-negotiable.',
        },
      },
      {
        heading: { ar: 'علاقات الاحتواء والتخصص في الخريطة الذهنية', en: 'Containment vs. Execution Order in the Mind Map' },
        body: {
          ar: 'يمثل الذكاء الاصطناعي (AI) المظلة الأوسع، ويحتوي بداخله على تعلم الآلة (Machine Learning)، الذي يحتوي بدوره على التعلم العميق (Deep Learning)، والذي يعتمد غالبًا على الشبكات العصبية (Neural Networks). وتُعد معمارية Transformer تصميمًا هندسيًا يُبنى به العديد من النماذج اللغوية الكبيرة (LLMs)، بينما تُعد تطبيقات مثل ChatGPT واجهات محادثة تستخدم تلك النماذج. وهذه العلاقات تمثل احتواءً وتخصصًا علميًا وليست بالضرورة خطوات زمنية متسلسلة للتنفيذ.',
          en: 'AI is the broadest umbrella containing Machine Learning, which contains Deep Learning, typically implemented with Neural Networks. Transformer is an architecture powering many Large Language Models (LLMs), while ChatGPT is a user-facing product built atop language models. These represent conceptual containment and specialization—not a sequential execution pipeline.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'الفارق بين المظلة العلمية والمعمارية والنموذج والتطبيق هو مفتاح التمييز الدقيق عند قراءة أخبار التقنية.',
      en: 'Distinguishing field, architecture, model, and application unlocks crystal-clear technical literacy.',
    },
  },
  {
    id: 'j-2',
    index: 1,
    title: { ar: 'الذكاء الاصطناعي (Artificial Intelligence)', en: 'Artificial Intelligence (AI)' },
    subtitle: { ar: 'من الأنظمة القائمة على القواعد الصريحة إلى الأنظمة الحديثة', en: 'From explicit rule-based systems to modern adaptive tools' },
    diagramType: 'ai-scope',
    sections: [
      {
        heading: { ar: 'تعريف المجال وتنوعه', en: 'Defining the Field and Its Breadth' },
        body: {
          ar: 'الذكاء الاصطناعي مجال حاسوبي عريض يشمل كل تقنية تُمكّن الآلة من أداء مهام مثل البحث، التخطيط، الاستدلال المنطقي، الرؤية الحاسوبية، وفهم اللغة. وهو لا يقتصر على روبوتات المحادثة الحديثة، بل يضم أنظمة قديمة تعتمد على قواعد «إذا حدث كذا فافعل كذا» إلى جانب الأنظمة الإحصائية الحديثة.',
          en: 'Artificial Intelligence is a vast computing discipline encompassing search, planning, logical reasoning, computer vision, and language processing. It extends far beyond modern chatbots to include classical rule-based expert systems alongside statistical learning.',
        },
      },
      {
        heading: { ar: 'الذكاء الضيق مقابل التوقعات المبالغ فيها', en: 'Narrow AI vs. Exaggerated Claims' },
        body: {
          ar: 'جميع الأنظمة المنتشرة اليوم في التعليم والصناعة تندرج تحت «الذكاء الاصطناعي الضيق» المصمم لمهام محددة. ومن المهم عدم وصف هذه الأنظمة بأنها «تشعر» أو «تفهم» مثل الإنسان؛ فتشبيهات الفهم تُستخدم للتبسيط فقط وليست وصفًا حرفيًا لطبيعة المعالجة الحاسوبية.',
          en: 'Every widely deployed system today is Narrow AI engineered for bounded tasks. Crucially, models should never be described as literally "thinking" or "feeling" like humans; metaphors are strictly didactic simplifications.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'الذكاء الاصطناعي مظلة علمية شاملة؛ والتطبيقات الحالية أدوات متخصصة حسابيًا وليست عقولًا بشرية واعية.',
      en: 'AI is a broad engineering umbrella; current systems are specialized computational tools, not conscious minds.',
    },
  },
  {
    id: 'j-3',
    index: 2,
    title: { ar: 'تعلم الآلة (Machine Learning)', en: 'Machine Learning (ML)' },
    subtitle: { ar: 'كيف تتعلم الخوارزميات الأنماط من البيانات بدل البرمجة الصلبة؟', en: 'How algorithms extract patterns from data instead of hard-coded rules' },
    diagramType: 'ml-pipeline',
    sections: [
      {
        heading: { ar: 'من القواعد اليدوية إلى التعلم من الأمثلة', en: 'From Manual Rules to Learning from Examples' },
        body: {
          ar: 'في البرمجة التقليدية يكتب المبرمج القواعد بنفسه. أما في تعلم الآلة، وهو فرع أساسي من الذكاء الاصطناعي، فيزود المهندس النظام ببيانات وأمثلة تدريبية كثيرة، فتقوم الخوارزمية بضبط معادلاتها لاكتشاف الأنماط والتنبؤ بالنتائج للبيانات الجديدة.',
          en: 'In classical programming, engineers hard-code every rule. In Machine Learning—a core branch of AI—algorithms inspect large training datasets and adjust mathematical parameters to generalize patterns onto unseen inputs.',
        },
      },
      {
        heading: { ar: 'أهمية جودة البيانات وتوازنها', en: 'Why Data Quality and Balance Matter' },
        body: {
          ar: 'لأن النموذج يستخلص أنماطه مباشرة من بيانات التدريب، فإن أي تحيز أو نقص أو خطأ في تلك البيانات ينتقل مباشرة إلى توقعات النموذج. لذلك تُعد مراجعة البيانات ومكافحة التحيز مسؤولية أساسية في مشاريع تعلم الآلة.',
          en: 'Because models learn directly from training data, any skew, gap, or prejudice in that dataset propagates into predictions—making data curation and bias auditing critical.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'جودة مخرجات تعلم الآلة مرآة مباشرة لجودة وتنوع بيانات التدريب التي بُني عليها النموذج.',
      en: 'Machine learning outputs directly mirror the quality and balance of their training data.',
    },
  },
  {
    id: 'j-4',
    index: 3,
    title: { ar: 'التعلم العميق والشبكات العصبية (Deep Learning & Neural Networks)', en: 'Deep Learning & Neural Networks' },
    subtitle: { ar: 'طبقات متتالية من العقد الرياضية لاستخلاص الخصائص المعقدة', en: 'Stacked mathematical layers extracting hierarchical representations' },
    diagramType: 'neural-net',
    sections: [
      {
        heading: { ar: 'بنية الشبكة العصبية الاصطناعية ببساطة', en: 'Anatomy of an Artificial Neural Network' },
        body: {
          ar: 'التعلم العميق فرع من تعلم الآلة يعتمد غالبًا على الشبكات العصبية متعددة الطبقات: طبقة إدخال تستقبل الأرقام، وطبقات مخفية متعاقبة تضرب القيم في أوزان رقمية (Weights) وتطبق دوال تنشيط لاخطية، ثم طبقة إخراج تقدم النتيجة النهائية أو الاحتمال.',
          en: 'Deep Learning is a subfield of ML built on multi-layer Neural Networks: an Input Layer receiving numbers, stacked Hidden Layers multiplying values by learned numeric weights with non-linear activations, and an Output Layer yielding probabilities.',
        },
      },
      {
        heading: { ar: 'تشبيه مبسط لا يطابق الدماغ البشري حرفيًا', en: 'A Mathematical Analogy, Not a Biological Brain' },
        body: {
          ar: 'رغم استلهام التسمية من الخلايا العصبية الحيوية، تعمل الشبكات العصبية الاصطناعية بعمليات ضرب مصفوفات وحساب تفاضل رقمي لتقليل نسبة الخطأ أثناء التدريب، ولا تمتلك وعيًا أو إدراكًا ذاتيًا.',
          en: 'Although named after biological neurons, artificial networks operate strictly via matrix multiplication and gradient optimization to reduce numeric error—without consciousness or self-awareness.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'العمق في «التعلم العميق» يعني تعدد الطبقات الحسابية التي تلتقط أنماطًا أدق في البيانات.',
      en: '"Deep" refers to multiple stacked mathematical layers capable of learning hierarchical features.',
    },
  },
  {
    id: 'j-5',
    index: 4,
    title: { ar: 'البنية المعمارية ومعمارية Transformer', en: 'Model Architecture & The Transformer' },
    subtitle: { ar: 'آلية الانتباه والفرق الدقيق بين المعمارية والنموذج والتطبيق', en: 'Self-Attention and distinguishing Architecture, Model, and Application' },
    diagramType: 'transformer',
    sections: [
      {
        heading: { ar: 'معمارية Transformer وآلية الانتباه (Attention)', en: 'Transformer Architecture & Attention' },
        body: {
          ar: 'قدّمت معمارية Transformer نقلة نوعية لأنها تعالج كلمات الجملة معًا عبر «آلية الانتباه» التي تحسب قوة العلاقة بين كل كلمة وباقي الكلمات، مما يسمح بتمييز المعنى السياقي في جمل مثل «ذهبت الفتاة إلى البنك لإيداع الأموال» حيث يرتبط «البنك» بـ«إيداع» و«الأموال».',
          en: 'The Transformer architecture revolutionized sequence modeling by processing tokens in parallel through Self-Attention, computing pairwise contextual weights—for instance linking "bank" directly to "deposit" and "money" rather than a river.',
        },
      },
      {
        heading: { ar: 'الفرق بين المعمارية والنموذج والتطبيق (وGPT مقابل ChatGPT)', en: 'Architecture vs. Model vs. Application (GPT vs. ChatGPT)' },
        body: {
          ar: 'المعمارية (مثل Transformer) هي التصميم الهندسي العام؛ والنموذج (مثل عائلة GPT) هو النسخة المدربة من تلك المعمارية بأوزان محددة؛ أما التطبيق (مثل ChatGPT) فهو المنتج التفاعلي الذي يوفر واجهة محادثة للمستخدم مستعينًا بتلك النماذج اللغوية.',
          en: 'The Architecture (e.g., Transformer) is the structural blueprint; the Model (e.g., the GPT family) is a trained instance with learned weights; the Application (e.g., ChatGPT) is the conversational interface serving users on top of those models.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'GPT عائلة نماذج لغوية، أما ChatGPT فهو تطبيق محادثة يستخدم نماذج لغوية؛ ولا يفكر أي منهما مثل الإنسان.',
      en: 'GPT is a family of models while ChatGPT is a chat product; neither thinks or understands like a human.',
    },
  },
  {
    id: 'j-6',
    index: 5,
    title: { ar: 'النماذج اللغوية الكبيرة (Large Language Models)', en: 'Large Language Models (LLMs)' },
    subtitle: { ar: 'كيف يتشكل التنبؤ السياقي ولماذا تظهر الهلوسة؟', en: 'How contextual probability works and why hallucinations arise' },
    diagramType: 'llm-scale',
    sections: [
      {
        heading: { ar: 'القدرة الاحتمالية على إكمال السياق', en: 'Probabilistic Context Completion' },
        body: {
          ar: 'تُدرَّب النماذج اللغوية الكبيرة بمليارات المعاملات على تريليونات الكلمات لتتعلم توزيع الاحتمالات اللغوية. ففي جملة «ذهبت إلى المخبز واشتريت...» ترفع البنية الاحتمالية حظوظ كلمات مثل «خبزًا» أو «كعكًا» أو «حلوى» بناءً على السياق التدريبي لا على تجربة حسية واقعية.',
          en: 'Trained with billions of parameters across vast text corpora, LLMs learn statistical distributions. Given "I went to the bakery and bought...", probability rises for "bread", "cake", or "pastry" based on statistical co-occurrence rather than lived experience.',
        },
      },
      {
        heading: { ar: 'لماذا تنتج الهلوسة المعلوماتية؟', en: 'Why Do Hallucinations Happen?' },
        body: {
          ar: 'لأن الهدف الحسابي الأساسي للنموذج هو توليد التكملة الأكثر ترجيحًا لغويًا واتساقًا أسلوبيًا، فإنه قد ينتج جملًا سلسة ومقنعة تحوي أسماء مراجع أو تواريخ غير حقيقية. لذلك يظل التحقق البشري من المصادر قاعدة ذهبية.',
          en: 'Because the model optimizes for fluent, contextually probable continuation rather than ground-truth verification, it can generate convincing yet fabricated dates or references—making human fact-checking essential.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'النموذج اللغوي الكبير خبير إحصائي في الاحتمالات اللغوية وليس قاعدة بيانات حقائق معصومة.',
      en: 'An LLM is a statistical predictor of likely language patterns, not an infallible database of facts.',
    },
  },
  {
    id: 'j-7',
    index: 6,
    title: { ar: 'رحلة النص داخل النموذج (تجربة تفاعلية)', en: 'Text Journey Inside the Model (Interactive Lab)' },
    subtitle: { ar: 'من تقسيم الرموز إلى التنبؤ بالرمز التالي خطوة بخطوة', en: 'From Tokenization to Next Token Prediction step by step' },
    diagramType: 'token-lab',
    sections: [
      {
        heading: { ar: 'المراحل الخمس لمعالجة الجملة', en: 'The Five Stages of Sequence Processing' },
        body: {
          ar: 'تمر كل جملة بخمس مراحل رئيسية: (1) Tokenization تقسيم النص إلى رموز، (2) Token IDs تحويل كل رمز إلى رقم في المفردات، (3) Embeddings تحويل الأرقام إلى متجهات دلالية مع معلومات الموضع، (4) Transformer Layers التي تضم Attention وFeed Forward Network وResidual Connections وNormalization، وأخيرًا (5) Next Token Prediction لتوقع الرمز التالي.',
          en: 'Every prompt moves through 5 stages: (1) Tokenization into sub-word pieces, (2) Token IDs via the vocabulary table, (3) Embeddings with positional vectors, (4) Transformer Layers (Attention, Feed Forward Network, Residual Connections, Normalization), and (5) Next Token Prediction.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'جرّب بنفسك في المختبر التفاعلي أدناه كيف تتحول الجملة العربية أو الإنجليزية إلى رموز واحتمالات توضيحية.',
      en: 'Test sentences below in the interactive lab to see illustrative tokenization, attention links, and next-token odds.',
    },
  },
  {
    id: 'j-8',
    index: 7,
    title: { ar: 'قاموس المصطلحات العلمية (18 مصطلحًا)', en: 'Scientific Glossary (18 Core Terms)' },
    subtitle: { ar: 'بطاقات تفاعلية للمفاهيم الأساسية بالعربية والإنجليزية مع أمثلة', en: 'Interactive bilingual concept cards with quick examples' },
    diagramType: 'glossary',
    sections: [
      {
        heading: { ar: 'دليل مرجعي سريع للطلاب والباحثين', en: 'Quick Reference Guide for Students & Researchers' },
        body: {
          ar: 'اضغط على أي مصطلح من البطاقات الثماني عشرة لاستعراض ترجمته العربية الدقيقة، وتعريفه العلمي المبسط، ومثالًا سريعًا يوضح معناه في التطبيق.',
          en: 'Click any of the 18 term cards below to inspect its accurate Arabic translation, concise definition, and practical example.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'إتقان المصطلحات الثماني عشرة يمنحك لغة علمية دقيقة لفهم الأبحاث والأدوات.',
      en: 'Mastering these 18 terms equips you with precise scientific vocabulary for reading papers and evaluating AI tools.',
    },
  },
  {
    id: 'j-9',
    index: 8,
    title: { ar: 'الاختبار التعليمي النهائي للرحلة', en: 'Learning Journey Final Knowledge Check' },
    subtitle: { ar: 'خمسة أسئلة اختيار من متعدد مع تغذية راجعة فورية وتقييم نهائي', en: 'Five multiple-choice questions with instant explanations and final evaluation' },
    diagramType: 'journey-quiz',
    sections: [
      {
        heading: { ar: 'اختبر استيعابك لمسار الذكاء الاصطناعي والنماذج اللغوية', en: 'Test Your Understanding of AI & LLM Foundations' },
        body: {
          ar: 'أجب عن الأسئلة الخمسة التالية لقياس فهمك للعلاقات المفاهيمية، ومعمارية المحولات، ورحلة النص، والفرق بين النموذج والتطبيق.',
          en: 'Answer the five questions below to verify your grasp of the concept hierarchy, Transformer attention, token pipeline, and model vs. app.',
        },
      },
    ],
    keyTakeaway: {
      ar: 'كل إجابة تعرض شرحًا علميًا مباشرًا لترسيخ الفهم الصحيح.',
      en: 'Each answer provides immediate scientific explanation to reinforce accurate mental models.',
    },
  },
];

export const JOURNEY_QUIZ_QUESTIONS = [
  {
    id: 'jq-1',
    question: {
      ar: 'أي العبارات التالية تصف العلاقة العلمية الصحيحة بين المفاهيم؟',
      en: 'Which statement accurately describes the conceptual relationship among AI fields?',
    },
    options: [
      { key: 'A', text: { ar: 'تعلم الآلة يحتوي على الذكاء الاصطناعي، والتعلم العميق يحتوي على تعلم الآلة.', en: 'Machine Learning contains AI, and Deep Learning contains Machine Learning.' } },
      { key: 'B', text: { ar: 'الذكاء الاصطناعي يحتوي على تعلم الآلة، وتعلم الآلة يحتوي على التعلم العميق الذي يعتمد غالبًا على الشبكات العصبية.', en: 'AI contains Machine Learning, which contains Deep Learning, typically relying on Neural Networks.' } },
      { key: 'C', text: { ar: 'معمارية Transformer هي نفسها تطبيق ChatGPT ولا فرق بينهما.', en: 'Transformer architecture is identical to the ChatGPT application.' } },
      { key: 'D', text: { ar: 'النماذج اللغوية الكبيرة تسبق وجود مجال الذكاء الاصطناعي تاريخيًا.', en: 'Large Language Models historically preceded the field of AI.' } },
    ],
    correctKey: 'B',
    explanation: {
      ar: 'العلاقة هي علاقة احتواء وتخصص: AI ⊃ Machine Learning ⊃ Deep Learning (وغالبًا Neural Networks).',
      en: 'The hierarchy is containment and specialization: AI ⊃ Machine Learning ⊃ Deep Learning (typically Neural Networks).',
    },
  },
  {
    id: 'jq-2',
    question: {
      ar: 'ما الفرق الصحيح بين GPT وChatGPT؟',
      en: 'What is the accurate distinction between GPT and ChatGPT?',
    },
    options: [
      { key: 'A', text: { ar: 'GPT عائلة من النماذج اللغوية، أما ChatGPT فهو منتج وتطبيق محادثة يستخدم نماذج لغوية.', en: 'GPT is a family of language models, whereas ChatGPT is a chat application built on language models.' } },
      { key: 'B', text: { ar: 'ChatGPT هو معمارية رياضية بينما GPT هو موقع ويب فقط.', en: 'ChatGPT is a mathematical architecture while GPT is only a website.' } },
      { key: 'C', text: { ar: 'كلاهما يشير إلى نظام تشغيل خاص بالهواتف الذكية.', en: 'Both refer to a smartphone operating system.' } },
      { key: 'D', text: { ar: 'GPT يفكر بوعي بشري بينما ChatGPT لا يستخدم أي شبكة عصبية.', en: 'GPT thinks consciously like a human while ChatGPT uses no neural networks.' } },
    ],
    correctKey: 'A',
    explanation: {
      ar: 'يجب التمييز بين المعمارية (Transformer)، والنموذج (عائلة GPT)، والتطبيق التفاعلي (ChatGPT).',
      en: 'Always distinguish Architecture (Transformer), Model (GPT family), and Application (ChatGPT).',
    },
  },
  {
    id: 'jq-3',
    question: {
      ar: 'في جملة «ذهبت الفتاة إلى البنك لإيداع الأموال»، ما المكون الذي يساعد النموذج على ربط «البنك» بمعناه المالي لا بضفة النهر؟',
      en: 'In "The girl went to the bank to deposit money", which mechanism links "bank" to finance rather than a river?',
    },
    options: [
      { key: 'A', text: { ar: 'إزالة علامات الترقيم من النص فقط.', en: 'Removing punctuation marks only.' } },
      { key: 'B', text: { ar: 'آلية الانتباه (Attention) داخل طبقات Transformer التي تزن علاقة الكلمة بالسياق المحيط.', en: 'The Attention mechanism in Transformer layers weighting contextual relationships with surrounding tokens.' } },
      { key: 'C', text: { ar: 'تخمين عشوائي بدون أوزان رياضية.', en: 'Random guessing without mathematical weights.' } },
      { key: 'D', text: { ar: 'زيادة حجم الخط في واجهة المستخدم.', en: 'Increasing font size in the user interface.' } },
    ],
    correctKey: 'B',
    explanation: {
      ar: 'آلية الانتباه تحسب الارتباط السياقي بين الرموز، فتربط «البنك» بقوة مع «إيداع» و«الأموال».',
      en: 'Self-Attention computes contextual affinity across tokens, strongly linking "bank" with "deposit" and "money".',
    },
  },
  {
    id: 'jq-4',
    question: {
      ar: 'ما الترتيب الصحيح لرحلة النص داخل النموذج اللغوي؟',
      en: 'What is the correct order of the text pipeline inside a language model?',
    },
    options: [
      { key: 'A', text: { ar: 'Next Token Prediction → Embeddings → Tokenization → Token IDs', en: 'Next Token Prediction → Embeddings → Tokenization → Token IDs' } },
      { key: 'B', text: { ar: 'Tokenization → Token IDs → Embeddings → Transformer Layers → Next Token Prediction', en: 'Tokenization → Token IDs → Embeddings → Transformer Layers → Next Token Prediction' } },
      { key: 'C', text: { ar: 'Token IDs → Transformer Layers → Tokenization → Vocabulary', en: 'Token IDs → Transformer Layers → Tokenization → Vocabulary' } },
      { key: 'D', text: { ar: 'Embeddings → Next Token Prediction → Tokenization', en: 'Embeddings → Next Token Prediction → Tokenization' } },
    ],
    correctKey: 'B',
    explanation: {
      ar: 'يُقسَّم النص إلى Tokens، ثم يتحول إلى Token IDs، ثم Embeddings مع معلومات الموضع، ويمر عبر طبقات Transformer ليتم توقع الرمز التالي.',
      en: 'Text is split into Tokens, mapped to Token IDs, converted into positional Embeddings, processed through Transformer Layers, and finally predicts the Next Token.',
    },
  },
  {
    id: 'jq-5',
    question: {
      ar: 'عند وصف قدرات النماذج اللغوية الكبيرة أكاديميًا، ما الصياغة العلمية الأدق؟',
      en: 'When describing LLMs academically, which phrasing is scientifically accurate?',
    },
    options: [
      { key: 'A', text: { ar: 'النموذج يفكر ويشعر ويتحقق من الصدق مثل الإنسان تمامًا.', en: 'The model thinks, feels, and verifies truth identically to a human.' } },
      { key: 'B', text: { ar: 'النموذج يتوقع الرمز التالي بناءً على أنماط واحتمالات إحصائية مكتسبة من التدريب، ولا يفكر بوعي بشري.', en: 'The model predicts next tokens using learned statistical probabilities from training, without human-like conscious understanding.' } },
      { key: 'C', text: { ar: 'النموذج لا يخطئ أبدًا إذا كانت الجملة مصاغة بلغة فصيحة.', en: 'The model never errs as long as its prose is eloquent.' } },
      { key: 'D', text: { ar: 'النموذج يحفظ كل وثيقة في الإنترنت حرفيًا دون حسابات.', en: 'The model memorizes every webpage verbatim with no math.' } },
    ],
    correctKey: 'B',
    explanation: {
      ar: 'النماذج اللغوية تعمل بالتنبؤ الاحتمالي للرموز، ولا تمتلك وعيًا أو إدراكًا بشريًا؛ ولذلك يجب دائمًا التحقق من مخرجاتها.',
      en: 'Language models perform probabilistic next-token prediction without conscious understanding, making human verification mandatory.',
    },
  },
];
