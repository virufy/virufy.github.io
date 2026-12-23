// Need to be translated to AR
import type { PublicationsPage } from '../types/publications';

const PublicationsContent: PublicationsPage = {
  hero: {
    title: 'منشورات Virufy',
    subtitle:
      'استكشف أبحاثنا المحكمة، المنشورات الأكاديمية، والدراسات العلمية التي تدفع مجال الكشف عن أمراض الجهاز التنفسي باستخدام الذكاء الاصطناعي من خلال تقنية تحليل السعال المبتكرة.',
    bgImage: '/images/icons/icon-news-bg.png',
    tag: 'بحث',
    tagIcon: '/images/icons/icon-research.png',
  },
  pillSelector: {
    options: [
      { id: 'news', label: 'أخبار' },
      { id: 'publications', label: 'منشورات' },
      { id: 'blogs', label: 'مدونات' },
    ],
    defaultOption: 'publications',
  },

  filters: {
    filterByYearLabel: 'تصفية:',
    allYearsOption: 'كل السنوات',
    sortByLabel: 'ترتيب:',
    newestFirst: 'من الأحدث إلى الأقدم',
    oldestFirst: 'من الأقدم إلى الأحدث',
  },

  section5: {
    title: 'هل أعجبتك النتائج؟ ساهم في تشكيل ما سيأتي بعد ذلك.',
    text: 'انضم إلى الباحثين والمصممين والمهندسين والداعمين الذين يعملون معًا لتعزيز صحة الجهاز التنفسي على مستوى العالم.',
    button: 'انضم إلى فريقنا',
  },

  emptyMessage: 'لم يتم العثور على مقالات إخبارية بالمرشحات المحددة.',

  newsCards: [
    {
      title:
        'Organizational and leadership support and its relationship to volunteer motivation in a remote-first nonprofit startup',
      date: 'يوليو 2026',
      subText:
        'استطلعت هذه الدراسة آراء 112 متطوعًا في Virufy حول ما يحافظ على دافعيتهم عندما يعمل الجميع عن بُعد. وأبدى المتطوعون الذين شعروا بدعم جيد من المنظمة وقادتها دافعية أكبر للاستمرار. أُجري الاستطلاع مرة واحدة في منظمة غير ربحية واحدة، ولذلك لا يمكنه إثبات أن الدعم هو سبب الدافعية.',
      url: 'https://link.springer.com/article/10.1186/s43093-026-00914-6',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September2026-Publications.png',
      year: 2026,
      linkText: 'اقرأ المزيد',
    },
    {
      title:
        'The Double Pivot: A Mixed-Methods Case Study of the NSF I-Corps Customer Discovery Process in a University-Spun Health AI Venture',
      date: 'يوليو 2026',
      subText:
        'تتابع دراسة الحالة هذه فريقًا غير ربحي يعمل في الذكاء الاصطناعي الصحي خلال برنامج للشركات الناشئة تابع للمؤسسة الوطنية للعلوم في الولايات المتحدة، استنادًا إلى ملخصات 148 مقابلة مع أطباء وقادة شركات وجهات تأمين وغيرهم. وقد دفع ما سمعه الفريق، ولا سيما عن ضيق الميزانيات، إلى تغيير خطة عمله مرتين. تتناول الدراسة فريقًا واحدًا، وقد تختلف تجربة الشركات الناشئة الأخرى.',
      url: 'https://onlinelibrary.wiley.com/doi/10.1002/jsc.70107',
      contentType: 'publications',
      image: '/images/sevenNews/publications/July2026-Publications.png',
      year: 2026,
      linkText: 'اقرأ المزيد',
    },
    {
      title:
        'التشخيص الصوتي المدعوم بالذكاء الاصطناعي من أجل صحة الجهاز التنفسي العالمية',
      date: 'يونيو 2026',
      subText:
        'تشرح هذه الورقة التعريفية كيف تأمل Virufy أن تساعد تسجيلات السعال بالهاتف الذكي يومًا ما في فحص أمراض الجهاز التنفسي، وكيف تتعامل مع الخصوصية والأخلاقيات. ويُذكر استخدامها لأمراض مثل الإنفلونزا والسل والربو بوصفه احتمالًا مستقبليًا. هذه الورقة تقرير من Virufy وليست دراسة محكّمة.',
      url: '/en/publications/virufy-white-paper-2026',
      contentType: 'publications',
      image: '/images/sevenNews/publications/June2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'تحليل السعال بكفاءة في استخدام البيانات من خلال التعلم النشط والتجزئة',
      date: 'مارس 2026',
      subText:
        'يصف هذا المقال من Virufy طريقة لتدريب الذكاء الاصطناعي ببيانات سعال محدودة: يحدد البرنامج أولًا كل سعلة في التسجيل، ثم تُراجع أولًا الأمثلة التي يُتوقع أن يتعلم منها أكثر. وفي اختبار داخلي صغير في الهند، أخطأ النموذج في تصنيف مريض واحد عند البحث عن علامات مرض الانسداد الرئوي المزمن (COPD)، وهو مرض رئوي طويل الأمد (دقة 96%). هذه نتائج أولية من مجموعة صغيرة، ولم يخضع المقال لتحكيم علمي.',
      url: 'https://virufy.org/en/publications/data-efficient-cough-ai/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/march_8_2026.png',
      year: 2026,
    },
    {
      title:
        'Improving Clinical Trial Enrollment for Smartphone-Based AI Data Collection: A Methodological Analysis of Nudge-Based Interventions',
      date: 'ديسمبر 2025',
      subText:
        'قارنت هذه الدراسة ثلاث طرق لدعوة المرضى إلى مشاركة تسجيلات السعال لأبحاث كوفيد-19. سجّلت المكالمات الآلية 247,450 من أصل 256,600 مريض خضعوا لاختبار PCR؛ وحققت الدعوة المباشرة وجهًا لوجه معدل مشاركة أعلى لكنها تطلبت وقتًا أطول بكثير من الموظفين، ولم تجذب المنشورات الورقية سوى عدد قليل جدًا. ولا تزال هناك حاجة إلى تجارب مضبوطة لتأكيد الطريقة الأفضل.',
      url: 'https://sabeconomics.org/ojs/index.php/jbep/article/view/232',
      contentType: 'publications',
      image: '/images/sevenNews/publications/December_21_2025.png',
      year: 2025,
    },
    {
      title:
        'Hierarchical Multi-modal Transformer for Automatic Detection of كوفيد-19',
      date: 'أغسطس 2022',
      subText:
        'تعرض ورقة المؤتمر هذه نموذج ذكاء اصطناعي يحلل تسجيلات السعال مع معلومات المريض بحثًا عن علامات كوفيد-19. ويذكر المؤلفون أن نتائجه كانت من بين الأفضل في وقتها على مجموعتين عامتين من التسجيلات، هما Coswara وCOUGHVID. استخدمت الاختبارات تسجيلات موجودة مسبقًا، ولذلك لا تبيّن كيف سيكون أداء النموذج في الرعاية الصحية اليومية.',
      url: 'https://dl.acm.org/doi/10.1145/3556384.3556414',
      contentType: 'publications',
      image: '/images/sevenNews/publications/October_29_2022.png',
      year: 2022,
    },
    {
      title:
        'Using a Novel كوفيد-19 Calculator to Measure Positive U.S. Socio-Economic Impact of a كوفيد-19 Pre-Screening Solution (AI/ML)',
      date: 'يناير 2022',
      subText:
        'تعرض هذه النسخة الأولية (preprint) حاسبة لتقدير القيمة التي قد تحققها للولايات المتحدة أداة ذكاء اصطناعي للفحص المسبق لكوفيد-19 من السعال، في مجالات مثل تكاليف الصحة والوظائف والأرواح. ويمكن للمستخدمين إدخال أرقامهم الخاصة. تفترض الأرقام الواردة كمثال تحسنًا بنسبة 0.1% أو 1% ولا تمثل نتائج مقيسة، ولم تخضع الورقة بعد لتحكيم علمي.',
      url: 'https://arxiv.org/abs/2201.11109',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_21_2022.png',
      year: 2022,
    },
    {
      title:
        'Using Deep Learning with Large Aggregated Datasets for كوفيد-19 Classification from Cough',
      date: 'يناير 2022',
      subText:
        'اختبرت هذه النسخة الأولية (preprint) ما إذا كان الذكاء الاصطناعي قادرًا على تمييز سعال المصابين بكوفيد-19 من غيره، باستخدام نحو 16,000 سعلة مصنفة من مجموعات عامة وسريرية. وعلى تسجيلات خُصصت للاختبار، سجل أفضل نموذج 0.79، حيث تعني 0.5 الصدفة و1.0 الدقة التامة، ومالت النماذج إلى التحسن مع زيادة البيانات. لم يُتحقق من معظم تصنيفات بيانات التدريب، ولم تخضع الورقة بعد لتحكيم علمي.',
      url: 'https://arxiv.org/abs/2201.01669',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_5_2022.png',
      year: 2022,
    },
    {
      title:
        'Challenges and Opportunities in Deploying كوفيد-19 Cough AI Systems',
      date: 'سبتمبر 2021',
      subText:
        'توضح هذه الرسالة إلى المحرر لماذا لم تكن أدوات الذكاء الاصطناعي التي تبحث عن كوفيد-19 في السعال واسعة الاستخدام في عام 2021. وتشير إلى صغر مجموعات التسجيلات أو ضعف جودتها، وقواعد الخصوصية، وصعوبة الموافقات التنظيمية، وتدعو إلى بيانات مفتوحة ومعايير مشتركة. وهي تعليق من المؤلفين وليست دراسة ذات نتائج جديدة.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8421112/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September_7_2021.png',
      year: 2021,
    },
    {
      title:
        'Virufy: Global Applicability of Crowdsourced and Clinical Datasets for AI Detection of كوفيد-19 from Cough',
      date: 'نوفمبر 2020',
      subText:
        'درّبت هذه النسخة الأولية (preprint) نموذج ذكاء اصطناعي على تسجيلات سعال متاحة للعموم، ثم جرّبته على سعال من أمريكا اللاتينية ومن عيادتين في جنوب آسيا. وعلى مقياس تعني فيه 0.5 الصدفة و1.0 الدقة التامة، سجل النموذج 0.77 على تسجيلات من المجموعات الأصلية، ونحو 0.72 في أمريكا اللاتينية وإحدى العيادتين، و0.59 في عيادة أكثر ضجيجًا. ويشير المؤلفون إلى صغر مجموعات بياناتهم، ولم تخضع الورقة بعد لتحكيم علمي.',
      url: 'https://arxiv.org/abs/2011.13320',
      contentType: 'publications',
      image: '/images/sevenNews/publications/November_26_2020.png',
      year: 2020,
    },
  ],
};

export default PublicationsContent;
