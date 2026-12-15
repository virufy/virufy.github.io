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
      subText: '',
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
      subText: '',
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
      subText: '',
      url: '/en/publications/virufy-white-paper-2026',
      contentType: 'publications',
      image: '/images/sevenNews/publications/June2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'تحليل السعال بكفاءة في استخدام البيانات من خلال التعلم النشط والتجزئة',
      date: 'مارس 2026',
      subText: '',
      url: 'https://virufy.org/en/publications/data-efficient-cough-ai/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/march_8_2026.png',
      year: 2026,
    },
    {
      title:
        'Improving Clinical Trial Enrollment for Smartphone-Based AI Data Collection: A Methodological Analysis of Nudge-Based Interventions',
      date: 'ديسمبر 2025',
      subText: '',
      url: 'https://sabeconomics.org/ojs/index.php/jbep/article/view/232',
      contentType: 'publications',
      image: '/images/sevenNews/publications/December_21_2025.png',
      year: 2025,
    },
    {
      title:
        'Hierarchical Multi-modal Transformer for Automatic Detection of COVID-19',
      date: 'أغسطس 2022',
      subText: '',
      url: 'https://dl.acm.org/doi/10.1145/3556384.3556414',
      contentType: 'publications',
      image: '/images/sevenNews/publications/October_29_2022.png',
      year: 2022,
    },
    {
      title:
        'Using a Novel COVID-19 Calculator to Measure Positive U.S. Socio-Economic Impact of a COVID-19 Pre-Screening Solution (AI/ML)',
      date: 'يناير 2022',
      subText: '',
      url: 'https://arxiv.org/abs/2201.11109',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_21_2022.png',
      year: 2022,
    },
    {
      title:
        'Using Deep Learning with Large Aggregated Datasets for COVID-19 Classification from Cough',
      date: 'يناير 2022',
      subText: '',
      url: 'https://arxiv.org/abs/2201.01669',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_5_2022.png',
      year: 2022,
    },
    {
      title:
        'Challenges and Opportunities in Deploying COVID-19 Cough AI Systems',
      date: 'سبتمبر 2021',
      subText: '',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8421112/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September_7_2021.png',
      year: 2021,
    },
    {
      title:
        'Virufy: Global Applicability of Crowdsourced and Clinical Datasets for AI Detection of COVID-19 from Cough',
      date: 'نوفمبر 2020',
      subText: '',
      url: 'https://arxiv.org/abs/2011.13320',
      contentType: 'publications',
      image: '/images/sevenNews/publications/November_26_2020.png',
      year: 2020,
    },
  ],
};

export default PublicationsContent;
