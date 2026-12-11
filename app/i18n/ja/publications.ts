// Need to be translated to JA
import type { PublicationsPage } from '../types/publications';

const PublicationsContent: PublicationsPage = {
  hero: {
    title: 'Virufyの論文・研究成果 ',
    subtitle:
      'AIを活用し、咳の音声から呼吸器疾患を検出する技術に関する査読済み研究、学術論文、科学的研究',
    bgImage: '/images/icons/icon-news-bg.png',
    tag: '研究',
    tagIcon: '/images/icons/icon-research.png',
  },
  pillSelector: {
    options: [
      { id: 'news', label: 'ニュース' },
      { id: 'publications', label: '論文・出版物' },
      { id: 'blogs', label: 'ブログ' },
    ],
    defaultOption: 'news',
  },

  filters: {
    filterByYearLabel: '絞り込み:',
    allYearsOption: 'すべての年',
    sortByLabel: '並び替え:',
    newestFirst: '新しい順',
    oldestFirst: '古い順',
  },

  section5: {
    title: 'この取り組みに共感したら、私たちと一緒に次の一歩をつくりませんか。',
    text: '研究者、デザイナー、エンジニア、支援者など、さまざまなメンバーが協力しながら、世界の呼吸器ヘルスの向上に取り組んでいます。',
    button: 'チームに参加する',
  },

  emptyMessage: '選択されたフィルターに一致するニュース記事が見つかりません。',

  newsCards: [
    {
      title:
        'Organizational and leadership support and its relationship to volunteer motivation in a remote-first nonprofit startup',
      date: '2026年7月',
      subText: '',
      url: 'https://link.springer.com/article/10.1186/s43093-026-00914-6',
      linkText: '続きを読む',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'The Double Pivot: A Mixed-Methods Case Study of the NSF I-Corps Customer Discovery Process in a University-Spun Health AI Venture',
      date: '2026年7月',
      subText: '',
      url: 'https://onlinelibrary.wiley.com/doi/10.1002/jsc.70107',
      linkText: '続きを読む',
      contentType: 'publications',
      image: '/images/sevenNews/publications/July2026-Publications.png',
      year: 2026,
    },
    {
      title: '世界の呼吸器健康のためのAI音響診断',
      date: '2026年6月',
      subText: '',
      url: '/en/publications/virufy-white-paper-2026',
      contentType: 'publications',
      image: '/images/sevenNews/publications/June2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'アクティブラーニングとセグメンテーションによるデータ効率の高い咳分析',
      date: '2026年3月',
      subText: '',
      url: 'https://virufy.org/en/publications/data-efficient-cough-ai/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/march_8_2026.png',
      year: 2026,
    },
    {
      title:
        'Improving Clinical Trial Enrollment for Smartphone-Based AI Data Collection: A Methodological Analysis of Nudge-Based Interventions',
      date: '2025年12月',
      subText: '',
      url: 'https://sabeconomics.org/ojs/index.php/jbep/article/view/232',
      contentType: 'publications',
      image: '/images/sevenNews/publications/December_21_2025.png',
      year: 2025,
    },
    {
      title:
        'Hierarchical Multi-modal Transformer for Automatic Detection of COVID-19',
      date: '2022年8月',
      subText: '',
      url: 'https://dl.acm.org/doi/10.1145/3556384.3556414',
      contentType: 'publications',
      image: '/images/sevenNews/publications/October_29_2022.png',
      year: 2022,
    },
    {
      title:
        'Using a Novel COVID-19 Calculator to Measure Positive U.S. Socio-Economic Impact of a COVID-19 Pre-Screening Solution (AI/ML)',
      date: '2022年1月',
      subText: '',
      url: 'https://arxiv.org/abs/2201.11109',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_21_2022.png',
      year: 2022,
    },
    {
      title:
        'Using Deep Learning with Large Aggregated Datasets for COVID-19 Classification from Cough',
      date: '2022年1月',
      subText: '',
      url: 'https://arxiv.org/abs/2201.01669',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_5_2022.png',
      year: 2022,
    },
    {
      title:
        'Challenges and Opportunities in Deploying COVID-19 Cough AI Systems',
      date: '2021年9月',
      subText: '',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8421112/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September_7_2021.png',
      year: 2021,
    },
    {
      title:
        'Virufy: Global Applicability of Crowdsourced and Clinical Datasets for AI Detection of COVID-19 from Cough',
      date: '2020年11月',
      subText: '',
      url: 'https://arxiv.org/abs/2011.13320',
      contentType: 'publications',
      image: '/images/sevenNews/publications/November_26_2020.png',
      year: 2020,
    },
  ],
};

export default PublicationsContent;
