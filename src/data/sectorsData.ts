import type { SectorData } from '../types';

export const SECTORS_DATA: SectorData[] = [
  // 1. التعليم (Education)
  {
    id: 'education',
    name: { ar: 'التعليم', en: 'Education' },
    shortDesc: {
      ar: 'توظيف الذكاء الاصطناعي لدعم الفهم وتخصيص التعلم مع صون النزاهة الأكاديمية وبناء التفكير النقدي.',
      en: 'Leveraging AI to support comprehension and personalized learning while protecting academic integrity and critical thinking.',
    },
    image: '/src/assets/images/sector_education_1796352292262.jpg',
    accentColor: '#0288D1',
    introParagraphs: [
      {
        ar: 'يشهد قطاع التعليم تحولًا عميقًا مع انتشار أدوات الذكاء الاصطناعي التوليدي التي أصبحت في متناول الطلاب والمعلمين على حد سواء. فهذه الأدوات قادرة على تبسيط المفاهيم المجردة، وتوليد أمثلة تدريبية متدرجة، ومساعدة المتعلمين على تنظيم أفكارهم قبل البدء في كتابة البحوث أو المشاريع الجامعية. وعند توظيفها كمساعد تعليمي منضبط، فإنها تعزز الفهم الذاتي وتخفف الفجوات المعرفية بين الطلاب ذوي الخلفيات المختلفة، وتفتح المجال أمام المعلم لتخصيص وقت أكبر للمناقشة والتوجيه الإبداعي داخل القاعة الدراسية.',
        en: 'Education is undergoing a profound shift as generative AI tools become widely accessible to both students and instructors. These tools can simplify abstract concepts, generate tiered practice exercises, and help learners organize ideas before drafting papers or capstone projects. When used as a disciplined learning aid, AI strengthens self-paced comprehension, bridges knowledge gaps, and frees classroom time for deeper discussion and mentorship.',
      },
      {
        ar: 'غير أن القيمة التربوية الحقيقية تتحقق فقط عندما يبقى الطالب محور العملية التعليمية لا مجرد متلقٍ سلبي لمخرجات آلية جاهزة. فالاعتماد المفرط على الذكاء الاصطناعي في حل الواجبات أو صياغة المقالات دون جهد عقلي شخصي يُضعف مهارات التحليل والنقد والكتابة، وقد يوقع الطالب في مخالفات النزاهة الأكاديمية أو يرسخ لديه معلومات مغلوطة. لذلك تفرض المسؤولية الأكاديمية فهم حدود الأداة، ومراجعة مخرجاتها، والالتزام بالإفصاح الشفاف وفق سياسات المؤسسة التعليمية.',
        en: 'Yet true educational value emerges only when the student remains the active agent of learning rather than a passive consumer of automated outputs. Over-reliance on AI to complete assignments erodes analytical, critical, and writing skills, risks academic integrity violations, and embeds misconceptions. Academic responsibility therefore requires understanding tool limits, verifying outputs, and following institutional disclosure rules.',
      },
    ],
    roles: [
      {
        id: 'edu-role-1',
        title: { ar: 'مساعد شرح وتبسيط المفاهيم الصعبة', en: 'Concept Tutor & Simplification Aid' },
        description: {
          ar: 'يعيد صياغة النظريات العلمية المعقدة بمستويات متدرجة تناسب خلفية الطالب، مع طرح تشبيهات وأسئلة تحقق ذاتي.',
          en: 'Reframes complex theories into progressive explanations tailored to the learner’s level with self-check questions.',
        },
      },
      {
        id: 'edu-role-2',
        title: { ar: 'توليد اختبارات تدريبية ومراجعة فورية', en: 'Practice Quiz & Formative Feedback Generator' },
        description: {
          ar: 'يساعد الطالب على اختبار نفسه عبر أسئلة تدريبية في موضوع المحاضرة ومناقشة أخطائه قبل الامتحانات الرسمية.',
          en: 'Generates formative practice questions on lecture topics and highlights conceptual gaps before formal exams.',
        },
      },
      {
        id: 'edu-role-3',
        title: { ar: 'دعم ذوي الاحتياجات التعليمية الخاصة واللغات', en: 'Accessibility & Multilingual Learning Support' },
        description: {
          ar: 'يوفر تحويل النص إلى صوت، وتلخيص القراءات الطويلة، ودعم المتعلمين بلغات متعددة لتقليل الحواجز التعليمية.',
          en: 'Supports text-to-speech, structured reading aids, and multilingual scaffolding to reduce learning barriers.',
        },
      },
      {
        id: 'edu-role-4',
        title: { ar: 'العصف الذهني وتخطيط هيكل التكليفات', en: 'Brainstorming & Assignment Structuring' },
        description: {
          ar: 'يساعد في اقتراح زوايا بحثية أولية وترتيب محاور العرض التقديمي دون أن يكتب المحتوى النهائي نيابة عن الطالب.',
          en: 'Suggests initial inquiry angles and presentation outlines without authoring the final work for the student.',
        },
      },
      {
        id: 'edu-role-5',
        title: { ar: 'مساعدة المعلم في إعداد الأنشطة وتنويع الأمثلة', en: 'Instructor Support for Varied Classroom Activities' },
        description: {
          ar: 'يمكّن عضو هيئة التدريس من صياغة حالات دراسية متنوعة ومعايير تقييم (Rubrics) بعد مراجعتها وتكييفها تربويًا.',
          en: 'Assists instructors in drafting diverse case scenarios and grading rubrics subject to pedagogical review.',
        },
      },
    ],
    risks: [
      {
        id: 'edu-risk-1',
        title: { ar: 'تآكل النزاهة الأكاديمية والانتحال الآلي', en: 'Erosion of Academic Integrity & Automated Plagiarism' },
        description: {
          ar: 'تتيح أدوات المحادثة إنتاج مقالات كاملة خلال ثوانٍ، مما يدفع بعض الطلبة إلى تسليم نصوص مولدة باعتبارها جهدًا شخصيًا. هذا السلوك يخالف لوائح الجامعات، ويحرم الطالب من اكتساب مهارات البحث والكتابة النقدية، ويعرضه لعقوبات تأديبية موثقة قد تصل إلى إلغاء المقرر أو الفصل المؤقت.',
          en: 'Conversational tools can generate full essays in seconds, tempting students to submit synthetic text as original work. This violates university honor codes, bypasses skill formation, and exposes learners to formal academic sanctions.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'في قضية Mata v. Avianca الشهيرة (2023)، اعتمد محامٍ على ChatGPT لصياغة مذكرة قانونية دون مراجعة، فاختلق النموذج سوابق قضائية وهمية، مما أدى إلى تغريمه 5,000 دولار ومعاقبته رسميًا أمام المحكمة الفيدرالية الأمريكية.',
          en: 'In the documented Mata v. Avianca case (2023), attorneys submitted a legal brief drafted with ChatGPT containing fabricated judicial citations, resulting in a $5,000 court sanction.',
        },
        exampleSource: { ar: 'أمر المحكمة الفيدرالية الأمريكية — قضية Mata v. Avianca (2023)', en: 'U.S. District Court Sanction Order — Mata v. Avianca (2023)' },
        exampleUrl: 'https://www.ctd.uscourts.gov/sites/default/files/Mata-v.-Avianca.pdf',
        potentialHarm: {
          ar: 'فقدان المصداقية الأكاديمية، والعقوبات الجامعية، وتخرج طالب يفتقر إلى الكفاءة الفعلية.',
          en: 'Loss of academic credibility, disciplinary penalties, and graduating without real domain competence.',
        },
        difficulty: 'beginner',
        keywords: ['غش', 'نزاهة أكاديمية', 'واجب', 'انتحال', 'تقرير', 'جامعة', 'plagiarism', 'integrity', 'homework'],
      },
      {
        id: 'edu-risk-2',
        title: { ar: 'ترسّخ المعلومات المغلوطة والهلوسة العلمية', en: 'Internalizing Misinformation & Scientific Hallucinations' },
        description: {
          ar: 'تقدّم النماذج اللغوية إجاباتها بأسلوب واثق وسلس حتى عندما تكون المعادلات الرياضية أو التواريخ أو المراجع غير صحيحة. وعندما يعتمد الطالب على الشرح الآلي كمصدر وحيد دون الرجوع إلى الكتاب المقرر، فإنه يبني فهمه على أخطاء راسخة يصعب اكتشافها لاحقًا.',
          en: 'Language models present answers fluently even when formulas, historical dates, or references are fabricated. Relying on unverified AI explanations embeds misconceptions directly into a student’s foundational knowledge.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: يطلب طالب في كلية الهندسة من أداة دردشة شرح قانون فيزيائي وتقديم 4 مراجع، فتؤلف الأداة معاملًا رياضيًا خاطئًا وأسماء كتب غير موجودة، فيذاكر الطالب منها ويفقد درجات الاختبار.',
          en: 'Illustrative scenario: An engineering student asks a chatbot for a physical derivation and 4 textbook citations; the model invents a flawed constant and non-existent books, causing exam errors.',
        },
        potentialHarm: {
          ar: 'بناء قاعدة معرفية خاطئة، والرسوب في التقييمات، وإعادة إنتاج أخطاء في العروض الدراسية.',
          en: 'Flawed conceptual foundations, poor assessment outcomes, and repeating errors in class presentations.',
        },
        difficulty: 'beginner',
        keywords: ['هلوسة', 'معلومات خاطئة', 'مذاكرة', 'شروحات', 'hallucination', 'errors'],
      },
      {
        id: 'edu-risk-3',
        title: { ar: 'ضمور التفكير النقدي ومهارة حل المشكلات', en: 'Atrophy of Critical Thinking & Problem-Solving Skills' },
        description: {
          ar: 'الاعتماد الفوري على الأداة عند أول عقبة في فهم مسألة برمجية أو تحليل نص أدبي يلغي مرحلة المحاولة والخطأ الضرورية لتشكيل الفهم العميق. ومع التكرار، يصبح المتعلم عاجزًا عن التعامل مع المشكلات المفتوحة أو الأسئلة الشفهية دون اتصال بالأداة.',
          en: 'Turning immediately to AI at the first sign of difficulty short-circuits productive struggle. Over time, learners struggle to solve open-ended problems or defend ideas in oral exams without tool access.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: طالب حاسبات ينسخ جميع مسائل الواجب إلى أداة توليد الأكواد طوال الفصل، ثم يعجز في الاختبار الورقي عن تتبع حلقة تكرار بسيطة أو شرح سبب اختيار خوارزمية معينة.',
          en: 'Illustrative scenario: A computer science student generates every lab solution via AI all semester, then fails a whiteboard exam unable to trace a basic loop.',
        },
        potentialHarm: {
          ar: 'ضعف الأداء في الاختبارات الحضورية والمقابلات الوظيفية وفقدان الاستقلالية الفكرية.',
          en: 'Poor performance in proctored exams and technical interviews, plus loss of intellectual independence.',
        },
        difficulty: 'intermediate',
        keywords: ['تفكير نقدي', 'مهارات', 'اعتماد', 'كود', 'critical thinking', 'skills'],
      },
      {
        id: 'edu-risk-4',
        title: { ar: 'كشف بيانات الطلاب أو التقييم المتحيز', en: 'Learner Data Exposure & Biased Automated Grading' },
        description: {
          ar: 'إدخال أسماء الطلاب أو درجاتهم أو تقاريرهم التربوية في أدوات عامة غير معتمدة يعرض خصوصية القُصّر والمتعلمين للتسرب. كما أن تفويض تقييم الواجبات بالكامل لأدوات آلية قد ينتج عنه تحيز لغوي أو معاقبة أساليب كتابة غير تقليدية.',
          en: 'Pasting student names, grades, or counseling notes into public AI tools compromises learner privacy. Delegating grading fully to AI also risks linguistic bias against non-native or creative writers.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'شددت منظمة اليونسكو في دليلها لعام 2023 على خطر معالجة بيانات المتعلمين القُصّر داخل منصات تجارية عامة دون موافقة أو ضوابط عمرية وتشريعية واضحة.',
          en: 'UNESCO’s 2023 Guidance explicitly highlighted the risk of commercial generative AI platforms harvesting minors’ educational data without proper age or privacy safeguards.',
        },
        exampleSource: { ar: 'إرشادات اليونسكو للذكاء الاصطناعي التوليدي في التعليم 2023 (PDF رسمي)', en: 'UNESCO Guidance on Generative AI in Education (2023 Official PDF)' },
        exampleUrl: 'https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
        potentialHarm: {
          ar: 'انتهاك خصوصية الطلبة، وظلم في الدرجات، ومخالفات قانونية للوائح حماية البيانات التعليمية.',
          en: 'Student privacy breaches, unfair grading outcomes, and non-compliance with educational data laws.',
        },
        difficulty: 'advanced',
        keywords: ['خصوصية الطلاب', 'تقييم', 'تحيز', 'بيانات', 'student privacy', 'grading bias'],
      },
    ],
    controls: [
      {
        id: 'edu-ctrl-1',
        title: { ar: 'التفكير الذاتي أولًا ثم الاستشارة الموجهة', en: 'Think-First Protocol Before Prompting' },
        description: {
          ar: 'لا تبدأ بطلب الحل الجاهز؛ اكتب محاولتك الأولية أو مخططك الذهني بنفسك، ثم استخدم الأداة لمناقشة الثغرات أو طرح أسئلة توضيحية.',
          en: 'Never start by asking for a finished answer; draft your own outline or attempt first, then query AI only for targeted clarification.',
        },
        steps: [
          { ar: '1. اقرأ سؤال التكليف وحلل متطلباته واكتب مسودة أفكارك الخاصة.', en: '1. Read the prompt, break down requirements, and write your own initial outline.' },
          { ar: '2. اسأل الأداة عن نقاط الغموض أو اطلب أمثلة إضافية لا الحل الكامل.', en: '2. Ask the tool about unclear concepts or extra examples—not the final submission.' },
          { ar: '3. أعد كتابة العمل بالكامل بأسلوبك وتحقق من توافقه مع المنهج.', en: '3. Author the complete work in your own words and check alignment with course readings.' },
        ],
        practicalExample: {
          ar: 'بدل كتابة «اكتب لي مقالًا عن التضخم»، اكتب: «هذه 3 نقاط استنتجتها من المحاضرة عن التضخم؛ ما الأسئلة النقدية التي تقترحها لتعميق تحليلي؟».',
          en: 'Instead of "Write an essay on inflation", ask: "Here are 3 points from my lecture notes; what counterarguments should I investigate?"',
        },
        difficulty: 'beginner',
        keywords: ['عصف ذهني', 'مسودة', 'تعلم ذاتي', 'brainstorming', 'draft'],
      },
      {
        id: 'edu-ctrl-2',
        title: { ar: 'التحقق المزدوج من المراجع والمفاهيم', en: 'Dual Verification Against Primary Course Sources' },
        description: {
          ar: 'اعتبر أي معلومة أو معادلة أو مرجع يذكره الذكاء الاصطناعي فرضية تحتاج إثباتًا من الكتاب المقرر أو قواعد البيانات الجامعية.',
          en: 'Treat every fact, formula, or citation produced by AI as an unverified hypothesis until confirmed in textbooks or university databases.',
        },
        steps: [
          { ar: '1. راجع الكتاب الجامعي أو شرائح المحاضرة للتأكد من التعريفات والرموز.', en: '1. Cross-check definitions and symbols against your textbook or lecture slides.' },
          { ar: '2. ابحث عن كل مرجع مقترح عبر Google Scholar أو مكتبة الجامعة.', en: '2. Look up every suggested reference via Google Scholar or your university library.' },
          { ar: '3. احذف أي مرجع لا تجد نصه الأصلي فعليًا.', en: '3. Discard any citation whose actual original source cannot be verified.' },
        ],
        practicalExample: {
          ar: 'تخصيص 10 دقائق بعد المذاكرة لمطابقة القوانين الملخصة من الأداة مع صفحات المرجع الدراسي المعتمد.',
          en: 'Spending 10 minutes matching an AI study summary line-by-line with the assigned course textbook.',
        },
        difficulty: 'beginner',
        keywords: ['تحقق', 'مراجع', 'مصادر', 'verify', 'textbook'],
      },
      {
        id: 'edu-ctrl-3',
        title: { ar: 'الالتزام بسياسة المقرر والإفصاح الأكاديمي', en: 'Course Policy Alignment & Transparent Disclosure' },
        description: {
          ar: 'تختلف قواعد استخدام الذكاء الاصطناعي من مادة لأخرى؛ راجع توصيف المقرر وأفصح بصدق عن نوع المساعدة التقنية المستخدمة.',
          en: 'AI rules vary across courses; review each syllabus carefully and add an honest disclosure statement whenever permitted.',
        },
        steps: [
          { ar: '1. راجع بند النزاهة الأكاديمية في توصيف المادة أو اسأل الأستاذ مباشرة.', en: '1. Check the syllabus AI policy or confirm allowed boundaries with your instructor.' },
          { ar: '2. احتفظ بسجل مسوداتك ومصادرك لإثبات تطور عملك الشخصي.', en: '2. Keep version history and reading notes demonstrating your genuine authorship.' },
          { ar: '3. أضف ملاحظة توضيحية إذا استعنت بالأداة في التدقيق اللغوي أو العصف الذهني.', en: '3. Add a brief disclosure note if AI assisted with proofreading or structural brainstorming.' },
        ],
        practicalExample: {
          ar: 'كتابة فقرة قصيرة في نهاية البحث: «استُخدمت أداة مساعدة لتدقيق الصياغة الإملائية وتنظيم الفهرس، بينما جرى التحليل والاستشهاد يدويًا من المراجع المعتمدة».',
          en: 'Appending a note: "AI was used solely for grammar proofreading and outline organization; all analysis and citations were authored and verified manually."',
        },
        difficulty: 'intermediate',
        keywords: ['إفصاح', 'سياسة الجامعة', 'أستاذ', 'disclosure', 'syllabus'],
      },
      {
        id: 'edu-ctrl-4',
        title: { ar: 'حماية بيانات القاعة الدراسية وإبقاء المعلم في الحلقة', en: 'Classroom Data Protection & Human-in-the-Loop Assessment' },
        description: {
          ar: 'عدم رفع أي ملفات تحتوي أسماء أو بيانات طلابية إلى أدوات عامة، وضمان بقاء القرار التقييمى بيد المعلم.',
          en: 'Never upload student names or grades to public tools, and ensure instructors retain full human judgment over grading.',
        },
        steps: [
          { ar: '1. استخدم فقط المنصات التعليمية المعتمدة من الجامعة والتي تلتزم بعدم التدريب على بيانات الطلاب.', en: '1. Use only university-approved platforms bound by student data privacy agreements.' },
          { ar: '2. امسح أي بيانات تعريفية شخصية قبل اختبار صياغة الأسئلة.', en: '2. Strip all personal identifiers before drafting or reviewing rubric examples.' },
          { ar: '3. راجع التقييمات وأتح للطالب فرصة المناقشة والاعتراض البشري.', en: '3. Review all feedback manually and preserve human channels for student discussion.' },
        ],
        practicalExample: {
          ar: 'عند تجربة معيار تصحيح، يستخدم المعلم عينة إجابة مجهولة الهوية لا تحمل اسم الطالب ولا رقمه الجامعي.',
          en: 'When testing a grading rubric, the instructor uses an anonymized sample response without name or student ID.',
        },
        difficulty: 'advanced',
        keywords: ['بيانات الطلاب', 'حماية', 'معلم', 'student data', 'human oversight'],
      },
    ],
    caseStudy: {
      title: { ar: 'دراسة حالة: توجيهات اليونسكو وإعادة تصميم التقييم الجامعي (2023)', en: 'Case Study: UNESCO Guidance & Rethinking University Assessment (2023)' },
      summary: {
        ar: 'عقب الانتشار الواسع لأدوات المحادثة التوليدية في 2022–2023، واجهت الجامعات العالمية موجة من التسليمات المكتوبة آليًا، فيما لجأت بعض المؤسسات مؤقتًا إلى الحظر الكامل أو أدوات كشف نصوص غير دقيقة كانت تتهم طلابًا أبرياء خطأً. استجابةً لذلك، أصدرت اليونسكو في سبتمبر 2023 دليل «الذكاء الاصطناعي التوليدي في التعليم والبحث»، موصيةً بالانتقال من الاعتماد الحصري على المقالات المنزلية التقليدية إلى تقييمات متعددة المراحل (مناقشات شفهية، مسودات متتابعة، وتقييم عملية التفكير)، مع وضع قواعد واضحة للشفافية وحماية خصوصية المتعلمين. الدرس المستفاد أن معالجة تحديات الذكاء الاصطناعي في التعليم لا تنجح بالمراقبة الآلية وحدها، بل بإعادة تصميم التعلم ليقيس الفهم الأصيل ويرسخ الوعي الأخلاقي لدى الطالب.',
        en: 'Following the rapid spread of generative chatbots in 2022–2023, universities faced surges in AI-drafted submissions while unreliable automated detectors caused false accusations. In September 2023, UNESCO published its "Guidance for Generative AI in Education and Research", recommending a shift from single-shot take-home essays toward process-based assessments—oral defenses, staged drafts, and critical reflection—paired with explicit disclosure rules and learner privacy safeguards. The key lesson is that educational integrity is best protected through thoughtful pedagogical design and ethical literacy rather than flawed automated policing.',
      },
      sourceName: { ar: 'منظمة اليونسكو — دليل الذكاء الاصطناعي التوليدي في التعليم والبحث (2023)', en: 'UNESCO — Guidance for Generative AI in Education and Research (2023)' },
      sourceUrl: 'https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
    },
    faqs: [
      {
        id: 'edu-faq-1',
        question: { ar: 'هل استخدام الذكاء الاصطناعي في تلخيص محاضرة أو شرح نقطة صعبة يُعد غشًا؟', en: 'Is using AI to summarize a lecture or explain a difficult concept considered cheating?' },
        answer: {
          ar: 'استخدامه للفهم الشخصي والمذاكرة ليس غشًا طالما لا تنقل مخرجاته كعمل أصلي في التقييمات دون إذن، وطالما تتحقق من دقة الشرح من مرجع المادة.',
          en: 'Using it as a personal study tutor is not cheating as long as you verify facts against course materials and do not submit generated text as your own graded work.',
        },
      },
      {
        id: 'edu-faq-2',
        question: { ar: 'هل أدوات كشف النصوص المكتوبة بالذكاء الاصطناعي دقيقة بنسبة 100%؟', en: 'Are AI text detectors 100% accurate?' },
        answer: {
          ar: 'لا؛ تؤكد الدراسات وإرشادات اليونسكو أن هذه الأدوات قد تعطي نتائج إيجابية كاذبة أو سلبية كاذبة، ولذلك تعتمد الجامعات الواعية على النقاش العلمي وتتبع مسودات الطالب بدل الاتهام الآلي الأعمى.',
          en: 'No. Both research and UNESCO guidance note high false-positive and false-negative rates, so universities emphasize process tracking and oral review rather than relying solely on detectors.',
        },
      },
      {
        id: 'edu-faq-3',
        question: { ar: 'كيف أُفصح عن استخدام الذكاء الاصطناعي إذا سمح الأستاذ به للتدقيق اللغوي؟', en: 'How should I disclose AI use when permitted for language editing?' },
        answer: {
          ar: 'أضف فقرة قصيرة في نهاية العمل توضح اسم الأداة، والغرض المحدد (مثل التدقيق الإملائي أو تنظيم العناوين)، وتؤكد مسؤوليتك الكاملة عن المحتوى والمراجع.',
          en: 'Add a short note stating the tool name, specific purpose (e.g., grammar checking or outline organization), and confirming full personal responsibility for content and citations.',
        },
      },
    ],
    goldenTip: {
      ar: 'اجعل الذكاء الاصطناعي أستاذًا يشرح لك الفكرة، ولا تجعله طالبًا يكتب الواجب مكانك.',
      en: 'Let AI be a tutor that clarifies ideas—never a substitute student writing your assignments.',
    },
    sources: [
      {
        title: { ar: 'إرشادات اليونسكو للذكاء الاصطناعي التوليدي في التعليم والبحث (2023)', en: 'UNESCO Guidance for Generative AI in Education and Research (2023)' },
        publisher: { ar: 'اليونسكو — وثيقة PDF رسمية (UNESCO UK)', en: 'UNESCO — Official PDF (UNESCO UK)' },
        url: 'https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
      },
      {
        title: { ar: 'توصية اليونسكو بشأن أخلاقيات الذكاء الاصطناعي (2021)', en: 'UNESCO Recommendation on the Ethics of AI (2021)' },
        publisher: { ar: 'اليونسكو — وثيقة رسمية (UNESCO UK)', en: 'UNESCO — Official Brief (UNESCO UK)' },
        url: 'https://unesco.org.uk/site/assets/files/14137/unesco_recommendation_on_the_ethics_of_artificial_intelligence_-_key_facts.pdf',
      },
      {
        title: { ar: 'دورة AI 101 التمهيدية لأساسيات الذكاء الاصطناعي (يوتيوب الرسمي)', en: 'MIT OpenCourseWare — AI 101 Video Presentation' },
        publisher: { ar: 'معهد ماساتشوستس للتكنولوجيا MIT OCW', en: 'MIT OpenCourseWare' },
        url: 'https://www.youtube.com/watch?v=KsHOdr5UYZ0',
      },
    ],
    whenToUse: {
      appropriate: [
        { ar: 'شرح المفاهيم المعقدة وتوليد أمثلة تدريبية للمذاكرة.', en: 'Explaining complex concepts and creating practice questions.' },
        { ar: 'التدقيق الإملائي والنحوي لنص كتبته بنفسك.', en: 'Proofreading grammar and clarity of text you wrote yourself.' },
        { ar: 'تنظيم محاور العرض التقديمي بعد تحديد الأفكار.', en: 'Structuring presentation sections after outlining your ideas.' },
      ],
      avoid: [
        { ar: 'كتابة المقالات أو مشاريع التخرج كاملة دون جهد شخصي.', en: 'Generating entire essays or thesis chapters without original work.' },
        { ar: 'الاعتماد على المراجع التي تذكرها الأداة دون فحصها.', en: 'Citing references generated by AI without verifying they exist.' },
        { ar: 'استخدامه في الاختبارات أو المهام التي يمنع توصيف المادة فيها الاستعانة به.', en: 'Using AI during assessments where course policy prohibits it.' },
      ],
    },
    video: {
      title: { ar: 'فيديو توعوي: الذكاء الاصطناعي في التعليم دون إخلال بالنزاهة', en: 'Awareness Video: Using AI in Education Without Compromising Integrity' },
      durationLabel: '00:50',
      durationSeconds: 50,
      thumbnail: '/src/assets/images/sector_education_1796352292262.jpg',
      sourceLabel: { ar: 'إرشادات اليونسكو للتعليم 2023', en: 'UNESCO Education Guidance 2023' },
      sourceUrl: 'https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
      summaryPoints: [
        { ar: 'ابدأ دائمًا بقراءة المقرر وصياغة مخططك الذهني قبل فتح أي أداة.', en: 'Always read course material and draft your outline before opening AI tools.' },
        { ar: 'تحقق من كل معلومة ومرجع في المصادر العلمية المعتمدة.', en: 'Verify every fact and citation in official scholarly databases.' },
        { ar: 'التزم بقواعد الإفصاح الأكاديمي المحددة من أستاذ المادة والجامعة.', en: 'Follow syllabus disclosure policies honestly.' },
      ],
      transcript: {
        ar: 'في قطاع التعليم، يمكن للذكاء الاصطناعي أن يكون رفيق مذاكرة ممتازًا يبسط المفاهيم ويولد أسئلة تدريبية لتثبيت الفهم. لكن الخط الأحمر يبدأ عندما تترك للأداة كتابة البحث أو الواجب نيابة عنك دون قراءة أو مراجعة. تذكر أن النماذج اللغوية قد تختلق مراجع وهمية وأرقامًا غير دقيقة، وأن تسليم نص آلي يضعف مهاراتك ويعرضك لمخالفات النزاهة الأكاديمية. اكتب أفكارك أولًا، تحقق من كل مصدر، وأفصح بشفافية عن أي مساعدة لغوية.',
        en: 'In education, AI can act as an effective study partner that simplifies concepts and generates practice quizzes. The red line begins when you let the tool author assignments for you without reading or verifying. Remember that language models can invent fake citations and subtle errors, while unedited submissions erode your skills and risk academic penalties. Draft your own ideas first, verify every reference, and disclose permitted assistance transparently.',
      },
      subtitles: [
        { startSec: 0, endSec: 12, ar: 'في التعليم: الذكاء الاصطناعي مساعد للفهم والمذاكرة، وليس بديلًا عن جهد الطالب.', en: 'In education: AI is a study tutor, not a replacement for student effort.' },
        { startSec: 12, endSec: 25, ar: 'الاعتماد الكامل يضعف التفكير النقدي وقد يوقعك في مراجع مختلقة وانتحال آلي.', en: 'Blind reliance weakens critical thinking and risks fabricated citations.' },
        { startSec: 25, endSec: 38, ar: 'طبّق قاعدة: فكّر واكتب مسودتك أولًا، ثم تحقق من المصادر المعتمدة.', en: 'Apply the rule: think and outline first, then verify against primary sources.' },
        { startSec: 38, endSec: 50, ar: 'التزم بسياسة أستاذ المادة وأفصح بوضوح عن أي تدقيق تقني.', en: 'Follow your instructor’s policy and disclose permitted assistance clearly.' },
      ],
    },
  },

  // 2. البحث العلمي (Scientific Research)
  {
    id: 'research',
    name: { ar: 'البحث العلمي', en: 'Scientific Research' },
    shortDesc: {
      ar: 'تسريع استكشاف الأدبيات وتحليل البيانات مع صون الأمانة العلمية وملكية البيانات غير المنشورة.',
      en: 'Accelerating literature discovery and data analysis while protecting scientific integrity and unpublished data.',
    },
    image: '/src/assets/images/sector_research_1796352291765.jpg',
    accentColor: '#0091EA',
    introParagraphs: [
      {
        ar: 'يفتح الذكاء الاصطناعي آفاقًا رحبة أمام الباحثين في شتى التخصصات عبر تسريع فرز الأدبيات العلمية، ومساعدة فرق البحث في تحليل مجموعات البيانات الضخمة واكتشاف الارتباطات الإحصائية الدقيقة، إضافةً إلى تحسين صياغة الملخصات العلمية للباحثين غير الناطقين بالإنجليزية كلغة أم. هذه الإمكانات تقلص الوقت المستغرق في المهام الروتينية المتكررة، وتتيح للباحث توجيه طاقته نحو صياغة الفرضيات المبتكرة وتصميم التجارب المخبرية والميدانية.',
        en: 'Artificial intelligence opens broad horizons for researchers across disciplines by accelerating literature screening, detecting statistical patterns in large datasets, and refining scientific prose for multilingual scholars. These capabilities trim routine overhead and allow investigators to focus on formulating original hypotheses and designing rigorous experiments.',
      },
      {
        ar: 'على الجانب الآخر، يفرض العمل العلمي معايير صارمة لا تحتمل التساهل؛ فالبحث العلمي يقوم على قابلية التكرار (Reproducibility)، ودقة التوثيق الببليوغرافي، وحماية سرية بيانات المشاركين والنتائج غير المنشورة. إن إدخال مخطوطات تحت التحكيم في أدوات عامة أو إسناد التأليف إلى خوارزمية أو تمرير استشهادات غير محققة يقوض موثوقية المجلات العلمية ويخالف مواثيق هيئات النشر الدولية مثل لجنة أخلاقيات النشر (COPE).',
        en: 'Conversely, scholarly inquiry demands uncompromising rigor rooted in reproducibility, accurate citation, and confidentiality for unpublished data and human subjects. Pasting manuscripts under peer review into public tools, crediting an algorithm as an author, or passing unverified citations erodes scientific trust and violates guidelines set by bodies such as the Committee on Publication Ethics (COPE).',
      },
    ],
    roles: [
      {
        id: 'res-role-1',
        title: { ar: 'الفرز الأولي للأدبيات واستكشاف الكلمات المفتاحية', en: 'Preliminary Literature Screening & Keyword Mapping' },
        description: {
          ar: 'يساعد في توليد مترادفات البحث العلمي وبناء استعلامات دقيقة لقواعد البيانات المحكمة مثل PubMed وScopus.',
          en: 'Generates search synonyms and structured Boolean queries for scholarly databases such as PubMed and Scopus.',
        },
      },
      {
        id: 'res-role-2',
        title: { ar: 'مساعدة الباحث في البرمجة الإحصائية وتنظيف البيانات', en: 'Statistical Scripting & Data Cleaning Support' },
        description: {
          ar: 'يسهم في كتابة ومراجعة أكواد التحليل الإحصائي بلغات مثل Python وR مع التحقق البشري من صحة الاختبارات الإحصائية.',
          en: 'Drafts and debugs statistical scripts in Python or R, subject to researcher verification of test assumptions.',
        },
      },
      {
        id: 'res-role-3',
        title: { ar: 'التحرير اللغوي الأكاديمي والترجمة المبدئية', en: 'Academic Language Editing & Preliminary Translation' },
        description: {
          ar: 'يحسّن وضوح الأسلوب العلمي ويقترح تنقيحات لغوية دون تغيير المعنى العلمي أو النتائج التجريبية.',
          en: 'Improves grammatical clarity and academic tone without altering scientific findings or data.',
        },
      },
      {
        id: 'res-role-4',
        title: { ar: 'اكتشاف الأنماط في البيانات المعقدة والصور المجهرية', en: 'Pattern Recognition in Complex Data & Imaging' },
        description: {
          ar: 'تساعد نماذج التعلم العميق المتخصصة في تحليل التراكيب البروتينية والصور الطبية والبيانات الفلكية بدقة مساندة للباحث.',
          en: 'Specialized deep learning models assist in protein folding, medical imaging, and astronomical signal analysis.',
        },
      },
      {
        id: 'res-role-5',
        title: { ar: 'تلخيص أوراق قرأها الباحث وتنظيم مصفوفة المقارنة', en: 'Summarizing Read Papers & Structuring Comparison Matrices' },
        description: {
          ar: 'يرتب أوجه التشابه والاختلاف المنهجي بين الدراسات التي يرفعها الباحث محليًا أو بعد مراجعتها.',
          en: 'Organizes methodological comparisons across papers the researcher has personally read and verified.',
        },
      },
    ],
    risks: [
      {
        id: 'res-risk-1',
        title: { ar: 'اختلاق المراجع ومعرفات DOI الوهمية', en: 'Fabricated Citations & Non-Existent DOIs' },
        description: {
          ar: 'تنتج النماذج اللغوية العامة مراجع تبدو مكتملة البنية بأسماء باحثين حقيقيين وعناوين مقنعة ومجلات مرموقة، لكنها غير موجودة في الواقع العلمي. إدراج هذه المراجع في الرسائل الجامعية أو الأوراق البحثية يؤدي إلى رفض البحث فورًا أو سحبه بعد النشر.',
          en: 'General LLMs frequently invent plausible citations combining real author names, realistic titles, and respected journals that do not exist. Including these in theses or manuscripts causes desk rejection or post-publication retraction.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'رصد باحثون ومجلات علمية محكمة (منها تقارير منشورة في Nature ولجنة COPE خلال 2023–2024) تصاعدًا في الأوراق التي تحتوي على مراجع ومعرفات DOI مختلقة أو عبارات متبقية من أوامر ChatGPT.',
          en: 'Academic publishers and Nature news investigations (2023–2024) documented rising submissions containing hallucinated DOIs and leftover chatbot prompt phrases.',
        },
        exampleSource: { ar: 'سياسات النشر العلمي للذكاء الاصطناعي التوليدي — Elsevier', en: 'Generative AI Policies for Scholarly Journals — Elsevier' },
        exampleUrl: 'https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals',
        potentialHarm: {
          ar: 'رفض الورقة البحثية، وسحب الأبحاث المنشورة، وتشويه السمعة الأكاديمية للباحث والمؤسسة.',
          en: 'Manuscript rejection, article retraction, and severe reputational harm to researchers and institutions.',
        },
        difficulty: 'beginner',
        keywords: ['مراجع وهمية', 'DOI', 'بحث علمي', 'هلوسة', 'citations', 'COPE', 'retraction'],
      },
      {
        id: 'res-risk-2',
        title: { ar: 'انتهاك سرية الأبحاث والتحكيم العلمي', en: 'Breaching Confidentiality of Manuscripts & Peer Review' },
        description: {
          ar: 'رفع مسودة بحث غير منشور أو ورقات محكمة أو بيانات استبيانات ومشاركين إلى أداة عامة قد يعرض الملكية الفكرية والبيانات الحساسة للاحتفاظ والتسرب، وهو ما تمنعه صراحة معظم دور النشر الدولية أثناء التحكيم العلمي.',
          en: 'Uploading unpublished manuscripts, peer-review drafts, or participant data into public AI tools exposes intellectual property and confidential records—explicitly banned by major scholarly publishers during peer review.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'حظرت المعاهد الوطنية للصحة الأمريكية (NIH) ودور نشر علمية كبرى (مثل Elsevier وSpringer Nature) على المحكمين رفع المخطوطات الخاضعة للتحكيم إلى أدوات ذكاء اصطناعي عامة لحماية السرية.',
          en: 'Major publishers and research funders including the NIH, Elsevier, and Springer Nature prohibited peer reviewers from uploading confidential manuscripts into public generative AI tools.',
        },
        exampleSource: { ar: 'سياسات Springer Nature لاستخدام الذكاء الاصطناعي في التحكيم العلمي', en: 'Springer Nature Policy on Using AI in Peer Review' },
        exampleUrl: 'https://www.springernature.com/gp/policies/editorial-policies/using-ai-in-peer-review',
        potentialHarm: {
          ar: 'تسرب أفكار بحثية قبل النشر، ومخالفة اتفاقيات اللجان الأخلاقية (IRB)، وفقدان حق التحكيم.',
          en: 'Pre-publication idea leakage, IRB ethics breaches, and disqualification from peer-review duties.',
        },
        difficulty: 'intermediate',
        keywords: ['تحكيم علمي', 'بيانات بحثية', 'سرية', 'peer review', 'unpublished', 'confidential'],
      },
      {
        id: 'res-risk-3',
        title: { ar: 'انحياز المعرفة وإعادة إنتاج الأخطاء المنهجية', en: 'Knowledge Bias & Propagating Methodological Errors' },
        description: {
          ar: 'تميل النماذج المدربة على قواعد بيانات مهيمنة بلغة واحدة أو فترة زمنية محددة إلى تهميش الأبحاث المحلية واللغات الأخرى، كما قد تقترح اختبارات إحصائية غير ملائمة لطبيعة توزيع العينة البحثية.',
          en: 'Models trained predominantly on English or older corpora under-represent regional scholarship and may recommend invalid statistical tests for non-normal or small-sample datasets.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: يطلب باحث من أداة دردشة اختيار اختبار إحصائي لبيانات استبيان صغيرة غير موزعة طبيعيًا دون إرفاق خصائص التوزيع، فتقترح الأداة اختبار T-test تقليديًا وتنتج دلالة إحصائية مضللة.',
          en: 'Illustrative scenario: A researcher asks a chatbot to pick a statistical test without checking normality assumptions, leading to an inappropriate parametric test and invalid p-values.',
        },
        potentialHarm: {
          ar: 'نتائج بحثية غير دقيقة وتوصيات علمية مبنية على استدلال إحصائي باطل.',
          en: 'Invalid empirical conclusions and flawed policy or clinical recommendations.',
        },
        difficulty: 'advanced',
        keywords: ['تحيز', 'إحصاء', 'منهجية', 'bias', 'statistics', 'methodology'],
      },
      {
        id: 'res-risk-4',
        title: { ar: 'إسناد التأليف إلى الذكاء الاصطناعي وغياب الإفصاح', en: 'Improper AI Authorship & Lack of Methodology Disclosure' },
        description: {
          ar: 'لا يمتلك الذكاء الاصطناعي أهلية قانونية أو أخلاقية لتحمل مسؤولية نتائج البحث العلمي؛ ولذلك ترفض المؤسسات الأكاديمية إدراجه كمؤلف، وفي الوقت ذاته تعدّ إخفاء استخدامه في كتابة الكود أو تحرير النص إخلالًا بالشفافية المنهجية.',
          en: 'AI lacks moral and legal agency to take accountability for scientific findings; publishers prohibit listing AI as a co-author while simultaneously requiring clear disclosure of AI use in code or editing.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'أصدرت لجنة أخلاقيات النشر (COPE) موقفًا رسميًا يؤكد أن أدوات الذكاء الاصطناعي لا يمكن أن تكون مؤلفًا مشاركًا لأنها لا تتحمل مسؤولية الدقة أو تعارض المصالح.',
          en: 'COPE’s official position statement affirms that AI tools cannot meet authorship requirements because they cannot take responsibility for submitted work.',
        },
        exampleSource: { ar: 'توصيات اللجنة الدولية لمحرري المجلات الطبية ICMJE حول التأليف والذكاء الاصطناعي', en: 'ICMJE Recommendations on Authorship & AI-Assisted Technologies' },
        exampleUrl: 'https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html',
        potentialHarm: {
          ar: 'رفض النشر الأكاديمي وخرق معايير الشفافية وقابلية التحقق العلمي.',
          en: 'Publication rejection and failure of scientific transparency standards.',
        },
        difficulty: 'intermediate',
        keywords: ['تأليف', 'COPE', 'إفصاح', 'مجلة علمية', 'authorship', 'disclosure'],
      },
    ],
    controls: [
      {
        id: 'res-ctrl-1',
        title: { ar: 'التوثيق المباشر من قواعد البيانات المحكمة', en: 'Direct Verification in Scholarly Indexes' },
        description: {
          ar: 'لا تعتمد على أي مرجع يظهر في محادثة الذكاء الاصطناعي إلا بعد فتحه وقراءة ملخصه ونتائجه من قاعدته الرسمية.',
          en: 'Never cite a reference surfaced by AI until opening the primary article via official scholarly indexes.',
        },
        steps: [
          { ar: '1. ابحث عن عنوان الورقة ومعرف DOI في Crossref أو PubMed أو Google Scholar.', en: '1. Query the article title and DOI directly in Crossref, PubMed, or Google Scholar.' },
          { ar: '2. طابق أسماء المؤلفين وسنة النشر واسم المجلة والأرقام المقتبسة.', en: '2. Confirm exact author names, publication year, journal, and cited numbers.' },
          { ar: '3. اقرأ النص الكامل أو قسم المنهجية قبل الاستشهاد به في رسالتك.', en: '3. Read the full paper or methodology section before citing it.' },
        ],
        practicalExample: {
          ar: 'عند استخدام أداة لتوسيع قائمة البحث، انسخ فقط الكلمات المفتاحية إلى Scopus ولا تنسخ المراجع من نافذة المحادثة.',
          en: 'Use AI only to brainstorm search keywords for Scopus, then collect all citations directly from Scopus records.',
        },
        difficulty: 'beginner',
        keywords: ['توثيق', 'DOI', 'قواعد بيانات', 'verification', 'Scopus'],
      },
      {
        id: 'res-ctrl-2',
        title: { ar: 'حماية البيانات غير المنشورة وعزل النماذج', en: 'Safeguarding Unpublished Data & Isolated Environments' },
        description: {
          ar: 'امنع رفع مخطوطات التحكيم أو بيانات المشاركين الأولية إلى أدوات عامة؛ استخدم أدوات محلية أو بيئات جامعية محمية.',
          en: 'Keep unpublished drafts and participant data out of public web chatbots; rely on institutional or local offline tools.',
        },
        steps: [
          { ar: '1. احذف كل الأسماء والأرقام التعريفية ونتائج المختبرات الحساسة قبل أي معالجة لغوية.', en: '1. Remove all identifiers, patient records, and raw lab tables before language checks.' },
          { ar: '2. التزم بحظر رفع أوراق التحكيم العلمي إلى أي خدمة ذكاء اصطناعي خارجية.', en: '2. Never paste peer-review manuscripts into external AI tools.' },
          { ar: '3. استخدم أدوات إحصائية ولغوية محلية (Offline) عند التعامل مع بيانات سرية.', en: '3. Use local offline statistical or editorial tools for confidential datasets.' },
        ],
        practicalExample: {
          ar: 'إرسال جملة أو فقرة عامة للتدقيق النحوي فقط بعد استبدال اسم الدواء قيد التجربة برمز [مركب س].',
          en: 'Sending only an anonymized sentence for grammar review after replacing a trial compound name with [Compound X].',
        },
        difficulty: 'intermediate',
        keywords: ['سرية', 'تحكيم', 'أمان البيانات', 'confidentiality', 'IRB'],
      },
      {
        id: 'res-ctrl-3',
        title: { ar: 'الإفصاح المنهجي في قسم الطرق (Methodology)', en: 'Methodological Disclosure & Reproducibility' },
        description: {
          ar: 'سجل اسم الأداة وإصدارها والغرض المحدد من استخدامها داخل قسم المنهجية أو الشكر وفق معايير المجلة.',
          en: 'Document the tool name, version, and exact role inside your Methodology or Acknowledgments section per journal policy.',
        },
        steps: [
          { ar: '1. راجع سياسة المجلة أو لجنة الدراسات العليا بشأن استخدام الذكاء الاصطناعي.', en: '1. Review target journal or graduate committee AI disclosure rules.' },
          { ar: '2. وثّق الأوامر البرمجية أو دور الأداة (مثل التدقيق اللغوي أو المساعدة في رسم بياني).', en: '2. Log exact assistive tasks (e.g., language polishing or plotting code syntax).' },
          { ar: '3. راجع التحليلات الإحصائية يدويًا وأكد تحمل الباحثين الكامل للمسؤولية.', en: '3. Validate all statistics independently and affirm full human author accountability.' },
        ],
        practicalExample: {
          ar: 'كتابة فقرة إفصاح واضحة في نهاية الورقة: «استُخدمت أداة تحليل لغوي لتحسين صياغة اللغة الإنجليزية في القسمين الثاني والثالث، وتمت مراجعة جميع البيانات والمراجع من قبل المؤلفين».',
          en: 'Adding a disclosure note: "An AI language tool assisted in English editing for Sections 2–3; the authors verified all data, analyses, and references."',
        },
        difficulty: 'intermediate',
        keywords: ['إفصاح', 'منهجية', 'نشر علمي', 'methodology', 'reproducibility'],
      },
      {
        id: 'res-ctrl-4',
        title: { ar: 'التحقق المزدوج من الأكواد الإحصائية والنتائج', en: 'Independent Validation of Statistical Code' },
        description: {
          ar: 'لا تنفذ أي كود تحليلي مولد آليًا دون فهم كل سطر واختباره على عينة معلومة النتيجة مسبقًا.',
          en: 'Never run AI-generated statistical scripts blindly; inspect every line and validate on a known benchmark sample.',
        },
        steps: [
          { ar: '1. افحص الدوال والمعاملات الإحصائية في الكود وتأكد من ملاءمتها لفرضيات البيانات.', en: '1. Inspect function arguments to confirm statistical assumptions hold.' },
          { ar: '2. اختبر الكود على جدول بيانات صغير محسوب يدويًا للتحقق من تطابق النتائج.', en: '2. Test the script on a small manually computed table to verify exact outputs.' },
          { ar: '3. احفظ نسخة الكود والبيانات في مستودع البحث لضمان قابلية التكرار.', en: '3. Archive final verified scripts in your research repository for reproducibility.' },
        ],
        practicalExample: {
          ar: 'مطابقة متوسط وانحراف معياري ناتج عن كود Python مع حساب برنامج SPSS أو Excel يدويًا قبل اعتماد الرسم البياني.',
          en: 'Cross-checking mean and standard deviation outputs from a Python script against SPSS before generating publication charts.',
        },
        difficulty: 'advanced',
        keywords: ['كود', 'إحصاء', 'Python', 'R', 'validation'],
      },
    ],
    caseStudy: {
      title: { ar: 'دراسة حالة: ضوابط التأليف والنشر العلمي أمام موجة الأوراق المولدة (COPE 2023)', en: 'Case Study: COPE Authorship Standard Against AI-Generated Papers (2023)' },
      summary: {
        ar: 'في مطلع عام 2023، بدأت عدة مجلات علمية محكمة تتلقى مخطوطات تدرج أدوات المحادثة الذكية كمؤلف مشارك، بالتوازي مع اكتشاف أوراق تحتوي على مراجع وهمية أو جمل آلية لم يحذفها أصحابها. تدخلت لجنة أخلاقيات النشر الدولية (COPE) بإصدار توجيه رسمي حاسم يقضي بأن أدوات الذكاء الاصطناعي لا يمكن أن تكون مؤلفًا في أي ورقة بحثية لعدم قدرتها على تحمل المسؤولية القانونية والأخلاقية أو الإقرار بتضارب المصالح. وألزمت المجلات الكبرى الباحثين بالإفصاح الشفاف في قسم المنهجية عن أي استخدام تقني، مع تحميل المؤلف البشري كامل التبعة عن صحة الاستشهادات والأرقام. الدرس المستفاد أن السرعة البحثية لا تغني عن التحقق اليدوي الصارم والشفافية المنهجية.',
        en: 'In early 2023, peer-reviewed journals began receiving manuscripts listing AI chatbots as co-authors alongside papers containing fabricated citations and unedited prompt artifacts. The Committee on Publication Ethics (COPE) issued a decisive policy stating AI tools cannot be listed as authors because they cannot take legal accountability or declare conflicts of interest. Major publishers subsequently mandated transparent methodology disclosures while holding human authors solely accountable for every citation and figure. The lesson is clear: research acceleration never replaces rigorous verification and scholarly transparency.',
      },
      sourceName: { ar: 'سياسات الدوريات العلمية المحكمة حول الذكاء الاصطناعي والتأليف — Elsevier (امتدادًا لضوابط COPE 2023)', en: 'Elsevier Generative AI Policies for Journals (Aligned with COPE 2023 Principles)' },
      sourceUrl: 'https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals',
    },
    faqs: [
      {
        id: 'res-faq-1',
        question: { ar: 'هل يمكنني إدراج أداة الذكاء الاصطناعي كمؤلف ثانٍ في بحثي؟', en: 'Can I list an AI tool as a co-author on my paper?' },
        answer: {
          ar: 'لا؛ وفق موقف COPE ومعظم الدوريات العلمية الدولية، يقتصر التأليف على البشر فقط لأنهم وحدهم يتحملون المسؤولية العلمية والأخلاقية.',
          en: 'No. Under COPE and major publisher policies, authorship is restricted to humans who can take full scientific and ethical accountability.',
        },
      },
      {
        id: 'res-faq-2',
        question: { ar: 'هل يجوز استخدام الذكاء الاصطناعي لتحسين الإنجليزية الأكاديمية؟', en: 'Is it acceptable to use AI to polish academic English?' },
        answer: {
          ar: 'نعم في كثير من المجلات بشرط ألا يغيّر البيانات أو النتائج، وبشرط الإفصاح في المنهجية أو الشكر إذا طلبت المجلة ذلك.',
          en: 'Yes, most journals permit language polishing provided it does not alter scientific data or findings and is disclosed per journal guidelines.',
        },
      },
      {
        id: 'res-faq-3',
        question: { ar: 'لماذا يختلق الذكاء الاصطناعي أرقام DOI تبدو حقيقية؟', en: 'Why does AI generate realistic-looking fake DOIs?' },
        answer: {
          ar: 'لأن النموذج يتوقع تسلسل الأرقام والحروف الشائع في روابط DOI إحصائيًا دون أن يتصل بقاعدة بيانات Crossref للتحقق من وجود الورقة.',
          en: 'Because the model statistically mimics the formatting pattern of DOIs without querying Crossref to confirm the record exists.',
        },
      },
    ],
    goldenTip: {
      ar: 'أي مرجع لم تفتحه وتقرأه من مصدره الأصلي لا يدخل قائمة مراجعك أبدًا.',
      en: 'Never include a citation in your bibliography unless you have opened and read the primary source.',
    },
    sources: [
      {
        title: { ar: 'معايير التأليف الدولية والذكاء الاصطناعي — ICMJE', en: 'ICMJE Recommendations on Authorship & AI' },
        publisher: { ar: 'اللجنة الدولية لمحرري المجلات الطبية ICMJE', en: 'ICMJE' },
        url: 'https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html',
      },
      {
        title: { ar: 'إرشادات اليونسكو للذكاء الاصطناعي التوليدي في التعليم والبحث', en: 'UNESCO Guidance for Generative AI in Education and Research' },
        publisher: { ar: 'اليونسكو — وثيقة PDF رسمية (UNESCO UK)', en: 'UNESCO — Official PDF (UNESCO UK)' },
        url: 'https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf',
      },
      {
        title: { ar: 'قرار الجمعية العامة للأمم المتحدة A/RES/78/265 (2024)', en: 'UN General Assembly Resolution A/RES/78/265 (2024)' },
        publisher: { ar: 'الأمم المتحدة UN', en: 'United Nations' },
        url: 'https://undocs.org/A/RES/78/265',
      },
    ],
    whenToUse: {
      appropriate: [
        { ar: 'اقتراح كلمات مفتاحية للبحث في القواعد العلمية المعتمدة.', en: 'Generating search keywords for scholarly indexes.' },
        { ar: 'التدقيق اللغوي والأسلوبي بعد استكمال التحليل البشري.', en: 'Polishing grammar after completing human research analysis.' },
        { ar: 'المساعدة في صياغة أكواد الرسوم البيانية مع التحقق من مخرجاتها.', en: 'Drafting plotting scripts while verifying statistical outputs.' },
      ],
      avoid: [
        { ar: 'توليد قسم النتائج أو تلفيق بيانات تجريبية غير حقيقية.', en: 'Generating experimental results or fabricating synthetic data.' },
        { ar: 'رفع مخطوطات تحت التحكيم العلمي أو بيانات مرضى ومشاركين.', en: 'Uploading peer-review manuscripts or participant records.' },
        { ar: 'نقل المراجع التي يقترحها النموذج دون فحص معرف DOI.', en: 'Copying model-suggested citations without verifying DOIs.' },
      ],
    },
    video: {
      title: { ar: 'فيديو توعوي: النزاهة العلمية وحماية البحث من المراجع الوهمية', en: 'Awareness Video: Protecting Scientific Integrity from Hallucinated Citations' },
      durationLabel: '00:50',
      durationSeconds: 50,
      thumbnail: '/src/assets/images/sector_research_1796352291765.jpg',
      sourceLabel: { ar: 'سياسات النشر العلمي الدولية Elsevier', en: 'Elsevier Publishing Policies' },
      sourceUrl: 'https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals',
      summaryPoints: [
        { ar: 'لا تدرج أي أداة ذكاء اصطناعي كمؤلف ولا ترفع مخطوطات قيد التحكيم.', en: 'Never credit AI as an author and never upload confidential manuscripts.' },
        { ar: 'افحص كل مرجع ومعرف DOI عبر قواعد البيانات العلمية المحكمة.', en: 'Verify every citation and DOI in official scholarly databases.' },
        { ar: 'وثّق دور الأداة بوضوح في منهجية البحث عند الاستخدام المشروع.', en: 'Disclose permitted AI assistance transparently in methodology.' },
      ],
      transcript: {
        ar: 'يقوم البحث العلمي على الصدق وقابلية التحقق وحماية سرية البيانات. ورغم أن أدوات الذكاء الاصطناعي تساعد الباحث في اقتراح كلمات مفتاحية أو تنقيح اللغة الأكاديمية، إلا أن اختلاق المراجع الوهمية أو تسريب المخطوطات غير المنشورة يمثل خطرًا مباشرًا على موثوقية العلم. تذكر قواعد النشر الدولية مثل لجنة COPE: لا ترفع أوراق التحكيم لأدوات عامة، تحقق من كل معرف DOI بنفسك، وأفصح بشفافية في منهجيتك عن أي مساعدة تقنية.',
        en: 'Scientific research rests on truth, reproducibility, and data confidentiality. While AI tools help researchers brainstorm keywords or refine academic prose, hallucinated citations and leaking unpublished manuscripts directly threaten scientific credibility. Follow international publishing standards like COPE: never upload confidential drafts to public tools, verify every DOI manually, and disclose assistive usage transparently in your methodology.',
      },
      subtitles: [
        { startSec: 0, endSec: 13, ar: 'البحث العلمي يرتكز على الدقة والتوثيق وحماية سرية البيانات.', en: 'Scientific research relies on accuracy, verification, and confidentiality.' },
        { startSec: 13, endSec: 26, ar: 'تحذير: النماذج اللغوية قد تختلق مراجع ومعرفات DOI تبدو مقنعة لكنها وهمية.', en: 'Warning: LLMs can invent plausible-looking fake citations and DOIs.' },
        { startSec: 26, endSec: 38, ar: 'لا ترفع أوراق التحكيم أو بيانات المشاركين إلى أدوات محادثة عامة.', en: 'Never upload peer-review drafts or participant data to public tools.' },
        { startSec: 38, endSec: 50, ar: 'افحص المراجع في قواعد البيانات المحكمة وأفصح عن أي مساعدة لغوية.', en: 'Verify citations in scholarly indexes and disclose language editing.' },
      ],
    },
  },

  // 3. الإعلام وصناعة المحتوى (Media & Content Creation)
  {
    id: 'media',
    name: { ar: 'الإعلام وصناعة المحتوى', en: 'Media & Content Creation' },
    shortDesc: {
      ar: 'موازنة سرعة الإنتاج الرقمي مع التحقق الصحفي وشفافية المحتوى المولد واحترام حقوق المبدعين.',
      en: 'Balancing digital production speed with journalistic verification, synthetic media disclosure, and creator rights.',
    },
    image: '/src/assets/images/sector_media_1796352292549.jpg',
    accentColor: '#0288D1',
    introParagraphs: [
      {
        ar: 'أعاد الذكاء الاصطناعي التوليدي تشكيل غرف الأخبار ومنصات صناعة المحتوى الرقمي؛ إذ بات بإمكان الصحفيين وصنّاع المحتوى تفريغ المقابلات الصوتية الطويلة في دقائق، واقتراح عناوين جذابة، وتوليد رسوم توضيحية مساعدة، وترجمة المواد الإعلامية لجمهور أوسع. هذه القدرات تتيح للمؤسسات الصغيرة والمبدعين المستقلين إنتاج مواد تعليمية وثقافية عالية الجودة بتكلفة أقل وسرعة أكبر.',
        en: 'Generative AI has reshaped newsrooms and digital media studios, enabling journalists and creators to transcribe lengthy interviews in minutes, brainstorm headlines, design supporting visuals, and translate stories for broader audiences. These capabilities empower independent creators and small teams to produce accessible educational and cultural content faster.',
      },
      {
        ar: 'لكن جوهر العمل الإعلامي يظل مبنيًا على الثقة والمصداقية؛ فمتى فقد الجمهور ثقته في صحة المعلومة أو أصالة الصورة، تراجعت قيمة المنصة بأكملها. نشر مقالات غير مدققة أو صور مولدة دون وسم شفاف، أو تقليد أصوات وأساليب فنانين دون إذنهم، يحوّل الأداة من وسيلة إبداع إلى مصدر تضليل وتشويه للحقائق وحقوق الملكية الفكرية.',
        en: 'Yet the core of media remains public trust: once audiences doubt a story’s accuracy or a photo’s authenticity, credibility collapses. Publishing unchecked AI articles, unlabeled synthetic visuals, or unconsented imitations of creators turns an assistive tool into a driver of misinformation and intellectual property harm.',
      },
    ],
    roles: [
      {
        id: 'med-role-1',
        title: { ar: 'تفريغ المقابلات الصوتية وفهرسة الأرشيف', en: 'Interview Transcription & Archive Indexing' },
        description: {
          ar: 'تحويل التسجيلات الطويلة إلى نصوص قابلة للبحث مع الحفاظ على مراجعة الصحفي لدقة الاقتباسات.',
          en: 'Converts long interviews into searchable transcripts while journalists verify exact quote accuracy.',
        },
      },
      {
        id: 'med-role-2',
        title: { ar: 'تلخيص التقارير الطويلة واستخلاص المحاور', en: 'Long-Form Report Summarization' },
        description: {
          ar: 'مساعدة المحرر في استخراج النقاط الأولية من التقارير العامة الضخمة تمهيدًا لقراءتها والتحقق منها.',
          en: 'Helps editors extract initial themes from large public reports prior to thorough human review.',
        },
      },
      {
        id: 'med-role-3',
        title: { ar: 'إعداد المسودات والترجمة الأولية متعددة اللغات', en: 'Multilingual Adaptation & Draft Structuring' },
        description: {
          ar: 'تسهيل وصول المحتوى المعرفي والثقافي إلى قراء بلغات مختلفة مع التحرير البشري الثقافي.',
          en: 'Expands educational and cultural reach across languages paired with human editorial localization.',
        },
      },
      {
        id: 'med-role-4',
        title: { ar: 'توليد صور ومؤثرات توضيحية غير وثائقية', en: 'Illustrative Non-Documentary Visuals' },
        description: {
          ar: 'إنشاء رسوم تعبيرية للمقالات المفاهيمية مع وسمها بوضوح أنها صور توضيحية مولدة وليست صورًا إخبارية.',
          en: 'Produces conceptual artwork for explainers when clearly labeled as synthetic illustrations, not news photography.',
        },
      },
      {
        id: 'med-role-5',
        title: { ar: 'فحص الاتساق اللغوي وتحسين قابلية الوصول', en: 'Copy Editing & Accessibility Captions' },
        description: {
          ar: 'توليد نصوص بديلة (Alt Text) للصور وترجمات نصية (Captions) للفيديوهات لخدمة ذوي الإعاقة السمعية والبصرية.',
          en: 'Generates draft alt text and video captions to improve accessibility for audiences with disabilities.',
        },
      },
    ],
    risks: [
      {
        id: 'med-risk-1',
        title: { ar: 'نشر أخطاء حقائقية وحسابية باسم الصحافة', en: 'Publishing Factual & Math Blunders Under Editorial Bylines' },
        description: {
          ar: 'عند نشر تقارير أو شروحات مالية وصحية كتبتها أدوات الذكاء الاصطناعي دون تحرير بشري متعمق، تمر أخطاء جسيمة في الأرقام والحسابات والنسب إلى القراء، مما يضر بسمعة المؤسسة الإعلامية وبمصالح المتابعين المالية أو الصحية.',
          en: 'Publishing AI-written explainers without rigorous editorial fact-checking allows severe mathematical and factual errors to reach readers under trusted media mastheads.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'في يناير 2023، كشف موقعا Futurism وThe Verge أن موقع CNET نشر عشرات المقالات المالية المولدة آليًا احتوت أخطاء حسابية واضحة في حساب الفائدة المركبة، مما اضطر الموقع إلى تصحيح عشرات المقالات وتعليق التجربة مؤقتًا.',
          en: 'In January 2023, Futurism and The Verge revealed that CNET had published dozens of AI-generated financial articles containing basic compound-interest math errors, forcing major corrections and a temporary pause.',
        },
        exampleSource: { ar: 'تحقيق Futurism حول أخطاء مقالات CNET المولدة (يناير 2023)', en: 'Futurism Investigation on CNET AI Articles (Jan 2023)' },
        exampleUrl: 'https://futurism.com/cnet-for-sale-ai',
        potentialHarm: {
          ar: 'تضليل الجمهور، وتضرر مصداقية الصحافة، واتخاذ القراء قرارات مالية خاطئة.',
          en: 'Misleading readers, eroding journalistic trust, and causing flawed consumer financial decisions.',
        },
        difficulty: 'beginner',
        keywords: ['صحافة', 'CNET', 'أخبار', 'أخطاء مالية', 'إعلام', 'journalism', 'errors'],
      },
      {
        id: 'med-risk-2',
        title: { ar: 'تقديم صور وفيديوهات مولدة كوثائق إخبارية حقيقية', en: 'Presenting Synthetic Images as Documentary News Photos' },
        description: {
          ar: 'توليد صور واقعية للغاية لأحداث سياسية أو كوارث طبيعية ونشرها دون وسم صريح يخدع الجمهور ويشوّه السجل البصري للواقع، ويضعف لاحقًا ثقة الناس حتى في الصور الصحفية الحقيقية.',
          en: 'Generating photorealistic imagery of events or disasters without explicit labeling deceives viewers and erodes public trust even in genuine photojournalism.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: ينشر صانع محتوى صورة مولدة لازدحام وهمي أو حريق غير موجود مصحوبة بعنوان عاجل لجذب المشاهدات، فتنتشر الشائعة بين آلاف المستخدمين خلال ساعات.',
          en: 'Illustrative scenario: A content creator posts an AI-generated disaster photo with a "Breaking News" caption for clicks, sparking widespread public panic within hours.',
        },
        potentialHarm: {
          ar: 'نشر الذعر والشائعات، وفقدان الثقة الإعلامية، ومخالفات قوانين الشفافية مثل EU AI Act.',
          en: 'Spreading panic and rumors, destroying audience trust, and breaching transparency mandates like the EU AI Act.',
        },
        difficulty: 'beginner',
        keywords: ['صور مولدة', 'وسم', 'شائعات', 'إخباري', 'synthetic media', 'labeling'],
      },
      {
        id: 'med-risk-3',
        title: { ar: 'انتهاك حقوق الملكية الفكرية وتقليد أسلوب المبدعين', en: 'Copyright Infringement & Unconsented Style Mimicry' },
        description: {
          ar: 'توليد أعمال بصرية أو مقاطع صوتية تحاكي بدقة أسلوب فنان معاصر أو صوت معلق أو مؤلف دون ترخيص يثير نزاعات قانونية وأخلاقية ويهدد ارزاق المبدعين وحقوقهم الأدبية.',
          en: 'Using generative tools to clone a narrator’s voice or mimic a living artist’s signature style without licensing threatens creator livelihoods and invites copyright disputes.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: تستخدم قناة رقمية استنساخًا صوتيًا يشبه صوت مذيع معروف دون إذنه للترويج لمنتج تجاري، مما يوقعهما في نزاع قانوني بتهمة انتحال الهوية الصوتية.',
          en: 'Illustrative scenario: A media channel clones a well-known broadcaster’s voice without permission for an advertisement, triggering legal claims for voice misappropriation.',
        },
        potentialHarm: {
          ar: 'دعاوى قضائية، وحذف المحتوى، وإضرار بحقوق المؤلفين والفنانين.',
          en: 'Legal liability, platform takedowns, and harm to creators’ moral and economic rights.',
        },
        difficulty: 'intermediate',
        keywords: ['ملكية فكرية', 'صوت', 'حقوق نشر', 'copyright', 'voice cloning'],
      },
      {
        id: 'med-risk-4',
        title: { ar: 'تكرار المحتوى النمطي وإغراق المنصات بالضجيج', en: 'Algorithmic Homogenization & Low-Quality Content Floods' },
        description: {
          ar: 'الاعتماد الآلي على القوالب التوليدية الجاهزة ينتج مقالات ومقاطع متشابهة تفتقر إلى التحقيق الميداني والعمق الإنساني، وتغرق محركات البحث بمواد ضحلة تكرر الأخطاء نفسها.',
          en: 'Mass-producing automated articles creates repetitive, shallow content devoid of original reporting, flooding search engines with recycled errors.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: يطلق موقع عشرات المقالات المنسوخة آليًا يوميًا دون مراجعة، فتنخفض زياراته ويفقد مصداقيته لدى القراء ومحركات البحث.',
          en: 'Illustrative scenario: A blog publishes dozens of unedited AI posts daily, losing reader retention and search credibility.',
        },
        potentialHarm: {
          ar: 'تدهور جودة المحتوى العربي والعالمي، وانخفاض تفاعل الجمهور الحقيقي.',
          en: 'Degradation of information quality and loss of loyal readership.',
        },
        difficulty: 'intermediate',
        keywords: ['محتوى مكرر', 'جودة', 'محركات بحث', 'content spam'],
      },
    ],
    controls: [
      {
        id: 'med-ctrl-1',
        title: { ar: 'سياسة الوسم والشفافية الصريحة (Labeling)', en: 'Mandatory Labeling & Provenance Transparency' },
        description: {
          ar: 'أفصح بوضوح للقارئ أو المشاهد متى أُنشئت الصورة أو الفيديو أو المقطع الصوتي بالذكاء الاصطناعي التوليدي، واعتمد معايير التوثيق الرقمي مثل C2PA.',
          en: 'Clearly disclose whenever visuals, audio, or editorial drafts rely on generative AI, adopting provenance standards like C2PA.',
        },
        steps: [
          { ar: '1. أضف وسمًا مرئيًا واضحًا مثل «صورة توضيحية مولدة بالذكاء الاصطناعي».', en: '1. Place a visible caption: "Illustrative image generated using AI."' },
          { ar: '2. امتنع تمامًا عن استخدام الصور المولدة كبديل عن التصوير الإخباري الميداني.', en: '2. Never substitute synthetic visuals for documentary news photography.' },
          { ar: '3. فعّل بيانات المصدر الرقمية (Content Credentials / C2PA) في أدوات التحرير.', en: '3. Preserve Content Credentials (C2PA) metadata across publishing workflows.' },
        ],
        practicalExample: {
          ar: 'في مقال عن مستقبل الطاقة، توضع صورة مفهومية مع تعليق أسفلها: «رسم توضيحي تخيلي مولد بالذكاء الاصطناعي — ليس صورة حقيقية».',
          en: 'On a future-energy article, captioning a concept graphic: "AI-generated conceptual illustration — not a real photograph."',
        },
        difficulty: 'beginner',
        keywords: ['وسم', 'شفافية', 'C2PA', 'labeling', 'transparency'],
      },
      {
        id: 'med-ctrl-2',
        title: { ar: 'التحرير البشري المزدوج والتحقق من الأرقام', en: 'Human Editorial Gatekeeping & Fact Verification' },
        description: {
          ar: 'لا يُنشر أي رقم أو اسم أو نسبة مئوية أو تصريح قبل مطابقته يدويًا مع مصدرين مستقلين موثوقين.',
          en: 'No statistic, name, percentage, or quote is published before manual verification against two independent primary sources.',
        },
        steps: [
          { ar: '1. استخرج كل الادعاءات الرقمية والوقائعية من المسودة في قائمة منفصلة.', en: '1. Extract every number, date, and factual claim from the draft into a check list.' },
          { ar: '2. راجع الحسابات المالية والنسب المئوية يدويًا باستخدام آلة حاسبة أو بيانات رسمية.', en: '2. Recalculate financial or statistical figures manually using official datasets.' },
          { ar: '3. اعتمد توقيع المحرر البشري المسؤول قبل الضغط على «نشر».', en: '3. Require final sign-off from a human editor before publishing.' },
        ],
        practicalExample: {
          ar: 'مراجعة مقالة اقتصادية بمطابقة أرقام التضخم وأسعار الفائدة مع بيان البنك المركزي الرسمي قبل النشر.',
          en: 'Verifying every inflation figure in an article directly against the central bank’s official bulletin before publication.',
        },
        difficulty: 'beginner',
        keywords: ['تحقق', 'تحرير', 'صحفي', 'أرقام', 'fact-check', 'editing'],
      },
      {
        id: 'med-ctrl-3',
        title: { ar: 'احترام حقوق المبدعين وتراخيص الصوت والصورة', en: 'Respecting Creator IP & Voice/Likeness Consent' },
        description: {
          ar: 'احصل على موافقة صريحة وتراخيص واضحة قبل استخدام صوت أو صورة أو أسلوب فني لأي شخص.',
          en: 'Obtain explicit written consent and proper licensing before reproducing any person’s voice, likeness, or signature art style.',
        },
        steps: [
          { ar: '1. تجنب توجيه مولدات الصور بأسماء فنانين أحياء لتقليد أعمالهم.', en: '1. Avoid prompting image generators with living artists’ names to copy their style.' },
          { ar: '2. اطلب موافقة خطية موثقة عند استنساخ صوت معلق أو ممثل لأي مشروع.', en: '2. Secure written consent and fair compensation for any voice synthesis project.' },
          { ar: '3. استخدم مكتبات وسائط مرخصة ومشروعة عند الحاجة لصور واقعية.', en: '3. Source documentary imagery from licensed archives and verified photographers.' },
        ],
        practicalExample: {
          ar: 'استخدام أصوات تعليق طبيعية مرخصة بدل استنساخ صوت إعلامي معروف في بودكاست تعريفي.',
          en: 'Using licensed voice talent instead of cloning a public figure’s voice for an explainer podcast.',
        },
        difficulty: 'intermediate',
        keywords: ['ملكية فكرية', 'ترخيص', 'صوت', 'licensing', 'consent'],
      },
      {
        id: 'med-ctrl-4',
        title: { ar: 'مراجعة التحيز التمثيلي وتوازن السرد الإعلامي', en: 'Editorial Bias Audit & Balanced Representation' },
        description: {
          ar: 'تفقد النصوص والصور المولدة لضمان خلوها من الصور النمطية الثقافية أو اللغوية أو الجندرية.',
          en: 'Audit generated text and visuals to eliminate cultural, linguistic, or demographic stereotypes.',
        },
        steps: [
          { ar: '1. افحص النصوص بحثًا عن التعميمات غير المبررة أو التحيز الثقافي.', en: '1. Review prose for unwarranted generalizations or cultural stereotyping.' },
          { ar: '2. نوّع مصادر الرأي والخبراء في التغطية الصحفية.', en: '2. Diversify human expert sources interviewed in the story.' },
          { ar: '3. تأكد من ملاءمة المصطلحات العربية الفصحى للسياق الثقافي المحلي.', en: '3. Ensure localized phrasing respects cultural accuracy and nuance.' },
        ],
        practicalExample: {
          ar: 'تعديل أوامر توليد الصور التوضيحية لمهن علمية لتمثيل تنوع واقعي بدل حصر المهنة في صورة نمطية واحدة.',
          en: 'Adjusting image prompts for scientific professions to reflect realistic diversity rather than narrow stereotypes.',
        },
        difficulty: 'advanced',
        keywords: ['تحيز', 'صور نمطية', 'تنوع', 'bias', 'representation'],
      },
    ],
    caseStudy: {
      title: { ar: 'دراسة حالة: تجربة CNET في المقالات المالية المولدة وأهمية التحرير البشري (2023)', en: 'Case Study: CNET’s AI Financial Articles & The Need for Human Editing (2023)' },
      summary: {
        ar: 'في نهاية عام 2022 ومطلع 2023، نشرت منصة CNET التقنية أكثر من سبعين مقالًا تعليميًا حول الموضوعات المالية باستخدام أداة ذكاء اصطناعي داخلية تحت توقيع عام غير بارز، بهدف تسريع إنتاج المحتوى التفسيري. سرعان ما كشفت مراجعات صحفية مستقلة من موقعي Futurism وThe Verge وجود أخطاء حسابية ومالية فادحة في تلك المقالات، مثل حساب عائد الفائدة المركبة بصورة خاطئة قد تضلل القراء في قراراتهم الادخارية، إضافةً إلى عبارات مكررة من مصادر أخرى. واضطرت إدارة الموقع إلى تعليق النشر الآلي مؤقتًا، وإصدار تصحيحات لأكثر من نصف المقالات المنشورة، ووضع سياسات تحريرية صريحة. الدرس المستفاد أن الأتمتة دون رقابة تحريرية دقيقة تدمر الثقة التي بنتها المؤسسات الإعلامية على مدى سنوات.',
        en: 'In late 2022 and early 2023, tech publisher CNET quietly published over 70 financial explainer articles drafted by an internal AI tool under a generic staff byline. Independent investigations by Futurism and The Verge uncovered severe factual and arithmetic errors—such as miscalculating compound interest returns—alongside unattributed phrasing. CNET was forced to pause its AI publishing experiment, issue corrections on dozens of articles, and establish strict editorial review policies. The lesson is unmistakable: automation without expert human editorial gatekeeping undermines decades of journalistic credibility.',
      },
      sourceName: { ar: 'بيان CNET التحريري الرسمي حول مراجعة المقالات المولدة (2023)', en: 'CNET Official Editorial Review on AI-Assisted Articles (2023)' },
      sourceUrl: 'https://www.cnet.com/tech/cnet-is-testing-an-ai-engine-heres-what-weve-learned-mistakes-and-all/',
    },
    faqs: [
      {
        id: 'med-faq-1',
        question: { ar: 'متى يجب أن أضع إشارة توضح أن الصورة أو الفيديو مولد بالذكاء الاصطناعي؟', en: 'When must I label an image or video as AI-generated?' },
        answer: {
          ar: 'في كل مرة قد يظن فيها المشاهد أنها صورة أو لقطة حقيقية، خصوصًا في الأخبار والتقارير التعليمية والمحتوى التوعوي، وهو ما تنص عليه أيضًا متطلبات الشفافية في قانون الذكاء الاصطناعي الأوروبي.',
          en: 'Whenever viewers could reasonably mistake synthetic media for an authentic photo or recording—especially in news, education, and public communication, consistent with EU AI Act transparency rules.',
        },
      },
      {
        id: 'med-faq-2',
        question: { ar: 'هل يحميني ذكر «تمت الكتابة بمساعدة الذكاء الاصطناعي» من مسؤولية الأخطاء؟', en: 'Does an "AI-assisted" disclaimer absolve a creator from factual errors?' },
        answer: {
          ar: 'لا؛ الإفصاح يوضح الأداة المستخدمة، لكن المسؤولية التحريرية والقانونية والأخلاقية عن دقة المعلومات تبقى كاملة على الناشر والمحرر.',
          en: 'No. Disclosure informs the audience of the tool used, while editorial, ethical, and legal responsibility for accuracy remains entirely with the human publisher.',
        },
      },
      {
        id: 'med-faq-3',
        question: { ar: 'ما هي تقنية C2PA في الإعلام الرقمي؟', en: 'What is C2PA in digital media?' },
        answer: {
          ar: 'هي معيار تقني مفتوح (Coalition for Content Provenance and Authenticity) يوثّق أصل الصورة أو الفيديو وتعديلات الذكاء الاصطناعي عبر بيانات وصفية مشفرة.',
          en: 'An open technical standard (Coalition for Content Provenance and Authenticity) embedding cryptographic provenance metadata showing a media file’s origin and AI edits.',
        },
      },
    ],
    goldenTip: {
      ar: 'ثقة الجمهور تُبنى بسنوات من الدقة وتُهدم بخبر واحد مولد لم تراجعه.',
      en: 'Audience trust takes years of accuracy to build and one unverified AI post to shatter.',
    },
    sources: [
      {
        title: { ar: 'تحالف مصدر المحتوى والأصالة C2PA', en: 'Coalition for Content Provenance and Authenticity (C2PA)' },
        publisher: { ar: 'C2PA.org', en: 'C2PA.org' },
        url: 'https://c2pa.org',
      },
      {
        title: { ar: 'مبادرة أصالة المحتوى Content Authenticity Initiative', en: 'Content Authenticity Initiative (CAI)' },
        publisher: { ar: 'ContentAuthenticity.org', en: 'ContentAuthenticity.org' },
        url: 'https://contentauthenticity.org',
      },
      {
        title: { ar: 'قانون الذكاء الاصطناعي الأوروبي — التزامات الشفافية للمحتوى التوليدي', en: 'EU AI Act (Regulation 2024/1689) — Transparency Rules' },
        publisher: { ar: 'EUR-Lex', en: 'EUR-Lex' },
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      },
    ],
    whenToUse: {
      appropriate: [
        { ar: 'تفريغ المقابلات الصوتية وفهرسة الملاحظات الصحفية.', en: 'Transcribing recorded interviews and indexing notes.' },
        { ar: 'ابتكار رسوم مفاهيمية موسومة بوضوح كصور توضيحية.', en: 'Creating conceptual graphics clearly labeled as AI illustrations.' },
        { ar: 'إنتاج ترجمات نصية (Subtitles) لزيادة إتاحة الفيديوهات.', en: 'Drafting accessibility subtitles and alt text after review.' },
      ],
      avoid: [
        { ar: 'نشر أخبار أو تحليلات مالية وطبية دون تدقيق صحفي.', en: 'Publishing unverified news, financial, or health advice.' },
        { ar: 'تقديم صور مولدة على أنها لقطات ميدانية حقيقية.', en: 'Passing off synthetic visuals as real photojournalism.' },
        { ar: 'استنساخ أصوات أو وجوه شخصيات دون موافقتهم الخطية.', en: 'Cloning voices or likenesses without written consent.' },
      ],
    },
    video: {
      title: { ar: 'فيديو توعوي: الصحافة وصناعة المحتوى الموثوق في عصر التوليد الآلي', en: 'Awareness Video: Credible Media & Transparent Content Creation' },
      durationLabel: '00:50',
      durationSeconds: 50,
      thumbnail: '/src/assets/images/sector_media_1796352292549.jpg',
      sourceLabel: { ar: 'معايير C2PA وأخلاقيات النشر', en: 'C2PA Provenance & Editorial Ethics' },
      sourceUrl: 'https://c2pa.org',
      summaryPoints: [
        { ar: 'وسم المحتوى المولد بالذكاء الاصطناعي يحمي ثقة الجمهور ويلتزم بالشفافية.', en: 'Labeling synthetic visuals protects public trust and transparency.' },
        { ar: 'المراجعة البشرية المزدوجة ضرورية للأرقام والحقائق قبل النشر.', en: 'Dual human fact-checking is mandatory for figures before publishing.' },
        { ar: 'احترام حقوق الملكية الفكرية ومنع استنساخ أصوات المبدعين دون إذن.', en: 'Respect creator IP and avoid unconsented voice or style cloning.' },
      ],
      transcript: {
        ar: 'يساعد الذكاء الاصطناعي صنّاع المحتوى والصحفيين في تفريغ الحوارات وتوليد المسودات والترجمات، لكن سرعة النشر لا يجب أن تسبق دقة التحقق. إذا نُشر خبر يحوي أرقامًا مغلوطة أو صورة مولدة دون وسم واضح، يفقد المتابع ثقته فورًا. القاعدة الذهبية في الإعلام المسؤول: دقّق كل حقيقة من مصدرين مستقلين، ضع علامة واضحة على أي صورة أو مقطع مولد بالذكاء الاصطناعي، واحترم حقوق المبدعين وأصواتهم.',
        en: 'AI assists journalists and creators with transcripts, outlines, and translations, yet publishing speed must never overtake verification. Publishing miscalculated numbers or unlabeled synthetic images destroys audience trust immediately. The golden rule of responsible media: verify every claim against two independent sources, clearly label any AI-generated visuals or audio, and respect creator rights and consent.',
      },
      subtitles: [
        { startSec: 0, endSec: 12, ar: 'الإعلام المسؤول يضع الدقة والمصداقية فوق سرعة النشر.', en: 'Responsible media puts accuracy and trust above publishing speed.' },
        { startSec: 12, endSec: 25, ar: 'لا تنشر أرقامًا أو تقارير مولدة دون مراجعة تحريرية كاملة.', en: 'Never publish AI-drafted figures without full editorial fact-checking.' },
        { startSec: 25, endSec: 38, ar: 'ضع وسمًا صريحًا على الصور التوضيحية المولدة بالذكاء الاصطناعي.', en: 'Clearly label synthetic illustrations so audiences are never misled.' },
        { startSec: 38, endSec: 50, ar: 'احترم حقوق المؤلفين ولا تستنسخ صوتًا أو أسلوبًا دون إذن.', en: 'Respect intellectual property and never clone voices without consent.' },
      ],
    },
  },

  // 4. كشف التزييف العميق (Deepfake Detection)
  {
    id: 'deepfake',
    name: { ar: 'كشف التزييف العميق', en: 'Deepfake Detection' },
    shortDesc: {
      ar: 'فهم تقنيات اصطناع الصوت والفيديو، ورصد العلامات التقنية والسياقية لحماية الأفراد والمؤسسات.',
      en: 'Understanding synthetic audio/video generation and spotting technical and contextual cues to protect individuals and organizations.',
    },
    image: '/src/assets/images/sector_deepfake_1796352292270.jpg',
    accentColor: '#0091EA',
    introParagraphs: [
      {
        ar: 'التزييف العميق (Deepfake) هو محتوى مرئي أو صوتي اصطناعي يُنشأ باستخدام نماذج التعلم العميق لاستبدال وجه شخص بآخر، أو تحريك شفتيه ليقول كلمات لم ينطق بها، أو استنساخ نبرة صوته بدقة مذهلة انطلاقًا من بضع ثوانٍ من التسجيل. وبينما تُستخدم تقنيات التركيب الرقمي أحيانًا في المؤثرات السينمائية أو الدبلجة المرخصة، فإن توظيفها الخبيث أصبح أداة خطيرة في الاحتيال المالي والابتزاز والتضليل السياسي والاجتماعي.',
        en: 'Deepfakes are synthetic video or audio clips produced by deep learning models to swap faces, manipulate lip movements, or clone someone’s voice from just a few seconds of audio. While synthesis has legitimate uses in cinema and licensed dubbing, malicious deployment has become a potent vector for financial fraud, extortion, and disinformation.',
      },
      {
        ar: 'ومع تطور جودة التوليد، لم تعد العين المجردة وحدها كافية دائمًا لكشف المقاطع المتقنة؛ بل بات الوعي الرقمي يجمع بين ثلاثة خطوط دفاع متكاملة: ملاحظة المؤشرات البصرية والسمعية الدقيقة، والتحقق السياقي والزمني عبر القنوات الرسمية والمستقلة، واعتماد أدوات ومعايير التوثيق التقنية مثل البصمات الرقمية C2PA. امتلاك هذه المهارات يحمي المستخدم والموظف من الوقوع ضحية فخاخ صوتية أو مرئية عاجلة.',
        en: 'As generation quality improves, the naked eye alone is no longer infallible. Modern digital resilience combines three layers: spotting subtle audiovisual artifacts, conducting contextual and out-of-band verification via independent channels, and leveraging cryptographic provenance standards such as C2PA.',
      },
    ],
    roles: [
      {
        id: 'df-role-1',
        title: { ar: 'كواشف التلاعب البصري والسمعي المدعومة بالتعلم العميق', en: 'AI-Assisted Forensic Artifact Detectors' },
        description: {
          ar: 'تحلل نماذج متخصصة التباين المجهري في إطارات الفيديو ونبضات الإضاءة والترددات الصوتية غير المسموعة لرصد التلاعب.',
          en: 'Forensic models inspect frame-level pixel inconsistencies, subtle skin-tone pulse cues, and spectral voice anomalies.',
        },
      },
      {
        id: 'df-role-2',
        title: { ar: 'المصادقة الرقمية وبصمة الأصل C2PA', en: 'Cryptographic Provenance & Watermarking' },
        description: {
          ar: 'تثبيت توقيع مشفر منذ لحظة التقاط الكاميرا الأصلية للتحقق من سلامة الملف وعدم تعديله اصطناعيًا.',
          en: 'Embeds tamper-evident cryptographic signatures at capture time to verify authentic media provenance.',
        },
      },
      {
        id: 'df-role-3',
        title: { ar: 'التدريب البشري التفاعلي على رصد التزييف', en: 'Interactive Human Discernment Training' },
        description: {
          ar: 'منصات علمية مثل Detect Fakes تدرب الأفراد على مقارنة الوجوه الحقيقية والمولدة لرفع حساسية الملاحظة.',
          en: 'Scientific platforms like Detect Fakes train humans to recognize subtle differences between real and synthetic faces.',
        },
      },
      {
        id: 'df-role-4',
        title: { ar: 'حماية المؤسسات المالية ومكالمات الفيديو الحساسة', en: 'Enterprise Video & Voice Call Verification' },
        description: {
          ar: 'أنظمة أمنية تتحقق من حيوية المتصل (Liveness Detection) لمنع انتحال هوية المديرين في المكالمات المباشرة.',
          en: 'Security gateways enforce liveness checks and multi-factor callbacks to block executive impersonation.',
        },
      },
      {
        id: 'df-role-5',
        title: { ar: 'الوسم الآلي للمحتوى الاصطناعي في المنصات', en: 'Platform-Level Synthetic Media Disclosure' },
        description: {
          ar: 'تحديد المقاطع المولدة وإظهار إشعار واضح للمستخدمين قبل تداولها لتقليل سرعة انتشار الشائعات.',
          en: 'Automated metadata flags notify viewers when uploaded media contains AI-generated elements.',
        },
      },
    ],
    risks: [
      {
        id: 'df-risk-1',
        title: { ar: 'الاحتيال المالي عبر انتحال صوت وصورة المديرين', en: 'Financial Fraud via Executive Voice & Video Impersonation' },
        description: {
          ar: 'يستخدم المحتالون تقنيات استنساخ الصوت والفيديو الحي لانتحال شخصية المدير المالي أو التنفيذي في مكالمات جماعية مزيفة، والضغط على الموظفين لتنفيذ تحويلات مالية عاجلة وسرية خارج الإجراءات المعتادة.',
          en: 'Fraudsters deploy real-time voice and video deepfakes to impersonate CFOs or executives in fabricated video meetings, pressuring employees into urgent, secret wire transfers.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'في مطلع عام 2024 في هونغ كونغ، تعرض فرع شركة الهندسة الدولية Arup لخسارة بلغت نحو 25.6 مليون دولار (200 مليون دولار هونغ كونغ) بعد أن خُدع موظف مالي بمكالمة فيديو جماعية كان جميع المشاركين فيها—بمن فيهم المدير المالي—نسخًا مزيفة بتقنية Deepfake.',
          en: 'In early 2024 in Hong Kong, engineering firm Arup lost roughly $25.6 million USD (HK$200M) after a finance worker joined a video call where every other participant—including the CFO—was an AI deepfake replica.',
        },
        exampleSource: { ar: 'تقرير CNN حول واقعة الاحتيال العميق ضد شركة Arup (2024)', en: 'CNN Report on Arup Deepfake Scam (2024)' },
        exampleUrl: 'https://edition.cnn.com/2024/05/16/tech/arup-deepfake-scam-loss-hong-kong-intl-hnk',
        potentialHarm: {
          ar: 'خسائر مالية فادحة للشركات والأفراد، وانهيار الثقة في قنوات التواصل الرقمية.',
          en: 'Catastrophic financial losses and breakdown of trust in remote video communications.',
        },
        difficulty: 'intermediate',
        keywords: ['تزييف عميق', 'احتيال', 'Arup', 'فيديو', 'صوت', 'deepfake', 'fraud'],
      },
      {
        id: 'df-risk-2',
        title: { ar: 'الابتزاز الشخصي وتشويه السمعة', en: 'Personal Extortion & Non-Consensual Synthetic Media' },
        description: {
          ar: 'استغلال صور الأفراد المنشورة علنًا على شبكات التواصل لتركيب مقاطع ملفقة بهدف الابتزاز المالي أو الإساءة النفسية والاجتماعية، وهو ما يفرض ضرورة حماية الصور الشخصية وتقليل مشاركتها للعامة.',
          en: 'Exploiting publicly posted photos to synthesize fabricated clips for blackmail or defamation, underscoring why personal photo privacy settings matter.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: يتلقى طالب جامعي مقطعًا صوتيًا مفبركًا بصوته المنسوخ من فيديوهاته العامة يهدده المبتز بنشره ما لم يدفع مبلغًا ماليًا؛ وبفضل التوعية، يبلغ الجهات المختصة ولا يرضخ.',
          en: 'Illustrative scenario: A student receives a fabricated audio threat cloned from public social clips demanding ransom; informed by awareness training, they preserve evidence and report it.',
        },
        potentialHarm: {
          ar: 'أذى نفسي واجتماعي جسيم وخسارة مالية عند الرضوخ للابتزاز.',
          en: 'Severe psychological and social harm plus financial loss if victims pay extortionists.',
        },
        difficulty: 'beginner',
        keywords: ['ابتزاز', 'تشويه سمعة', 'صور شخصية', 'extortion', 'privacy'],
      },
      {
        id: 'df-risk-3',
        title: { ar: 'التضليل الإعلامي وهندسة الرأي العام', en: 'Disinformation & Public Opinion Manipulation' },
        description: {
          ar: 'فبركة تصريحات مصورة لشخصيات عامة أو مسؤولين في أوقات الأزمات أو الانتخابات لإحداث بلبلة اقتصادية أو سياسية قبل أن يتمكن المدققون من نفي المقطع رسميًا.',
          en: 'Fabricating video statements by public officials during crises or elections to trigger panic or polarization before fact-checkers can debunk the clip.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: انتشار مقطع قصير معدّل لمسؤول يعلن تعطيل الدراسة أو ارتفاعًا مفاجئًا في الأسعار، مما يدفع الجمهور للتصرف وفق معلومة مختلقة.',
          en: 'Illustrative scenario: A manipulated 15-second clip falsely shows an official announcing sudden closures, sparking public confusion before official denial.',
        },
        potentialHarm: {
          ar: 'اضطراب مجتمعي وتقويض الثقة في المصادر الرسمية والحقائق الموثقة.',
          en: 'Social disruption and erosion of trust in genuine institutional announcements.',
        },
        difficulty: 'intermediate',
        keywords: ['تضليل', 'إشاعات', 'أخبار كاذبة', 'disinformation', 'fake news'],
      },
      {
        id: 'df-risk-4',
        title: { ar: 'ظاهرة «عائد الكذاب» (Liar’s Dividend)', en: 'The Liar’s Dividend (Denying Real Evidence)' },
        description: {
          ar: 'مع انتشار الوعي بوجود التزييف العميق دون أدوات تحقق موثوقة، قد يدّعي المخطئون أن تسجيلات حقيقية تدينهم هي مجرد مقاطع «تزييف عميق»، مما يصعّب إثبات الحقيقة في الفضاء العام.',
          en: 'Widespread awareness of deepfakes can ironically let wrongdoers dismiss authentic incriminating recordings as "fake AI", complicating public accountability.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'ناقشت الأبحاث الأكاديمية والقانونية هذه الظاهرة تحت مصطلح «عائد الكذاب»، وأوصى الاتحاد الأوروبي في قانون AI Act 2024 بضرورة وسم المحتوى المولد وتوثيق الأصل لحماية الأدلة الحقيقية.',
          en: 'Legal scholars identify this as the "Liar’s Dividend"; the EU AI Act (2024) addresses it by pairing deepfake labeling with authentic provenance mechanisms.',
        },
        exampleSource: { ar: 'قانون الذكاء الاصطناعي الأوروبي EU AI Act 2024', en: 'EU AI Act Regulation (EU) 2024/1689' },
        exampleUrl: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
        potentialHarm: {
          ar: 'التشكيك في الأدلة الحقيقية وإضعاف المساءلة العامة والقانونية.',
          en: 'Undermining authentic evidence and weakening public accountability.',
        },
        difficulty: 'advanced',
        keywords: ['عائد الكذاب', 'أدلة', 'موثوقية', 'liar dividend', 'provenance'],
      },
    ],
    controls: [
      {
        id: 'df-ctrl-1',
        title: { ar: 'الفحص البصري والسمعي المتأني (مؤشرات الخلل)', en: 'Technical Visual & Audio Inspection' },
        description: {
          ar: 'راقب التفاصيل الدقيقة في الإضاءة وحواف الوجه وتزامن الشفاه وجودة الصوت قبل تصديق أي مقطع حساس.',
          en: 'Inspect lighting consistency, facial edges, lip-sync, and vocal cadence before trusting sensitive clips.',
        },
        steps: [
          { ar: '1. أبطئ سرعة الفيديو وراقب حواف الوجه والشعر والنظارات والأسنان أثناء الالتفات.', en: '1. Slow playback down and watch face boundaries, hair, glasses, and teeth during head turns.' },
          { ar: '2. قارن اتجاه الإضاءة والظلال على الوجه مع بقية المشهد والخلفية.', en: '2. Compare lighting direction and shadows on the face against the background.' },
          { ar: '3. استمع لوتيرة التنفس وتناغم النبرة العاطفية مع حركة الوجه.', en: '3. Listen for unnatural breathing pauses or flat emotional cadence mismatched with expressions.' },
        ],
        practicalExample: {
          ar: 'الطلب من المتصل في مكالمة فيديو مشبوهة تحريك يده أمام وجهه أو الالتفات بزاوية جانبية لرؤية ثبات الصورة.',
          en: 'Asking a suspicious video caller to wave a hand across their face or turn sideways to expose real-time rendering glitches.',
        },
        difficulty: 'beginner',
        keywords: ['فحص بصري', 'إضاءة', 'حواف', 'شفاه', 'visual cues', 'lip-sync'],
      },
      {
        id: 'df-ctrl-2',
        title: { ar: 'التحقق عبر القناة البديلة (Out-of-Band Callback)', en: 'Out-of-Band Callback Verification' },
        description: {
          ar: 'لا تنفذ أي طلب مالي أو استثنائي بناءً على مكالمة صوتية أو مرئية وحدها؛ أغلق وتواصل عبر رقم موثق مسجل مسبقًا.',
          en: 'Never execute financial transfers or sensitive requests from a call alone; hang up and verify via a pre-registered trusted channel.',
        },
        steps: [
          { ar: '1. توقف فورًا عند وجود نبرة استعجال وسرية وضغط نفسي.', en: '1. Pause immediately whenever a caller insists on urgency and secrecy.' },
          { ar: '2. أغلق المكالمة ولا تستخدم أي رقم أو رابط أرسله المتصل.', en: '2. End the call and ignore any callback number or link provided in that message.' },
          { ar: '3. اتصل بالزميل أو المسؤول أو البنك عبر الرقم الرسمي المسجل لديك مسبقًا.', en: '3. Contact the person or institution using a previously verified official phone number.' },
        ],
        practicalExample: {
          ar: 'اعتماد كلمة تحقق أسرية أو مؤسسية أو إجراء توقيع مزدوج قبل الموافقة على أي تحويل مالي استثنائي.',
          en: 'Establishing a family passphrase or mandatory dual-person sign-off before approving any unusual financial wire.',
        },
        difficulty: 'beginner',
        keywords: ['تحقق', 'مكالمة', 'تحويل مالي', 'callback', 'verification'],
      },
      {
        id: 'df-ctrl-3',
        title: { ar: 'التحقق السياقي والبحث العكسي عن المصدر', en: 'Contextual Triangulation & Reverse Search' },
        description: {
          ar: 'ابحث عن الحدث في وكالات الأنباء والموقع الرسمي للجهة قبل إعادة النشر، وتحقّق من تاريخ التقاط المقطع.',
          en: 'Search official agencies and institutional channels before sharing, and verify original upload dates.',
        },
        steps: [
          { ar: '1. خذ لقطة شاشة من الفيديو ونفّذ بحثًا عكسيًا للتحقق إن كان المقطع قديمًا ومعادًا بدبلجة جديدة.', en: '1. Capture a keyframe and run a reverse image search to see if old footage was re-dubbed.' },
          { ar: '2. راجع الحسابات الرسمية الموثقة للشخصية أو المؤسسة المذكورة.', en: '2. Check the official verified channels of the speaker or organization.' },
          { ar: '3. امتنع عن إعادة النشر تمامًا ما لم يؤكد الخبر مصدر موثوق.', en: '3. Refuse to share or forward unconfirmed viral clips.' },
        ],
        practicalExample: {
          ar: 'تحديد أن خطابًا متداولًا هو في الأصل مقابلة قديمة من عام 2019 تم تركيب صوت جديد عليها.',
          en: 'Discovering via frame search that a viral speech clip is actually a 2019 interview re-dubbed with synthetic audio.',
        },
        difficulty: 'intermediate',
        keywords: ['بحث عكسي', 'سياق', 'مصدر رسمي', 'reverse search', 'triangulation'],
      },
      {
        id: 'df-ctrl-4',
        title: { ar: 'تطبيق معايير الأصالة وحماية الخصوصية البصرية', en: 'Media Provenance Standards & Personal Photo Hygiene' },
        description: {
          ar: 'تقليل نشر المقاطع الصوتية والصور عالية الدقة للعامة، والاعتماد على المنصات الداعمة لمعايير توثيق المحتوى C2PA.',
          en: 'Limit public exposure of high-resolution personal voice/face clips and favor C2PA-compliant verification tools.',
        },
        steps: [
          { ar: '1. اضبط خصوصية حساباتك الشخصية لتقييد الوصول لصورك وفيديوهاتك.', en: '1. Tighten social privacy settings to restrict public scraping of personal photos and voice notes.' },
          { ar: '2. تدرّب دوريًا على أمثلة علمية في مختبرات مثل Detect Fakes.', en: '2. Practice discernment regularly on research benchmarks like Detect Fakes.' },
          { ar: '3. استخدم أدوات التحقق من بيانات C2PA للمواد الإخبارية والوثائقية.', en: '3. Inspect C2PA content credentials for news and documentary assets.' },
        ],
        practicalExample: {
          ar: 'تفعيل خصوصية «الأصدقاء فقط» على الصور العائلية، وفحص الوسائط المشبوهة عبر مبادرة أصالة المحتوى.',
          en: 'Setting family photo albums to "Friends Only" and inspecting questionable media via Content Authenticity tools.',
        },
        difficulty: 'advanced',
        keywords: ['خصوصية الصور', 'C2PA', 'Detect Fakes', 'provenance'],
      },
    ],
    caseStudy: {
      title: { ar: 'دراسة حالة: واقعة احتيال التزييف العميق الجماعي ضد شركة Arup (2024)', en: 'Case Study: The Arup Multi-Person Deepfake Video Call Scam (2024)' },
      summary: {
        ar: 'في فبراير 2024، كشفت شرطة هونغ كونغ عن عملية احتيال متطورة استهدفت فرع شركة التصميم والهندسة الدولية Arup. بدأت الحادثة برسالة بريدية توحي بأنها من المدير المالي في بريطانيا تطلب تحويلًا سريًا، وعندما ارتاب الموظف في الأمر، دعاه المحتالون إلى اجتماع فيديو مباشر. داخل المكالمة، شاهد الموظف وجوهًا وأصواتًا مطابقة تمامًا للمدير المالي وزملاء يعرفهم، فتبددت شكوكه وقام بتنفيذ 15 تحويلًا بنكيًا بلغت قيمتها نحو 25.6 مليون دولار أمريكي قبل أن يكتشف عند مراجعة المقر الرئيسي أن الاجتماع بأكمله كان محاكاة Deepfake. الدرس المستفاد أن العين والأذن لم تعودا كافيتين في المكالمات المباشرة، وأن التحقق عبر قناة مستقلة (Callback) وتعدد الموافقات المالية ضرورة حتمية.',
        en: 'In February 2024, Hong Kong police disclosed a sophisticated fraud targeting multinational engineering firm Arup. After receiving a suspicious email from someone posing as the UK-based CFO requesting a confidential transfer, a finance worker was invited to a live group video call. Seeing and hearing replicas matching the CFO and familiar colleagues, the employee authorized 15 transfers totaling ~$25.6 million USD—only later learning from headquarters that every participant on the call was a deepfake. The lesson is decisive: audiovisual familiarity is no longer authentication; out-of-band callbacks and multi-party financial controls are indispensable.',
      },
      sourceName: { ar: 'تقرير CNN المفصّل حول واقعة شركة Arup في هونغ كونغ (2024)', en: 'CNN Detailed Report on Arup Hong Kong Deepfake Fraud (2024)' },
      sourceUrl: 'https://edition.cnn.com/2024/05/16/tech/arup-deepfake-scam-loss-hong-kong-intl-hnk',
    },
    faqs: [
      {
        id: 'df-faq-1',
        question: { ar: 'هل تكفي ملاحظة حركة الرمش بالعين لكشف التزييف العميق اليوم؟', en: 'Is checking eye blinking still enough to detect deepfakes today?' },
        answer: {
          ar: 'لا؛ كانت قلة الرمش علامة في الأجيال الأولى عام 2018، أما النماذج الحديثة فتحاكي الرمش بدقة؛ لذا نعتمد على مزيج من فحص الإضاءة والشفاه والسياق والمصدر الرسمي.',
          en: 'No. Lack of blinking was an artifact in 2018-era models; modern generators mimic blinking naturally, so combine lighting/sync checks with source and callback verification.',
        },
      },
      {
        id: 'df-faq-2',
        question: { ar: 'كم ثانية من صوتي تكفي لاستنساخ نبرتي؟', en: 'How many seconds of my voice can be enough to clone it?' },
        answer: {
          ar: 'بعض النماذج الحديثة تستطيع تقليد نبرة الصوت من مقاطع قصيرة جدًا تتراوح بين 5 و15 ثانية واضحة؛ لذا لا تشارك تسجيلاتك عشوائيًا وحذر أسرتك من الطلبات الهاتفية العاجلة.',
          en: 'Some modern voice models can approximate vocal timbre from just 5–15 seconds of clear audio, making family verification codes and callback habits vital.',
        },
      },
      {
        id: 'df-faq-3',
        question: { ar: 'ما أفضل إجراء عند الاشتباه في مكالمة فيديو من مدير أو قريب يطلب مالًا؟', en: 'What should I do if a video call from a manager or relative urgently asks for money?' },
        answer: {
          ar: 'أنهِ المكالمة بلطف واتصل به فورًا على رقمه المسجل مسبقًا أو تواصل معه عبر قناة أخرى مستقلة قبل تحويل أي مبلغ.',
          en: 'End the call and immediately contact them via a previously saved phone number or separate trusted channel before sending anything.',
        },
      },
    ],
    goldenTip: {
      ar: 'لا تحوّل مالًا ولا تنشر مقطعًا صادمًا قبل التحقق عبر قناة ثانية مستقلة.',
      en: 'Never transfer money or share a shocking clip before verifying through an independent second channel.',
    },
    sources: [
      {
        title: { ar: 'مختبر اكتشاف التزييف العميق Detect Fakes', en: 'Detect Fakes Research Lab (Northwestern / MIT Media Lab)' },
        publisher: { ar: 'Detect Fakes', en: 'Detect Fakes' },
        url: 'https://detectfakes.kellogg.northwestern.edu/',
      },
      {
        title: { ar: 'تحالف أصالة المحتوى C2PA', en: 'Coalition for Content Provenance and Authenticity (C2PA)' },
        publisher: { ar: 'C2PA', en: 'C2PA' },
        url: 'https://c2pa.org',
      },
      {
        title: { ar: 'إطار عمل إدارة مخاطر الذكاء الاصطناعي NIST AI RMF', en: 'NIST AI Risk Management Framework' },
        publisher: { ar: 'المعهد الوطني للمعايير والتكنولوجيا NIST', en: 'NIST' },
        url: 'https://www.nist.gov/itl/ai-risk-management-framework',
      },
    ],
    whenToUse: {
      appropriate: [
        { ar: 'الاستعانة بأدوات الفحص الجنائي الرقمي لمساعدة المحققين والصحفيين.', en: 'Using forensic detection tools to assist journalists and security teams.' },
        { ar: 'استخدام الدبلجة الاصطناعية في المشاريع التعليمية بإذن المالك ووسم صريح.', en: 'Authorized dubbing for education with explicit consent and labeling.' },
        { ar: 'التدريب على التمييز البصري عبر منصات بحثية موثوقة.', en: 'Practicing visual verification on academic benchmarks.' },
      ],
      avoid: [
        { ar: 'استنساخ صوت أو وجه أي شخص دون موافقته الصريحة.', en: 'Cloning anyone’s voice or face without explicit consent.' },
        { ar: 'الاعتماد على كاشف آلي واحد كدليل قطعي دون تحقق سياقي.', en: 'Relying on a single automated detector without contextual verification.' },
        { ar: 'تداول مقاطع مشبوهة قبل مراجعة المصادر الرسمية.', en: 'Forwarding unverified viral clips prior to official confirmation.' },
      ],
    },
    video: {
      title: { ar: 'فيديو توعوي: كيف تكشف التزييف العميق وتحمي نفسك من الاحتيال الصوتي والمرئي؟', en: 'Awareness Video: Spotting Deepfakes & Preventing Voice/Video Fraud' },
      durationLabel: '00:50',
      durationSeconds: 50,
      thumbnail: '/src/assets/images/sector_deepfake_1796352292270.jpg',
      sourceLabel: { ar: 'مشروع Detect Fakes ومعايير C2PA', en: 'Detect Fakes & C2PA' },
      sourceUrl: 'https://detectfakes.kellogg.northwestern.edu/',
      summaryPoints: [
        { ar: 'افحص تناسق الإضاءة وحواف الوجه وتزامن الشفاه عند الشك.', en: 'Inspect lighting consistency, facial boundaries, and lip-sync.' },
        { ar: 'استخدم قاعدة الاتصال العكسي (Callback) عند أي طلب مالي عاجل.', en: 'Apply out-of-band callback verification for any urgent financial request.' },
        { ar: 'تحقق من الخبر عبر البحث العكسي والقنوات الرسمية قبل المشاركة.', en: 'Cross-check viral clips via reverse search and official sources.' },
      ],
      transcript: {
        ar: 'تستطيع تقنيات التزييف العميق اليوم تقليد الوجه والصوت بدقة مقلقة، وقد استُخدمت فعلًا في عمليات احتيال بملايين الدولارات عبر مكالمات فيديو مزيفة. لحماية نفسك وعائلتك ومؤسستك، راقب الإضاءة وحواف الوجه ونبرة الصوت المتقطعة، لكن الأهم هو السلوك الواعي: لا تثق في طلب مالي عاجل عبر مكالمة وحدها، بل أغلق واتصل بالرقم المعروف مسبقًا، وتحقق من كل مقطع صادم في الوكالات الرسمية قبل إعادة نشره.',
        en: 'Modern deepfake models replicate faces and voices with unsettling realism, enabling multi-million-dollar fraud via fabricated video calls. To protect yourself and your organization, look closely at lighting, facial edges, and flat vocal cadence—but above all, rely on safe habits: never act on an urgent payment call alone; hang up and verify via a known number, and confirm shocking clips with official agencies before sharing.',
      },
      subtitles: [
        { startSec: 0, endSec: 12, ar: 'التزييف العميق يستطيع محاكاة الوجوه والأصوات خلال مكالمات مباشرة.', en: 'Deepfakes can now simulate faces and voices in live calls.' },
        { startSec: 12, endSec: 25, ar: 'راقب حواف الوجه، تزامن الشفاه، واتجاه الظلال والإضاءة.', en: 'Inspect facial edges, lip-sync, and shadow lighting consistency.' },
        { startSec: 25, endSec: 38, ar: 'عند أي طلب مالي عاجل: أغلق المكالمة وتحقق عبر رقم موثق مسجل مسبقًا.', en: 'For urgent money requests: hang up and call back on a saved trusted number.' },
        { startSec: 38, endSec: 50, ar: 'تحقق من السياق والمصدر الرسمي قبل تصديق أو نشر أي مقطع.', en: 'Verify context and official sources before believing or sharing any clip.' },
      ],
    },
  },

  // 5. الأمن السيبراني (Cybersecurity)
  {
    id: 'cybersecurity',
    name: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
    shortDesc: {
      ar: 'مواجهة التصيد الذكي، وهجمات حقن الأوامر، وثغرات الأكواد المولدة وفق معايير OWASP وNIST.',
      en: 'Defending against AI-crafted phishing, prompt injection, and insecure generated code using OWASP & NIST standards.',
    },
    image: '/src/assets/images/sector_cyber_privacy_1796352292509.jpg',
    accentColor: '#0D47A1',
    introParagraphs: [
      {
        ar: 'يلعب الذكاء الاصطناعي دورًا مزدوجًا في مجال الأمن السيبراني؛ فمن جهة الدفاع، يساعد فرق الأمن على رصد الأنماط الشاذة في حركة الشبكات، وتصفية البرمجيات الخبيثة، وتسريع تحليل سجلات الحوادث واكتشاف الثغرات قبل استغلالها. ومن جهة الهجوم، استغل المخترقون الأدوات التوليدية لصياغة رسائل تصيد احتيالي فائقة الإقناع خالية من الأخطاء اللغوية، وتوليد نصوص خبيثة ومكالمات هندسة اجتماعية موجهة بدقة.',
        en: 'Artificial intelligence plays a dual role in cybersecurity. Defensively, it helps security teams detect anomalous network traffic, triage malware, and accelerate incident log analysis. Offensively, threat actors abuse generative tools to craft grammatically flawless spear-phishing campaigns, automate exploit scripts, and stage persuasive social engineering.',
      },
      {
        ar: 'إضافةً إلى ذلك، خلقت تطبيقات النماذج اللغوية نفسها سطح هجوم جديدًا يستدعي وعي المطورين والمستخدمين؛ مثل هجمات حقن الأوامر (Prompt Injection) التي تخدع المساعد الذكي لتجاوز تعليماته أو تسريب بيانات، والاعتماد غير المدقق على شيفرات برمجية مولدة قد تحتوي على ثغرات أمنية أو مكتبات وهمية (Package Hallucination). لذلك تُعد معايير مثل OWASP Top 10 for LLM Applications وإطار عمل NIST حجر الأساس للأمان الرقمي الحديث.',
        en: 'Furthermore, LLM-powered applications introduce a new attack surface requiring vigilance from both developers and users—including Prompt Injection, sensitive data leakage, and insecure AI-generated code or hallucinated package names. Frameworks like OWASP Top 10 for LLM Applications and the NIST AI RMF provide essential defensive baselines.',
      },
    ],
    roles: [
      {
        id: 'cyb-role-1',
        title: { ar: 'كشف الشذوذ الشبكي والتنبيه المبكر للاختراقات', en: 'Network Anomaly Detection & Early Intrusion Triage' },
        description: {
          ar: 'تحليل ملايين السجلات لحظيًا لتمييز محاولات الدخول غير الاعتيادية أو تسرب البيانات في الشبكات الكبيرة.',
          en: 'Analyzes high-volume telemetry to flag unusual login patterns or potential data exfiltration early.',
        },
      },
      {
        id: 'cyb-role-2',
        title: { ar: 'تسريع مراجعة الثغرات واقتراح إصلاحات أولية', en: 'Vulnerability Triage & Remediation Suggestions' },
        description: {
          ar: 'مساعدة المطورين في شرح أسباب الثغرات مثل SQL Injection واقتراح أنماط كتابة آمنة بعد المراجعة البشرية.',
          en: 'Helps developers understand security flaws such as SQL Injection and draft parameterized fixes for human review.',
        },
      },
      {
        id: 'cyb-role-3',
        title: { ar: 'مكافحة التصيد الاحتيالي وتصفية البريد الضار', en: 'Automated Phishing Filtering & Threat Intelligence' },
        description: {
          ar: 'تصنيف الرسائل والروابط المشبوهة وتحليل أنماط الهندسة الاجتماعية لحماية صناديق بريد المؤسسات.',
          en: 'Classifies suspicious emails and links to shield institutional inboxes from social engineering.',
        },
      },
      {
        id: 'cyb-role-4',
        title: { ar: 'محاكاة سيناريوهات الاختبار الأمني (Red Teaming)', en: 'Security Testing & Red-Teaming Simulations' },
        description: {
          ar: 'اختبار صلابة الأنظمة الذكية ضد محاولات كسر القيود أو استخراج البيانات الحساسة قبل إطلاقها للجمهور.',
          en: 'Probes AI applications for prompt injection and data-leakage weaknesses prior to public deployment.',
        },
      },
      {
        id: 'cyb-role-5',
        title: { ar: 'توليد مواد تدريبية لرفع الوعي الأمني للموظفين', en: 'Security Awareness Scenario Training' },
        description: {
          ar: 'تصميم تدريبات تفاعلية تعرف الموظفين والطلاب بأساليب الاحتيال الحديثة.',
          en: 'Designs practical exercises teaching staff and students to spot modern phishing tactics.',
        },
      },
    ],
    risks: [
      {
        id: 'cyb-risk-1',
        title: { ar: 'هجمات حقن الأوامر (Prompt Injection)', en: 'Prompt Injection Attacks (OWASP LLM01)' },
        description: {
          ar: 'إخفاء تعليمات خبيثة داخل صفحة ويب أو ملف مستند يقرأه المساعد الذكي، فينحرف عن مهمته الأصلية وينفذ أوامر المهاجم مثل تسريب سياق المحادثة أو توجيه المستخدم إلى رابط تصيد.',
          en: 'Hiding malicious instructions inside webpages or documents read by an AI assistant, hijacking its behavior to exfiltrate context or steer users to phishing links.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'صنّف مشروع OWASP العالمي للأمن السيبراني هجمات «حقن الأوامر» (LLM01: Prompt Injection) باعتبارها التهديد رقم 1 في قائمة أخطر 10 ثغرات لتطبيقات النماذج اللغوية الكبيرة.',
          en: 'OWASP’s global GenAI Security Project ranks Prompt Injection (LLM01) as the #1 critical vulnerability in the Top 10 for LLM Applications.',
        },
        exampleSource: { ar: 'قائمة OWASP Top 10 لتطبيقات النماذج اللغوية الكبيرة', en: 'OWASP Top 10 for LLM Applications' },
        exampleUrl: 'https://genai.owasp.org/llm-top-10/',
        potentialHarm: {
          ar: 'تجاوز الضوابط الأمنية للتطبيق، وتسريب بيانات الجلسة، وتنفيذ إجراءات غير مصرح بها.',
          en: 'Bypassing application guardrails, leaking session data, and executing unauthorized actions.',
        },
        difficulty: 'advanced',
        keywords: ['حقن الأوامر', 'OWASP', 'Prompt Injection', 'ثغرات', 'أمن'],
      },
      {
        id: 'cyb-risk-2',
        title: { ar: 'رسائل التصيد والهندسة الاجتماعية فائقة الإقناع', en: 'Hyper-Realistic AI-Crafted Phishing' },
        description: {
          ar: 'كانت رسائل الاحتيال قديمًا تُكشف بسهولة بسبب ركاكة اللغة والأخطاء الإملائية؛ أما اليوم فتصوغ الأدوات التوليدية رسائل بلغة عربية أو إنجليزية سليمة ومخصصة لاهتمامات الضحية ووظيفته لإقناعه بتسليم كلمة المرور.',
          en: 'Phishing used to betray itself through broken grammar. Today generative AI produces fluent, context-tailored lures in any language to harvest credentials.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: يتلقى طالب رسالة بريدية بلغة أكاديمية متقنة باسم شؤون الطلاب تطلب تحديث كلمة المرور خلال ساعتين عبر رابط شبيه بموقع الجامعة، فتسرق الصفحة المزيفة بيانات حسابه.',
          en: 'Illustrative scenario: A student receives a grammatically flawless email posing as Academic Affairs urging a 2-hour password reset via a lookalike portal.',
        },
        potentialHarm: {
          ar: 'سرقة الحسابات الجامعية والمصرفية والوصول غير المشروع لأنظمة المؤسسة.',
          en: 'Account takeover, financial theft, and unauthorized access to campus or corporate networks.',
        },
        difficulty: 'beginner',
        keywords: ['تصيد', 'بريد', 'هندسة اجتماعية', 'كلمة مرور', 'phishing', 'social engineering'],
      },
      {
        id: 'cyb-risk-3',
        title: { ar: 'ثغرات الأكواد المولدة والمكتبات البرمجية الوهمية', en: 'Insecure AI-Generated Code & Hallucinated Packages' },
        description: {
          ar: 'نسخ الشيفرات البرمجية التي تنتجها النماذج دون مراجعة أمنية قد يدخل ثغرات خطيرة مثل غياب التحقق من المدخلات أو تخزين كلمات المرور بشكل مكشوف، أو قد يقترح النموذج تثبيت حزمة برمجية غير موجودة يستغلها المهاجمون (Slopsquatting).',
          en: 'Pasting AI-written code without security review can introduce SQL injection, hardcoded secrets, or hallucinated package names that attackers register maliciously.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'وثقت تقارير OWASP وإطار NIST مخاطر سلاسل الإمداد البرمجية (Supply Chain) الناتجة عن تثبيت مكتبات يقترحها الذكاء الاصطناعي أو استخدام شيفرات دون فحص أمني.',
          en: 'OWASP LLM Top 10 and NIST AI RMF document software supply-chain vulnerabilities arising from unvetted AI-suggested dependencies and insecure code patterns.',
        },
        exampleSource: { ar: 'مشروع OWASP GenAI Security', en: 'OWASP GenAI Security Project' },
        exampleUrl: 'https://genai.owasp.org/llm-top-10/',
        potentialHarm: {
          ar: 'اختراق المواقع والتطبيقات، وتثبيت برمجيات خبيثة داخل بيئة التطوير.',
          en: 'Application compromise and malware installation inside developer environments.',
        },
        difficulty: 'intermediate',
        keywords: ['كود غير آمن', 'ثغرات برمجية', 'مكتبات', 'code security', 'supply chain'],
      },
      {
        id: 'cyb-risk-4',
        title: { ar: 'الاعتماد المفرط وإدخال بيانات حساسة في أدوات التطوير', en: 'Leaking API Keys & Credentials in Coding Prompts' },
        description: {
          ar: 'عند طلب مساعدة نموذج عام في تصحيح خطأ برمجي، قد يلصق المطور ملف الإعدادات كاملًا متضمنًا مفاتيح API السرية أو كلمات مرور قواعد البيانات، مما يكرر خطأً أمنيًا شائعًا يعرّض البنية التحتية للخطر.',
          en: 'When debugging errors, developers sometimes paste config files containing live API keys or database credentials into public chatbots, risking infrastructure compromise.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: ينسخ مبرمج مبتدئ رسالة خطأ مع ملف .env الحقيقي إلى أداة دردشة عامة، فيعرض مفتاح قاعدة البيانات والرموز السرية لخوادم خارجية.',
          en: 'Illustrative scenario: A junior developer pastes a stack trace alongside a live .env file into a public chatbot, exposing secret API tokens.',
        },
        potentialHarm: {
          ar: 'استغلال المفاتيح المسربة للوصول لقواعد البيانات أو استهلاك الحصص المدفوعة.',
          en: 'Unauthorized database access and costly abuse of leaked service keys.',
        },
        difficulty: 'beginner',
        keywords: ['مفاتيح API', 'كلمات مرور', 'تسريب كود', 'secrets', 'credentials'],
      },
    ],
    controls: [
      {
        id: 'cyb-ctrl-1',
        title: { ar: 'تفعيل المصادقة الثنائية (MFA) وفحص الروابط', en: 'Enforce MFA & Independent Link Verification' },
        description: {
          ar: 'لا تحكم على صدق البريد الإلكتروني من سلامة لغته؛ تحقق دائمًا من نطاق المرسل واستخدم المصادقة متعددة العوامل.',
          en: 'Never judge an email’s legitimacy by fluent prose; inspect sender domains and enforce multi-factor authentication.',
        },
        steps: [
          { ar: '1. فعّل المصادقة الثنائية (MFA / Authenticator) على البريد والحسابات الجامعية والبنكية.', en: '1. Enable app-based MFA across email, academic, and banking accounts.' },
          { ar: '2. عند تلقي طلب عاجل، افتح موقع الخدمة من المفضلة لا من الرابط المرسل.', en: '2. For urgent notices, navigate directly via bookmarks rather than clicking email links.' },
          { ar: '3. استخدم كلمات مرور فريدة وطويلة لكل حساب عبر مدير كلمات مرور موثوق.', en: '3. Use unique strong passwords per account via a reputable password manager.' },
        ],
        practicalExample: {
          ar: 'بدل الضغط على رابط «تحديث كلمة مرور الجامعة» في البريد، اكتب عنوان البوابة الجامعية يدويًا في المتصفح وتأكد من وجود إشعار فعلي.',
          en: 'Instead of clicking a "University Password Reset" email link, type the official portal URL manually to check for alerts.',
        },
        difficulty: 'beginner',
        keywords: ['MFA', 'تصيد', 'روابط', 'كلمة مرور', 'authentication'],
      },
      {
        id: 'cyb-ctrl-2',
        title: { ar: 'تطهير المدخلات وعزل مفاتيح الأسرار قبل البرمجة', en: 'Secret Redaction & Input Sanitization' },
        description: {
          ar: 'أزل أي مفاتيح API أو عناوين IP خاصة أو كلمات مرور قبل لصق أي جزء من الكود في أي أداة مساعدة.',
          en: 'Strip all API keys, internal URLs, and credentials before pasting code snippets into any assistant.',
        },
        steps: [
          { ar: '1. استبدل المفاتيح السرية بقيم وهمية مثل YOUR_API_KEY قبل طلب المساعدة.', en: '1. Replace secret tokens with placeholders like YOUR_API_KEY before prompting.' },
          { ar: '2. احتفظ بالأسرار في متغيرات البيئة على الخادم ولا تضعها في كود الواجهة الأمامية.', en: '2. Keep secrets strictly in server-side environment variables, never in frontend bundles.' },
          { ar: '3. أجرِ تدويرًا فوريًا (Rotate) لأي مفتاح يُشتبه في ظهوره داخل محادثة أو مستودع عام.', en: '3. Immediately rotate any key accidentally exposed in a chat or public repository.' },
        ],
        practicalExample: {
          ar: 'مراجعة الكود قبل النسخ للتأكد من استدعاء `process.env.SECRET` دون كتابة قيمة المفتاح الحقيقية.',
          en: 'Verifying snippets reference `process.env.SECRET` without literal token strings before sharing.',
        },
        difficulty: 'beginner',
        keywords: ['أسرار', 'API Key', 'متغيرات بيئة', 'redaction'],
      },
      {
        id: 'cyb-ctrl-3',
        title: { ar: 'المراجعة الأمنية الصارمة للأكواد والمكتبات المولدة', en: 'Code Security Review & Dependency Verification' },
        description: {
          ar: 'تأكد من وجود كل مكتبة مقترحة في السجل الرسمي، وراجع معالجة المدخلات والصلاحيات في الشيفرة المولدة.',
          en: 'Verify every AI-suggested package in official registries and audit input validation and authorization checks.',
        },
        steps: [
          { ar: '1. تحقق من اسم الحزمة وعدد تنزيلاتها ومطورها في npm أو PyPI قبل التثبيت.', en: '1. Verify package spelling, maintainer, and downloads on npm or PyPI before installing.' },
          { ar: '2. تأكد من استخدام الاستعلامات المعلمة (Parameterized Queries) ومنع حقن HTML.', en: '2. Enforce parameterized DB queries and safe template bindings against XSS.' },
          { ar: '3. شغّل أدوات فحص الثغرات الثابتة (SAST) والاختبارات قبل النشر.', en: '3. Run static analysis and security linters prior to deployment.' },
        ],
        practicalExample: {
          ar: 'رفض كود استعلام SQL مبني بدمج النصوص، وتعديله لاستخدام المعاملات الآمنة قبل دمجه في المشروع.',
          en: 'Rejecting string-concatenated SQL generated by a tool and rewriting it with prepared statements.',
        },
        difficulty: 'intermediate',
        keywords: ['مراجعة كود', 'مكتبات', 'SQL', 'XSS', 'OWASP'],
      },
      {
        id: 'cyb-ctrl-4',
        title: { ar: 'مبدأ أقل الصلاحيات وحماية تطبيقات LLM (OWASP)', en: 'Least Privilege & LLM Guardrails (OWASP)' },
        description: {
          ar: 'لا تمنح أي وكيل ذكاء اصطناعي صلاحيات تنفيذ مباشرة على قواعد البيانات أو الحسابات دون موافقة بشرية وفصل بين تعليمات النظام ومدخلات المستخدم.',
          en: 'Never grant AI agents direct write/delete permissions without human confirmation, and strictly isolate system prompts from untrusted inputs.',
        },
        steps: [
          { ar: '1. طبّق مبدأ أقل الصلاحيات (Least Privilege) على أي أداة مرتبطة بالنظام.', en: '1. Enforce strict least-privilege scoping on all AI tool integrations.' },
          { ar: '2. افصل بين التعليمات الموثوقة والمستندات الخارجية لتقليل أثر Prompt Injection.', en: '2. Treat retrieved documents and web pages as untrusted data, not executable commands.' },
          { ar: '3. اطلب تأكيدًا بشريًا صريحًا قبل أي إجراء حساس كالحذف أو الدفع أو الإرسال.', en: '3. Require explicit human approval before destructive, financial, or outbound actions.' },
        ],
        practicalExample: {
          ar: 'تصميم مساعد بريد يقترح مسودة الرد فقط، بينما يبقى زر «إرسال» في يد المستخدم البشري حصرًا.',
          en: 'Designing an email assistant that drafts replies only, leaving the final Send button strictly to the human user.',
        },
        difficulty: 'advanced',
        keywords: ['أقل الصلاحيات', 'OWASP', 'عزل', 'least privilege', 'guardrails'],
      },
    ],
    caseStudy: {
      title: { ar: 'دراسة حالة: مبادرة OWASP LLM Top 10 وإطار NIST لحماية تطبيقات الذكاء الاصطناعي (2023–2024)', en: 'Case Study: OWASP LLM Top 10 & NIST Framework for Securing AI Systems (2023–2024)' },
      summary: {
        ar: 'مع التسارع الهائل في دمج النماذج اللغوية الكبيرة داخل مواقع الويب وتطبيقات الشركات خلال 2023، ظهرت ثغرات غير مسبوقة لا تعالجها جدران الحماية التقليدية وحدها؛ إذ تمكن باحثو أمن من تمرير نصوص مخفية داخل ملفات PDF أو صفحات ويب لدفع المساعدات الذكية إلى تسريب رسائل بريدية أو كشف أسرار النظام عبر حقن الأوامر. استجابةً لذلك، أطلق مشروع OWASP العالمي قائمة «أخطر 10 ثغرات لتطبيقات النماذج اللغوية» بالتكامل مع إطار عمل NIST لإدارة مخاطر الذكاء الاصطناعي، واضعين ضوابط عملية تشمل مبدأ أقل الصلاحيات، والتحقق الصارم من المخرجات، وفحص المكتبات المولدة. الدرس المستفاد أن الأمان السيبراني في عصر الذكاء الاصطناعي يبدأ منذ تصميم الواجهة والبيانات، لا بعد وقوع الاختراق.',
        en: 'As organizations rapidly embedded LLMs into web apps in 2023, traditional firewalls proved insufficient against new threats where hidden text inside PDFs or webpages hijacked AI assistants into leaking emails via Prompt Injection. In response, the global OWASP project launched the Top 10 for LLM Applications alongside the NIST AI Risk Management Framework, establishing concrete safeguards including least-privilege tool access, strict output sanitization, and dependency vetting. The lesson is foundational: AI cybersecurity must be engineered by design from the start rather than patched after an incident.',
      },
      sourceName: { ar: 'مشروع OWASP لأمن النماذج اللغوية وإطار NIST AI RMF', en: 'OWASP GenAI Security Project & NIST AI RMF' },
      sourceUrl: 'https://genai.owasp.org/llm-top-10/',
    },
    faqs: [
      {
        id: 'cyb-faq-1',
        question: { ar: 'كيف أميّز رسالة التصيد المكتوبة بلغة سليمة بالذكاء الاصطناعي؟', en: 'How can I spot a phishing email written in flawless language by AI?' },
        answer: {
          ar: 'دقق في عنوان البريد الفعلي للمرسل (وليس الاسم الظاهر فقط)، وتجنب الضغط على روابط الاستعجال، وتوجه مباشرة إلى الموقع الرسمي من المتصفح.',
          en: 'Inspect the actual sender domain (not just display name), resist artificial urgency, and navigate directly to official sites via bookmarks.',
        },
      },
      {
        id: 'cyb-faq-2',
        question: { ar: 'هل نسخ الكود من أدوات الذكاء الاصطناعي آمن دائمًا في المشاريع الجامعية؟', en: 'Is copying AI-generated code always safe for university or production projects?' },
        answer: {
          ar: 'لا؛ قد يحوي ثغرات أمنية أو مكتبات غير موجودة. يجب فهم الكود، وفحص أسماء الحزم في السجلات الرسمية، والتأكد من خلوه من كلمات مرور مكشوفة.',
          en: 'No. It can contain security flaws or hallucinated packages; always inspect logic, confirm package authenticity, and verify no secrets are exposed.',
        },
      },
      {
        id: 'cyb-faq-3',
        question: { ar: 'ما المقصود بهجوم حقن الأوامر (Prompt Injection)؟', en: 'What is Prompt Injection?' },
        answer: {
          ar: 'هو إدخال تعليمات مضللة ضمن نص المستخدم أو مستند خارجي لخداع النموذج اللغوي وتجاوز قواعده أو تسريب بيانات محمية.',
          en: 'It is embedding adversarial instructions inside user text or external documents to hijack an LLM and bypass its rules or leak data.',
        },
      },
    ],
    goldenTip: {
      ar: 'لا تثق في سلامة اللغة وحدها ولا تنسخ كودًا أو مفتاحًا سريًا دون مراجعة أمنية.',
      en: 'Never trust fluent prose alone, and never paste secrets or deploy unreviewed AI code.',
    },
    sources: [
      {
        title: { ar: 'قائمة OWASP Top 10 لتطبيقات النماذج اللغوية الكبيرة', en: 'OWASP Top 10 for Large Language Model Applications' },
        publisher: { ar: 'OWASP GenAI Security', en: 'OWASP' },
        url: 'https://genai.owasp.org/llm-top-10/',
      },
      {
        title: { ar: 'إطار عمل إدارة مخاطر الذكاء الاصطناعي NIST AI RMF', en: 'NIST AI Risk Management Framework' },
        publisher: { ar: 'المعهد الوطني للمعايير والتكنولوجيا NIST', en: 'NIST' },
        url: 'https://www.nist.gov/itl/ai-risk-management-framework',
      },
      {
        title: { ar: 'قرار الأمم المتحدة للذكاء الاصطناعي الآمن والموثوق A/RES/78/265', en: 'UN Resolution A/RES/78/265 on Safe & Trustworthy AI' },
        publisher: { ar: 'الأمم المتحدة UN', en: 'United Nations' },
        url: 'https://undocs.org/A/RES/78/265',
      },
    ],
    whenToUse: {
      appropriate: [
        { ar: 'شرح أنماط الثغرات للمتعلمين واقتراح اختبارات أمان تحت إشراف المطور.', en: 'Explaining vulnerability patterns and suggesting tests for developer review.' },
        { ar: 'تلخيص سجلات التنبيهات الأمنية غير المحتوية على أسرار حساسة.', en: 'Summarizing sanitized security logs to speed up triage.' },
        { ar: 'تصميم سيناريوهات توعوية لتدريب المستخدمين ضد التصيد.', en: 'Creating awareness exercises against phishing.' },
      ],
      avoid: [
        { ar: 'إدخال مفاتيح API أو كلمات مرور أو بيانات شبكة داخلية في أدوات عامة.', en: 'Pasting live API keys, passwords, or internal configs into public chats.' },
        { ar: 'نشر كود مولد دون مراجعة صلاحياته وتحقق المدخلات.', en: 'Deploying generated code without authorization and input validation checks.' },
        { ar: 'منح وكلاء الذكاء الاصطناعي صلاحيات حذف أو تعديل مباشر دون موافقة بشرية.', en: 'Granting AI agents autonomous destructive permissions without human approval.' },
      ],
    },
    video: {
      title: { ar: 'فيديو توعوي: الأمن السيبراني والذكاء الاصطناعي — الدفاع ضد التصيد وحقن الأوامر', en: 'Awareness Video: AI Cybersecurity — Defending Against Phishing & Prompt Injection' },
      durationLabel: '00:50',
      durationSeconds: 50,
      thumbnail: '/src/assets/images/sector_cyber_privacy_1796352292509.jpg',
      sourceLabel: { ar: 'معايير OWASP LLM Top 10 وNIST', en: 'OWASP LLM Top 10 & NIST' },
      sourceUrl: 'https://genai.owasp.org/llm-top-10/',
      summaryPoints: [
        { ar: 'التصيد المدعوم بالذكاء الاصطناعي يخلو من الأخطاء الإملائية؛ دقق في النطاق وفعل MFA.', en: 'AI phishing uses flawless prose; inspect sender domains and enable MFA.' },
        { ar: 'لا تلصق مفاتيح API أو ملفات .env في أدوات المحادثة العامة.', en: 'Never paste API keys or .env credentials into public chats.' },
        { ar: 'راجع أي كود أو حزمة برمجية مقترحة أمنيًا قبل تشغيلها.', en: 'Audit all AI-suggested code and packages before running them.' },
      ],
      transcript: {
        ar: 'مع تطور الذكاء الاصطناعي، تغيرت خريطة الأمن السيبراني؛ فأصبح بإمكان المهاجمين كتابة رسائل تصيد متقنة لغويًا لا تشوبها أخطاء إملائية، كما ظهرت مخاطر جديدة مثل حقن الأوامر وثغرات الأكواد المولدة. لحماية حساباتك ومشاريعك البرمجية، التزم بثلاث خطوات عملية: فعّل المصادقة الثنائية ولا تفتح روابط الاستعجال، لا تضع أي كلمة مرور أو مفتاح API في محادثات الذكاء الاصطناعي، وراجع كل سطر كود ومكتبة برمجية قبل اعتمادها وفق معايير OWASP.',
        en: 'AI has reshaped cybersecurity: attackers now craft grammatically flawless phishing lures, while apps face new threats like Prompt Injection and insecure generated code. Protect your accounts and software with three practical habits: enable multi-factor authentication and verify links independently, never paste passwords or API keys into public AI prompts, and review every generated line and dependency under OWASP standards.',
      },
      subtitles: [
        { startSec: 0, endSec: 12, ar: 'رسائل التصيد الحديثة لم تعد تحوي أخطاء إملائية تكشفها بسهولة.', en: 'Modern AI-assisted phishing lacks obvious spelling errors.' },
        { startSec: 12, endSec: 25, ar: 'افحص نطاق المرسل الحقيقي وفعّل المصادقة الثنائية لحماية حساباتك.', en: 'Verify sender domains and enforce multi-factor authentication.' },
        { startSec: 25, endSec: 38, ar: 'لا تلصق مفاتيح API أو كلمات المرور أو أسرار الخادم في أدوات عامة.', en: 'Never paste API keys, passwords, or secrets into public chats.' },
        { startSec: 38, endSec: 50, ar: 'راجع الأكواد والمكتبات المولدة أمنيًا وفق ضوابط OWASP وNIST.', en: 'Audit generated code and packages following OWASP & NIST controls.' },
      ],
    },
  },

  // 6. الخصوصية وبيئة العمل (Privacy & Workplace)
  {
    id: 'privacy',
    name: { ar: 'الخصوصية وبيئة العمل', en: 'Privacy & Workplace' },
    shortDesc: {
      ar: 'حماية البيانات الشخصية، وأسرار الشركات، وحقوق الموظفين والعملاء عند استخدام الذكاء الاصطناعي في العمل.',
      en: 'Safeguarding personal records, corporate secrets, and employee/client rights when deploying AI in the workplace.',
    },
    image: '/src/assets/images/sector_cyber_privacy_1796352292509.jpg',
    accentColor: '#0288D1',
    introParagraphs: [
      {
        ar: 'أصبحت أدوات الذكاء الاصطناعي جزءًا من روتين العمل اليومي في المؤسسات والشركات؛ فهي تساعد الموظفين في تلخيص محاضر الاجتماعات، وصياغة المراسلات الإدارية، وتنظيم الجداول، وتحليل ملاحظات العملاء. ومع هذا التسارع في الإنتاجية، ظهر تحدٍ جوهري يتعلق بـ«استخدام الذكاء الاصطناعي الخفي» (Shadow AI)، حين يبادر الموظف بدافع إنجاز عمله أسرع إلى نسخ مستندات داخلية أو بيانات عملاء في أدوات مجانية خارج نطاق رقابة مؤسسته.',
        en: 'AI tools have rapidly entered daily workplace routines, helping teams summarize meeting minutes, draft correspondence, organize schedules, and analyze customer feedback. Alongside this productivity boost has emerged "Shadow AI"—when well-meaning employees paste confidential company documents or client records into unapproved free chatbots just to finish tasks faster.',
      },
      {
        ar: 'في بيئة العمل المسؤولة، لا تتعارض الكفاءة مع حماية الخصوصية؛ فالمعلومات الشخصية للعملاء والمرضى والموظفين، إضافة إلى الأسرار التجارية والعقود، محمية بموجب القوانين والمواثيق المهنية مثل توجيهات هيئة حماية البيانات البريطانية (ICO) وقانون الذكاء الاصطناعي الأوروبي. كما يجب ألا تحل الأنظمة المؤتمتة محل التقييم البشري العادل في التوظيف أو تقييم الأداء الوظيفي دون شفافية وقابلية للمراجعة.',
        en: 'In a responsible workplace, efficiency never overrides privacy. Personal records of clients, patients, and employees—as well as trade secrets and contracts—are governed by legal and ethical duties reflected in frameworks like the UK ICO AI Guidance and the EU AI Act. Equally, automated tools must never replace transparent human oversight in hiring or performance evaluations.',
      },
    ],
    roles: [
      {
        id: 'prv-role-1',
        title: { ar: 'تلخيص محاضر الاجتماعات غير السرية', en: 'Summarizing Non-Confidential Meeting Notes' },
        description: {
          ar: 'استخلاص المهام والخطوات التالية من الاجتماعات العامة داخل بيئة مؤسسية محمية ومرخصة.',
          en: 'Extracts action items and timelines from general meetings inside approved enterprise workspaces.',
        },
      },
      {
        id: 'prv-role-2',
        title: { ar: 'تحسين صياغة المراسلات والتقارير الإدارية', en: 'Polishing Administrative Drafts & Memos' },
        description: {
          ar: 'مساعدة الموظف في تنظيم بنية التقارير الدورية والردود القياسية بعد إزالة أي بيانات تعريفية.',
          en: 'Structures routine reports and standard communications after removing identifying client details.',
        },
      },
      {
        id: 'prv-role-3',
        title: { ar: 'دعم خدمة العملاء في الاستفسارات العامة المتكررة', en: 'Triaging Routine Public FAQ Inquiries' },
        description: {
          ar: 'توجيه المستفيدين إلى الإجراءات المعلنة وساعات العمل مع إتاحة التحويل السريع لموظف بشري.',
          en: 'Directs users to public policies and hours while offering seamless escalation to human staff.',
        },
      },
      {
        id: 'prv-role-4',
        title: { ar: 'تحليل اتجاهات العمل باستخدام بيانات مجمعة مجهولة الهوية', en: 'Trend Analysis on Anonymized Aggregate Data' },
        description: {
          ar: 'قراءة مؤشرات الأداء العامة على أرقام مجمعة لا تكشف هوية أي عميل أو موظف بعينه.',
          en: 'Evaluates macro operational trends strictly on aggregated, anonymized datasets.',
        },
      },
      {
        id: 'prv-role-5',
        title: { ar: 'ترجمة الأدلة الإرشادية والتدريبية الداخلية', en: 'Translating Standard Training Handbooks' },
        description: {
          ar: 'تيسير وصول السياسات العامة والتدريبات المهنية للفرق متعددة اللغات.',
          en: 'Makes general onboarding handbooks accessible to multilingual teams.',
        },
      },
    ],
    risks: [
      {
        id: 'prv-risk-1',
        title: { ar: 'تسرب الأسرار التجارية والأكواد عبر أدوات عامة', en: 'Corporate Secrets & Source Code Leakage via Public Tools' },
        description: {
          ar: 'إدخال شيفرات برمجية خاصة، أو محاضر اجتماعات استراتيجية، أو عقود عملاء في منصات ذكاء اصطناعي عامة قد يؤدي إلى تخزينها أو استخدامها في تحسين النماذج على خوادم خارجية لا تسيطر عليها الشركة، مما يسبب خسارة تنافسية وخرقًا للسرية.',
          en: 'Entering proprietary source code, strategy notes, or client contracts into consumer AI services can store or absorb sensitive IP on external servers beyond company control.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'في عام 2023، تعرّض قسم أشباه الموصلات في شركة سامسونج لثلاث حوادث متتالية بعد قيام موظفين بإدخال شيفرات برمجية سرية وملاحظات اجتماعات داخلية في ChatGPT، ما دفع الشركة إلى تقييد استخدام الأدوات العامة ووضع ضوابط أمنية صارمة.',
          en: 'In 2023, Samsung’s semiconductor division suffered multiple inadvertent leaks after employees pasted proprietary code and internal meeting notes into ChatGPT, prompting a corporate ban and strict AI policies.',
        },
        exampleSource: { ar: 'سجل حوادث الذكاء الاصطناعي بمعهد MIT — واقعة تسريب كود سامسونج (2023)', en: 'MIT AI Incident Repository — Samsung ChatGPT Data Leak (2023)' },
        exampleUrl: 'https://airisk.mit.edu/ai-incidents/768-chatgpt-implicated-in-samsung-data-leak-of-source-code',
        potentialHarm: {
          ar: 'فقدان الملكية الفكرية، ومساءلة الموظفين، وخرق عقود السرية مع الشركاء.',
          en: 'Loss of proprietary IP, employee disciplinary action, and breach of non-disclosure agreements.',
        },
        difficulty: 'beginner',
        keywords: ['سامسونج', 'تسريب', 'أسرار العمل', 'Samsung', 'data leak', 'confidential'],
      },
      {
        id: 'prv-risk-2',
        title: { ar: 'مشاركة البيانات الشخصية الحساسة (PII) دون مسوغ', en: 'Sharing Personally Identifiable Information (PII)' },
        description: {
          ar: 'لصق أسماء العملاء أو أرقام الهواتف أو السجلات الصحية أو البيانات البنكية في محادثة ذكاء اصطناعي لتنسيق جدول أو كتابة بريد يعد خرقًا مباشرًا لمبدأ تقليل البيانات والخصوصية القانونية.',
          en: 'Pasting customer names, phone numbers, medical notes, or financial details into public prompts to format lists or draft emails violates data minimization and privacy laws.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: يرفع موظف مبيعات ملف Excel يحوي أسماء 200 عميل وأرقام هواتفهم إلى أداة خارجية مجانية لكتابة رسائل تهنئة مخصصة، مما يعرّض قاعدة بيانات العملاء للانكشاف.',
          en: 'Illustrative scenario: A sales rep uploads a spreadsheet with 200 clients’ names and phone numbers to a free web tool to draft personalized messages, exposing the client database.',
        },
        potentialHarm: {
          ar: 'غرامات تنظيمية، وفقدان ثقة العملاء، واحتمال تعرض العملاء للاحتيال المستهدف.',
          en: 'Regulatory fines, loss of customer trust, and heightened risk of targeted customer scams.',
        },
        difficulty: 'beginner',
        keywords: ['بيانات شخصية', 'عملاء', 'خصوصية', 'PII', 'GDPR', 'ICO'],
      },
      {
        id: 'prv-risk-3',
        title: { ar: 'الظلم والتحيز في قرارات التوظيف وتقييم الأداء', en: 'Algorithmic Bias in Hiring & Workplace Evaluation' },
        description: {
          ar: 'استخدام أنظمة ذكاء اصطناعي لفرز السير الذاتية أو تقييم المتقدمين دون إشراف بشري قد يرث تحيزات تاريخية في بيانات التدريب ضد فئات عمرية أو جغرافية أو خلفيات معينة، ولذلك يصنف قانون الذكاء الاصطناعي الأوروبي أنظمة التوظيف ضمن «عالية المخاطر».',
          en: 'Using AI to screen resumes or score employees without human oversight can replicate historical biases—which is why the EU AI Act classifies employment and HR AI systems as High-Risk.',
        },
        exampleType: 'documented',
        exampleText: {
          ar: 'صنّف قانون الذكاء الاصطناعي الأوروبي (EU AI Act 2024) أنظمة الذكاء الاصطناعي المستخدمة في التوظيف وفرز السير الذاتية وتقييم أداء العمال ضمن الفئة «عالية المخاطر» التي تتطلب إشرافًا بشريًا وشفافية.',
          en: 'Regulation (EU) 2024/1689 (EU AI Act) explicitly designates AI systems used in recruitment, CV screening, and worker evaluation as High-Risk requiring strict human oversight.',
        },
        exampleSource: { ar: 'قانون الذكاء الاصطناعي الأوروبي EU AI Act (2024)', en: 'EU AI Act Regulation (EU) 2024/1689' },
        exampleUrl: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
        potentialHarm: {
          ar: 'إقصاء كفاءات مستحقة، وتمييز غير قانوني، ومسؤولية قانونية على جهة العمل.',
          en: 'Unfair exclusion of qualified candidates, unlawful discrimination, and legal liability.',
        },
        difficulty: 'intermediate',
        keywords: ['توظيف', 'موارد بشرية', 'تحيز', 'EU AI Act', 'hiring', 'HR'],
      },
      {
        id: 'prv-risk-4',
        title: { ar: 'استخدام الذكاء الاصطناعي الخفي دون سياسة مؤسسية (Shadow AI)', en: 'Unregulated Workplace "Shadow AI" Usage' },
        description: {
          ar: 'غياب أدلة عمل واضحة وتوفير بدائل معتمدة يدفع الموظفين لاستخدام أدوات عشوائية غير مفحوصة أمنيًا، مما يمنع المؤسسة من تتبع أين تذهب بياناتها أو تقييم موثوقية مخرجات موظفيها.',
          en: 'Lack of clear policies and approved tools pushes staff to use unvetted consumer apps, leaving organizations blind to data flows and output errors.',
        },
        exampleType: 'illustrative',
        exampleText: {
          ar: 'مثال توضيحي افتراضي: يستخدم خمسة موظفين في مكتب واحد خمس أدوات مجانية مختلفة لترجمة عقود العملاء دون علم الإدارة، مما يشتت البيانات الحساسة لدى عدة جهات خارجية.',
          en: 'Illustrative scenario: Five staff members use five different unapproved free tools to translate client contracts, scattering confidential documents across third-party servers.',
        },
        potentialHarm: {
          ar: 'فقدان الحوكمة المؤسسية وصعوبة الامتثال لمعايير أمن المعلومات.',
          en: 'Loss of organizational governance and failure of information security audits.',
        },
        difficulty: 'intermediate',
        keywords: ['حوكمة', 'بيئة العمل', 'Shadow AI', 'governance', 'workplace'],
      },
    ],
    controls: [
      {
        id: 'prv-ctrl-1',
        title: { ar: 'القاعدة الذهبية: إخفاء الهوية قبل الإدخال (Anonymization)', en: 'Mandatory Anonymization Before Prompting' },
        description: {
          ar: 'احذف أو استبدل كل اسم ورقم هاتف وعنوان وبريد إلكتروني وبيان مالي برموز عامة قبل استخدام أي أداة.',
          en: 'Strip or mask every name, phone number, address, email, and account number with neutral placeholders before prompting.',
        },
        steps: [
          { ar: '1. راجع النص بحثًا عن أي بيانات تعريفية شخصية (PII) أو أرقام سرية.', en: '1. Scan the text for any Personally Identifiable Information (PII) or confidential IDs.' },
          { ar: '2. استبدل الأسماء والأرقام بمتغيرات مثل [العميل 1] و[المبلغ أ].', en: '2. Replace names and figures with placeholders such as [Client 1] and [Amount A].' },
          { ar: '3. بعد استلام الصياغة المقترحة، أعد إدخال البيانات الحقيقية محليًا على جهازك فقط.', en: '3. Re-insert real details strictly locally on your secure device after editing.' },
        ],
        practicalExample: {
          ar: 'تحويل مسودة بريد شكوى من «العميل أحمد محمد رقم 050...» إلى «العميل [س] رقم [مخفي]» قبل طلب تحسين الأسلوب.',
          en: 'Changing "Client Ahmed M., Phone 555-..." to "Client [X], Phone [Redacted]" before requesting tone polishing.',
        },
        difficulty: 'beginner',
        keywords: ['إخفاء الهوية', 'خصوصية', 'بيانات شخصية', 'anonymization', 'redaction'],
      },
      {
        id: 'prv-ctrl-2',
        title: { ar: 'الاعتماد على الأدوات المؤسسية المعتمدة وتفعيل عدم التدريب', en: 'Use Approved Enterprise Tools & Opt Out of Training' },
        description: {
          ar: 'التزم بالأدوات التي وافقت عليها إدارة تقنية المعلومات في مؤسستك والتي تضمن عدم تدريب النماذج على بيانات العمل.',
          en: 'Stick strictly to IT-approved tools carrying contractual zero-training guarantees on workplace data.',
        },
        steps: [
          { ar: '1. تأكد من قائمة الأدوات المصرح بها في سياسة عملك قبل رفع أي مستند.', en: '1. Verify your organization’s approved AI tool list before uploading any file.' },
          { ar: '2. في الاستخدام الشخصي للأدوات العامة، عطّل خيار حفظ السجل للتدريب من الإعدادات.', en: '2. For personal accounts on public tools, disable chat-history model training in settings.' },
          { ar: '3. لا ترفع العقود أو الأكواد البرمجية الخاصة إلا في بيئات مغلقة مرخصة.', en: '3. Restrict proprietary code and contracts strictly to licensed closed environments.' },
        ],
        practicalExample: {
          ar: 'استخدام حساب العمل المؤسسي المحمي بسياسة عدم الاحتفاظ بالبيانات بدل الحساب المجاني الشخصي.',
          en: 'Using a company-managed enterprise workspace with zero data retention instead of a free personal account.',
        },
        difficulty: 'beginner',
        keywords: ['إعدادات الخصوصية', 'حساب مؤسسي', 'تدريب', 'enterprise', 'opt-out'],
      },
      {
        id: 'prv-ctrl-3',
        title: { ar: 'إبقاء الإنسان صاحب القرار في الموارد البشرية والعملاء', en: 'Human-in-the-Loop for HR & Customer Decisions' },
        description: {
          ar: 'استخدم الأداة للتنظيم الأولي فقط مع ضمان مراجعة بشرية عادلة وقابلية لتفسير أي قرار يمس الأفراد.',
          en: 'Limit AI to initial organization while preserving fair human review and explainability for any decision affecting people.',
        },
        steps: [
          { ar: '1. امنع الرفض الآلي التام للمتقدمين أو العملاء دون مراجعة موظف مختص.', en: '1. Prohibit fully automated rejection of job applicants or customers without human review.' },
          { ar: '2. اختبر معايير الفرز دوريًا للتأكد من خلوها من التحيز ضد أي فئة.', en: '2. Audit screening criteria regularly to detect and remove demographic bias.' },
          { ar: '3. أخبر المتقدمين والعملاء بشفافية عندما يُستخدم نظام مساند في المعالجة.', en: '3. Inform applicants and customers transparently whenever assistive AI is part of a workflow.' },
        ],
        practicalExample: {
          ar: 'فرز السير الذاتية يتم بمراجعة لجنة توظيف بشرية للطلبات المطابقة والهامشية معًا دون استبعاد آلي أعمى.',
          en: 'Ensuring human recruiters review both shortlisted and borderline applications rather than relying on automated cutoffs.',
        },
        difficulty: 'advanced',
        keywords: ['موارد بشرية', 'قرار بشري', 'عدالة', 'HR', 'human oversight'],
      },
      {
        id: 'prv-ctrl-4',
        title: { ar: 'وضع ميثاق استخدام واضح في بيئة العمل وتدريب الفريق', en: 'Clear Workplace AI Policy & Staff Literacy' },
        description: {
          ar: 'تحديد المسموح والممنوع في وثيقة مبسطة من صفحة واحدة يطلع عليها جميع الموظفين والمتدربين.',
          en: 'Establish a concise one-page AI acceptable-use charter shared across all employees and interns.',
        },
        steps: [
          { ar: '1. صنّف بيانات المؤسسة إلى: عامة (مسموحة)، وداخلية، وسرية (ممنوعة تمامًا في الأدوات العامة).', en: '1. Classify workplace data into Public (allowed), Internal, and Confidential (prohibited in public tools).' },
          { ar: '2. عيّن جهة مراجعة للأسئلة والاستفسارات بدل الاكتفاء بالحظر غير المفهوم.', en: '2. Provide a clear help channel for staff questions rather than opaque bans.' },
          { ar: '3. نفّذ مراجعة دورية لالتزام الأقسام بسياسات الخصوصية.', en: '3. Review departmental compliance and update guidance as tools evolve.' },
        ],
        practicalExample: {
          ar: 'إضافة جدول تصنيف البيانات الثلاثي إلى دليل الموظف الجديد قبل استلامه مهامه.',
          en: 'Adding the three-tier data classification table directly into new-hire onboarding orientation.',
        },
        difficulty: 'intermediate',
        keywords: ['سياسة العمل', 'تصنيف البيانات', 'تدريب', 'policy', 'data classification'],
      },
    ],
    caseStudy: {
      title: { ar: 'دراسة حالة: حادثة تسريب البيانات في سامسونج وصياغة سياسات العمل الآمنة (2023)', en: 'Case Study: The Samsung ChatGPT Data Leak & Corporate AI Governance (2023)' },
      summary: {
        ar: 'في ربيع عام 2023، وبعد رفع القيود الداخلية مؤقتًا على استخدام أدوات الذكاء الاصطناعي التوليدي في قسم أشباه الموصلات بشركة سامسونج، أقدم عدد من المهندسين والموظفين—بحسن نية لتسريع عملهم—على لصق شيفرات مصدرية حساسة لقياس المعدات وملاحظات اجتماعات داخلية سرية داخل أداة ChatGPT لطلب تصحيح الأخطاء أو التلخيص. وبما أن النسخة العامة وقتها كانت تحتفظ بالمحادثات وتستخدمها على خوادم خارجية لتحسين النماذج، أصبحت تلك الأسرار الصناعية خارج سيطرة الشركة. تحركت الإدارة بحظر الأدوات العامة على أجهزة العمل مؤقتًا، وتطوير أدوات داخلية مغلقة مع تدريب الموظفين على تصنيف البيانات. الدرس المستفاد أن منع «الاستخدام الخفي» لا يتحقق بالإغلاق فقط، بل بالتوعية الصريحة وتوفير بدائل آمنة محكومة بالخصوصية.',
        en: 'In spring 2023, shortly after Samsung eased internal restrictions on generative AI inside its semiconductor division, engineers pasted sensitive source code and confidential meeting notes into ChatGPT to debug errors and summarize transcripts. Because the consumer service retained prompts on external servers for training by default, proprietary corporate data left company control. Samsung responded by restricting public AI tools on company devices, building protected internal alternatives, and tightening staff governance. The takeaway is practical: preventing Shadow AI leaks requires explicit data classification training paired with safe, approved workplace alternatives.',
      },
      sourceName: { ar: 'سجل حوادث الذكاء الاصطناعي بمعهد MIT — تحليل حادثة سامسونج (2023)', en: 'MIT AI Incident Repository — Samsung Leak Analysis (2023)' },
      sourceUrl: 'https://airisk.mit.edu/ai-incidents/768-chatgpt-implicated-in-samsung-data-leak-of-source-code',
    },
    faqs: [
      {
        id: 'prv-faq-1',
        question: { ar: 'إذا حذفت المحادثة بعد إرسال بيانات سرية، هل تختفي من خوادم الشركة المزودة؟', en: 'If I delete a chat after pasting confidential data, is it immediately erased from provider servers?' },
        answer: {
          ar: 'ليس بالضرورة فوريًا؛ فقد تظل محفوظة لفترة ضمن سجلات الأمان أو نسخ التدريب السابقة ما لم تكن الأداة مخصصة للمؤسسات باتفاقية عدم احتفاظ.',
          en: 'Not necessarily immediately; logs or prior training snapshots may retain data for retention periods unless covered by a zero-retention enterprise agreement.',
        },
      },
      {
        id: 'prv-faq-2',
        question: { ar: 'كيف أستخدم الذكاء الاصطناعي لتلخيص ملف عمل بأمان؟', en: 'How can I safely use AI to summarize a workplace document?' },
        answer: {
          ar: 'تأكد أولًا أن الملف غير سري ومسموح بمعالجته وفق سياسة عملك، ثم احذف الأسماء والأرقام التعريفية والهواتف والبيانات المالية الخاصة قبل الإدخال.',
          en: 'First confirm the document is permitted under company policy, then redact all names, IDs, phone numbers, and confidential financials beforehand.',
        },
      },
      {
        id: 'prv-faq-3',
        question: { ar: 'هل يجوز الاعتماد على الذكاء الاصطناعي وحده في قبول أو رفض المتقدمين لوظيفة؟', en: 'Can an employer rely solely on AI to accept or reject job applicants?' },
        answer: {
          ar: 'لا؛ تعد التوظيفات عالية المخاطر وفق التشريعات الدولية مثل EU AI Act وتتطلب إشرافًا بشريًا وشفافية وقابلية للمراجعة العادلة.',
          en: 'No. Recruitment AI is classified as High-Risk under laws like the EU AI Act, requiring human oversight, transparency, and fair review.',
        },
      },
    ],
    goldenTip: {
      ar: 'لا تكتب في نافذة الدردشة العامة أي بيان أو اسم أو مستند لا تقبل رؤيته منشورًا أمام الجميع.',
      en: 'Never enter any name, credential, or document into a public prompt that you wouldn’t want seen publicly.',
    },
    sources: [
      {
        title: { ar: 'دليل هيئة ICO لحماية البيانات والذكاء الاصطناعي', en: 'ICO Guidance on AI and Data Protection' },
        publisher: { ar: 'مكتب مفوض المعلومات ICO', en: 'UK Information Commissioner’s Office' },
        url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/',
      },
      {
        title: { ar: 'قانون الذكاء الاصطناعي الأوروبي EU AI Act (اللائحة 2024/1689)', en: 'EU AI Act Regulation (EU) 2024/1689' },
        publisher: { ar: 'EUR-Lex', en: 'EUR-Lex' },
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      },
      {
        title: { ar: 'توصية اليونسكو لأخلاقيات الذكاء الاصطناعي (2021)', en: 'UNESCO Recommendation on the Ethics of AI (2021)' },
        publisher: { ar: 'اليونسكو — وثيقة رسمية (UNESCO UK)', en: 'UNESCO — Official Brief (UNESCO UK)' },
        url: 'https://unesco.org.uk/site/assets/files/14137/unesco_recommendation_on_the_ethics_of_artificial_intelligence_-_key_facts.pdf',
      },
    ],
    whenToUse: {
      appropriate: [
        { ar: 'تنقيح صياغة رسائل إدارية عامة لا تحوي أسماء أو أرقامًا حساسة.', en: 'Polishing general administrative memos with zero sensitive identifiers.' },
        { ar: 'تلخيص سياسات عامة منشورة مسبقًا داخل بيئة عمل معتمدة.', en: 'Summarizing public policies inside an IT-approved workspace.' },
        { ar: 'تحليل أرقام مجمعة ومجهولة الهوية تمامًا.', en: 'Analyzing fully anonymized, aggregate operational metrics.' },
      ],
      avoid: [
        { ar: 'لصق عقود العملاء أو أرقام الهواتف أو الملفات الصحية في أدوات عامة.', en: 'Pasting client contracts, phone numbers, or health files into public tools.' },
        { ar: 'رفع الشيفرات البرمجية السرية أو الخطط الاستراتيجية غير المعلنة.', en: 'Uploading proprietary source code or confidential strategy plans.' },
        { ar: 'تقييم الموظفين أو استبعاد المتقدمين للعمل آليًا دون مراجعة بشرية.', en: 'Automating hiring rejections or staff evaluations without human oversight.' },
      ],
    },
    video: {
      title: { ar: 'فيديو توعوي: حماية الخصوصية وأسرار العمل عند استخدام الذكاء الاصطناعي', en: 'Awareness Video: Protecting Privacy & Workplace Secrets with AI' },
      durationLabel: '00:50',
      durationSeconds: 50,
      thumbnail: '/src/assets/images/sector_cyber_privacy_1796352292509.jpg',
      sourceLabel: { ar: 'دليل ICO وقانون EU AI Act', en: 'UK ICO & EU AI Act' },
      sourceUrl: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/',
      summaryPoints: [
        { ar: 'احذف كل الأسماء والأرقام التعريفية قبل إدخال أي نص في الأداة.', en: 'Strip all names and personal identifiers before prompting.' },
        { ar: 'التزم بالأدوات المصرح بها في مؤسستك وتجنب تسريب الأسرار المهنية.', en: 'Use only company-approved tools and protect corporate secrets.' },
        { ar: 'القرارات المصيرية في التوظيف وتقييم الأداء تتطلب دائمًا مراجعة بشرية.', en: 'Critical HR and hiring decisions always require human oversight.' },
      ],
      transcript: {
        ar: 'قد يظن الموظف أنه يوفر الوقت عندما يلصق محضر اجتماع سري أو ملف عملاء في أداة محادثة مجانية لتلخيصه، لكن هذه اللحظة قد تتسبب في تسريب بيانات الشركة وخرق خصوصية العملاء كما حدث في حوادث موثقة عالميًا. لحماية عملك ومستقبلك المهني، احذف دائمًا الأسماء وأرقام الهواتف والبيانات المالية قبل الإدخال، التزم بالأدوات المعتمدة في مؤسستك، وتذكّر أن قرارات التوظيف والتقييم يجب أن تبقى بيد الإنسان.',
        en: 'It can feel tempting to paste confidential meeting notes or client spreadsheets into a free chatbot to save time—but one copy-paste can expose corporate IP and violate privacy, as documented in major workplace incidents. Protect your career and organization by stripping names, phone numbers, and private records beforehand, using only IT-approved tools, and keeping human oversight over hiring and evaluation decisions.',
      },
      subtitles: [
        { startSec: 0, endSec: 12, ar: 'لصق مستندات العمل في أدوات عامة يعرض الأسرار والعملاء للتسرب.', en: 'Pasting workplace documents into public tools risks leaking secrets and PII.' },
        { startSec: 12, endSec: 25, ar: 'احذف الأسماء وأرقام الهواتف والملفات الحساسة قبل أي استخدام.', en: 'Redact names, phone numbers, and confidential details beforehand.' },
        { startSec: 25, endSec: 38, ar: 'استخدم فقط الأدوات المؤسسية المعتمدة وراجع إعدادات الخصوصية.', en: 'Use only approved enterprise tools and check privacy settings.' },
        { startSec: 38, endSec: 50, ar: 'التوظيف وتقييم الموظفين مسؤولية بشرية لا تُفوض للخوارزميات وحدها.', en: 'Hiring and performance evaluations must remain under human oversight.' },
      ],
    },
  },
];
