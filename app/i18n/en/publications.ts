import type { PublicationsPage } from '../types/publications';

const PublicationsContent: PublicationsPage = {
  hero: {
    title: 'Virufy Publications',
    subtitle:
      'Explore our peer-reviewed research, academic publications, and scientific studies advancing the field of AI-powered respiratory disease detection through innovative cough analysis technology.',
    bgImage: '/images/icons/icon-news-bg.png',
    tag: 'Research',
    tagIcon: '/images/icons/icon-research.png',
  },
  pillSelector: {
    options: [
      { id: 'news', label: 'News' },
      { id: 'publications', label: 'Publications' },
      { id: 'blogs', label: 'Blogs' },
    ],
    defaultOption: 'publications',
  },

  filters: {
    filterByYearLabel: 'Filter:',
    allYearsOption: 'All Years',
    sortByLabel: 'Sort:',
    newestFirst: 'Newest to Oldest',
    oldestFirst: 'Oldest to Newest',
  },

  section5: {
    title: 'Inspired by the work? Help shape what comes next.',
    text: 'Join researchers, designers, engineers, and advocates working together to advance global respiratory health.',
    button: 'Join Our Team',
  },

  emptyMessage: 'No news articles found for the selected filters.',

  newsCards: [
    {
      title:
        'Organizational and leadership support and its relationship to volunteer motivation in a remote-first nonprofit startup',
      date: 'July 2026',
      subText:
        'This study surveyed 112 Virufy volunteers about what keeps them motivated when everyone works remotely. Volunteers who felt well supported by the organization and its leaders also reported more motivation to continue. It was a one-time survey of a single nonprofit, so it cannot show that support causes motivation.',
      url: 'https://link.springer.com/article/10.1186/s43093-026-00914-6',
      linkText: 'Read More',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'The Double Pivot: A Mixed-Methods Case Study of the NSF I-Corps Customer Discovery Process in a University-Spun Health AI Venture',
      date: 'July 2026',
      subText:
        'This case study follows a nonprofit health AI team through a U.S. National Science Foundation startup program, using notes from 148 interviews with doctors, company leaders, insurers and others. What the team heard, especially about tight budgets, led it to change its business plan twice. It covers one team, so other startups may have a different experience.',
      url: 'https://onlinelibrary.wiley.com/doi/10.1002/jsc.70107',
      linkText: 'Read More',
      contentType: 'publications',
      image: '/images/sevenNews/publications/July2026-Publications.png',
      year: 2026,
    },
    {
      title: 'AI-Powered Acoustic Diagnostics for Global Respiratory Health',
      date: 'June 2026',
      subText:
        'This white paper explains how Virufy hopes smartphone cough recordings could one day help screen people for respiratory illness, and how it approaches privacy and ethics. Use for illnesses such as flu, tuberculosis and asthma is described as a future possibility. It is a report by Virufy, not a peer-reviewed study.',
      url: '/en/publications/virufy-white-paper-2026',
      contentType: 'publications',
      image: '/images/sevenNews/publications/June2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'Data‑Efficient Cough Analysis Through Active Learning and Segmentation',
      date: 'March 8, 2026',
      subText:
        'This Virufy article describes a way to train AI with limited cough data: software first finds each cough in a recording, and the examples likely to teach it the most are checked first. In a small internal test in India, it misclassified one patient when looking for signs of COPD, a long-term lung disease (96% accuracy). These are early results from a small group, and the article has not been peer reviewed.',
      url: 'https://virufy.org/en/publications/data-efficient-cough-ai/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/march_8_2026.png',
      year: 2026,
    },
    {
      title:
        'Improving Clinical Trial Enrollment for Smartphone-Based AI Data Collection: A Methodological Analysis of Nudge-Based Interventions',
      date: 'December 21, 2025',
      subText:
        'This study compared three ways of inviting patients to share cough recordings for COVID-19 research. Automated phone calls enrolled 247,450 of the 256,600 PCR-tested patients; asking in person had a higher sign-up rate but took much more staff time, and flyers drew very few people. Controlled trials are still needed to confirm which approach works best.',
      url: 'https://sabeconomics.org/ojs/index.php/jbep/article/view/232',
      contentType: 'publications',
      image: '/images/sevenNews/publications/December_21_2025.png',
      year: 2025,
    },
    {
      title:
        'Hierarchical Multi-modal Transformer for Automatic Detection of COVID-19',
      date: 'August 4, 2022',
      subText:
        'This conference paper presents an AI model that looks at cough recordings together with patient information to find signs of COVID-19. The authors report results among the best of the time on two public collections of recordings, Coswara and COUGHVID. The tests used existing recordings, so they do not show how the model would perform in everyday care.',
      url: 'https://dl.acm.org/doi/10.1145/3556384.3556414',
      contentType: 'publications',
      image: '/images/sevenNews/publications/October_29_2022.png',
      year: 2022,
    },
    {
      title:
        'Using a Novel COVID-19 Calculator to Measure Positive U.S. Socio-Economic Impact of a COVID-19 Pre-Screening Solution (AI/ML)',
      date: 'January 21, 2022',
      subText:
        'This preprint presents a calculator for estimating what an AI tool that pre-screens for COVID-19 from coughs might be worth to the United States, in areas such as health costs, jobs and lives. Users can enter their own numbers. The example figures assume improvements of 0.1% or 1% rather than measured results, and the paper is not yet peer reviewed.',
      url: 'https://arxiv.org/abs/2201.11109',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_21_2022.png',
      year: 2022,
    },
    {
      title:
        'Using Deep Learning with Large Aggregated Datasets for COVID-19 Classification from Cough',
      date: 'January 5, 2022',
      subText:
        'This preprint tested whether AI can tell the coughs of people with COVID-19 from other coughs, using about 16,000 labeled coughs from public and clinical collections. On recordings set aside for testing, the best model scored 0.79, where 0.5 is chance and 1.0 is perfect, and models tended to do better with more data. Most of the training labels were unverified, and the paper is not yet peer reviewed.',
      url: 'https://arxiv.org/abs/2201.01669',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_5_2022.png',
      year: 2022,
    },
    {
      title:
        'Challenges and Opportunities in Deploying COVID-19 Cough AI Systems',
      date: 'September 7, 2021',
      subText:
        'This letter to the editor explains why AI tools that listen for COVID-19 in coughs were not in wide use in 2021. It points to small or low-quality sets of recordings, privacy rules and difficult regulatory approval, and calls for open data and shared standards. It is a commentary by the authors, not a study with new results.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8421112/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September_7_2021.png',
      year: 2021,
    },
    {
      title:
        'Virufy: Global Applicability of Crowdsourced and Clinical Datasets for AI Detection of COVID-19 from Cough',
      date: 'November 26, 2020',
      subText:
        'This preprint trained AI on publicly shared cough recordings, then tried it on coughs from Latin America and from two clinics in South Asia. On a scale where 0.5 is chance and 1.0 is perfect, it scored 0.77 on recordings from the original collections, about 0.72 in Latin America and one clinic, and 0.59 in a noisier clinic. The authors note that their datasets were small, and the paper is not yet peer reviewed.',
      url: 'https://arxiv.org/abs/2011.13320',
      contentType: 'publications',
      image: '/images/sevenNews/publications/November_26_2020.png',
      year: 2020,
    },
  ],
};

export default PublicationsContent;
