// Need to be translated to ES
import type { PublicationsPage } from '../types/publications';

const PublicationsContent: PublicationsPage = {
  hero: {
    title: 'Publicaciones de Virufy',
    subtitle:
      'Explora nuestra investigación revisada por pares, publicaciones académicas y estudios científicos que avanzan en el campo de la detección de enfermedades respiratorias impulsada por IA mediante tecnología innovadora de análisis de la tos.',
    bgImage: '/images/icons/icon-news-bg.png',
    tag: 'Investigación',
    tagIcon: '/images/icons/icon-research.png',
  },
  pillSelector: {
    options: [
      { id: 'news', label: 'Noticias' },
      { id: 'publications', label: 'Publicaciones' },
      { id: 'blogs', label: 'Blogs' },
    ],
    defaultOption: 'publications',
  },

  filters: {
    filterByYearLabel: 'Filtrar:',
    allYearsOption: 'Todos los años',
    sortByLabel: 'Ordenar:',
    newestFirst: 'Del más nuevo al más antiguo',
    oldestFirst: 'Del más antiguo al más nuevo',
  },

  section5: {
    title: '¿Te inspiró el trabajo? Ayuda a dar forma a lo que viene después.',
    text: 'Únete a investigadores, diseñadores, ingenieros y defensores que trabajan juntos para promover la salud respiratoria global.',
    button: 'Únete a nuestro equipo',
  },

  emptyMessage:
    'No se encontraron artículos de noticias con los filtros seleccionados.',

  newsCards: [
    {
      title:
        'Organizational and leadership support and its relationship to volunteer motivation in a remote-first nonprofit startup',
      date: 'Julio de 2026',
      subText: '',
      url: 'https://link.springer.com/article/10.1186/s43093-026-00914-6',
      contentType: 'publications',
      linkText: 'Leer más',
      image: '/images/sevenNews/publications/September2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'The Double Pivot: A Mixed-Methods Case Study of the NSF I-Corps Customer Discovery Process in a University-Spun Health AI Venture',
      date: 'Julio de 2026',
      subText: '',
      url: 'https://onlinelibrary.wiley.com/doi/10.1002/jsc.70107',
      contentType: 'publications',
      linkText: 'Leer más',
      image: '/images/sevenNews/publications/July2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'Diagnóstico acústico impulsado por IA para la salud respiratoria global',
      date: 'Junio de 2026',
      subText: '',
      url: '/en/publications/virufy-white-paper-2026',
      contentType: 'publications',
      image: '/images/sevenNews/publications/June2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'Análisis de tos eficiente en datos mediante aprendizaje activo y segmentación',
      date: 'Marzo de 2026',
      subText: '',
      url: 'https://virufy.org/en/publications/data-efficient-cough-ai/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/march_8_2026.png',
      year: 2026,
    },
    {
      title:
        'Improving Clinical Trial Enrollment for Smartphone-Based AI Data Collection: A Methodological Analysis of Nudge-Based Interventions',
      date: 'Diciembre 2025',
      subText: '',
      url: 'https://sabeconomics.org/ojs/index.php/jbep/article/view/232',
      contentType: 'publications',
      image: '/images/sevenNews/publications/December_21_2025.png',
      year: 2025,
    },
    {
      title:
        'Hierarchical Multi-modal Transformer for Automatic Detection of COVID-19',
      date: 'Agosto 2022',
      subText: '',
      url: 'https://dl.acm.org/doi/10.1145/3556384.3556414',
      contentType: 'publications',
      image: '/images/sevenNews/publications/October_29_2022.png',
      year: 2022,
    },
    {
      title:
        'Using a Novel COVID-19 Calculator to Measure Positive U.S. Socio-Economic Impact of a COVID-19 Pre-Screening Solution (AI/ML)',
      date: 'Enero 2022',
      subText: '',
      url: 'https://arxiv.org/abs/2201.11109',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_21_2022.png',
      year: 2022,
    },
    {
      title:
        'Using Deep Learning with Large Aggregated Datasets for COVID-19 Classification from Cough',
      date: 'Enero 2022',
      subText: '',
      url: 'https://arxiv.org/abs/2201.01669',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_5_2022.png',
      year: 2022,
    },
    {
      title:
        'Challenges and Opportunities in Deploying COVID-19 Cough AI Systems',
      date: 'Septiembre 2021',
      subText: '',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8421112/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September_7_2021.png',
      year: 2021,
    },
    {
      title:
        'Virufy: Global Applicability of Crowdsourced and Clinical Datasets for AI Detection of COVID-19 from Cough',
      date: 'Noviembre 2020',
      subText: '',
      url: 'https://arxiv.org/abs/2011.13320',
      contentType: 'publications',
      image: '/images/sevenNews/publications/November_26_2020.png',
      year: 2020,
    },
  ],
};

export default PublicationsContent;
