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
      subText:
        'Este estudio encuestó a 112 voluntarios de Virufy sobre lo que los mantiene motivados cuando todos trabajan a distancia. Quienes se sentían bien apoyados por la organización y sus líderes también expresaron más motivación para continuar. Fue una encuesta única en una sola organización sin fines de lucro, por lo que no puede demostrar que el apoyo cause la motivación.',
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
      subText:
        'Este estudio de caso sigue a un equipo sin fines de lucro de IA para la salud en un programa para startups de la Fundación Nacional de Ciencias de Estados Unidos, a partir de notas de 148 entrevistas con médicos, directivos de empresas, aseguradoras y otras personas. Lo que escuchó el equipo, sobre todo acerca de los presupuestos ajustados, lo llevó a cambiar dos veces su plan de negocio. Se trata de un solo equipo, por lo que la experiencia de otras startups puede ser distinta.',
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
      subText:
        'Este documento técnico explica cómo Virufy espera que las grabaciones de tos hechas con un teléfono inteligente ayuden algún día en el cribado de enfermedades respiratorias, y cómo aborda la privacidad y la ética. El uso para enfermedades como la gripe, la tuberculosis y el asma se describe como una posibilidad futura. Es un informe de Virufy, no un estudio revisado por pares.',
      url: '/en/publications/virufy-white-paper-2026',
      contentType: 'publications',
      image: '/images/sevenNews/publications/June2026-Publications.png',
      year: 2026,
    },
    {
      title:
        'Análisis de tos eficiente en datos mediante aprendizaje activo y segmentación',
      date: 'Marzo de 2026',
      subText:
        'Este artículo de Virufy describe una forma de entrenar la IA con pocos datos de tos: el software primero localiza cada tos en la grabación, y se revisan antes los ejemplos que más pueden enseñarle. En una pequeña prueba interna en India, clasificó mal a un paciente al buscar señales de EPOC, una enfermedad pulmonar crónica (96% de exactitud). Son resultados iniciales de un grupo pequeño, y el artículo no ha sido revisado por pares.',
      url: 'https://virufy.org/en/publications/data-efficient-cough-ai/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/march_8_2026.png',
      year: 2026,
    },
    {
      title:
        'Improving Clinical Trial Enrollment for Smartphone-Based AI Data Collection: A Methodological Analysis of Nudge-Based Interventions',
      date: 'Diciembre 2025',
      subText:
        'Este estudio comparó tres formas de invitar a pacientes a compartir grabaciones de tos para investigar la COVID-19. Las llamadas automáticas inscribieron a 247,450 de los 256,600 pacientes con prueba PCR; la invitación en persona logró una tasa de inscripción mayor, pero exigió mucho más tiempo del personal, y los folletos atrajeron a muy pocas personas. Aún se necesitan ensayos controlados para confirmar qué método funciona mejor.',
      url: 'https://sabeconomics.org/ojs/index.php/jbep/article/view/232',
      contentType: 'publications',
      image: '/images/sevenNews/publications/December_21_2025.png',
      year: 2025,
    },
    {
      title:
        'Hierarchical Multi-modal Transformer for Automatic Detection of COVID-19',
      date: 'Agosto 2022',
      subText:
        'Este artículo de congreso presenta un modelo de IA que analiza grabaciones de tos junto con información del paciente para buscar señales de COVID-19. Los autores informan resultados entre los mejores de ese momento en dos colecciones públicas de grabaciones, Coswara y COUGHVID. Las pruebas usaron grabaciones ya existentes, por lo que no muestran cómo funcionaría el modelo en la atención médica diaria.',
      url: 'https://dl.acm.org/doi/10.1145/3556384.3556414',
      contentType: 'publications',
      image: '/images/sevenNews/publications/October_29_2022.png',
      year: 2022,
    },
    {
      title:
        'Using a Novel COVID-19 Calculator to Measure Positive U.S. Socio-Economic Impact of a COVID-19 Pre-Screening Solution (AI/ML)',
      date: 'Enero 2022',
      subText:
        'Este preprint presenta una calculadora para estimar cuánto podría aportar a Estados Unidos una herramienta de IA para el cribado previo de la COVID-19 a partir de la tos, en aspectos como gastos de salud, empleos y vidas. Cada usuario puede introducir sus propios datos. Las cifras de ejemplo suponen mejoras del 0.1% o del 1%, no resultados medidos, y el artículo aún no ha sido revisado por pares.',
      url: 'https://arxiv.org/abs/2201.11109',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_21_2022.png',
      year: 2022,
    },
    {
      title:
        'Using Deep Learning with Large Aggregated Datasets for COVID-19 Classification from Cough',
      date: 'Enero 2022',
      subText:
        'Este preprint evaluó si la IA puede distinguir la tos de personas con COVID-19 de otras toses, con unas 16,000 toses etiquetadas de colecciones públicas y clínicas. En grabaciones reservadas para la prueba, el mejor modelo obtuvo 0.79, donde 0.5 equivale al azar y 1.0 es perfecto, y los modelos tendieron a mejorar con más datos. La mayoría de las etiquetas de entrenamiento no estaban verificadas, y el artículo aún no ha sido revisado por pares.',
      url: 'https://arxiv.org/abs/2201.01669',
      contentType: 'publications',
      image: '/images/sevenNews/publications/January_5_2022.png',
      year: 2022,
    },
    {
      title:
        'Challenges and Opportunities in Deploying COVID-19 Cough AI Systems',
      date: 'Septiembre 2021',
      subText:
        'Esta carta al editor explica por qué las herramientas de IA que buscan la COVID-19 en la tos no eran de uso generalizado en 2021. Señala conjuntos de grabaciones pequeños o de baja calidad, normas de privacidad y una aprobación regulatoria difícil, y pide datos abiertos y estándares comunes. Es un comentario de los autores, no un estudio con resultados nuevos.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8421112/',
      contentType: 'publications',
      image: '/images/sevenNews/publications/September_7_2021.png',
      year: 2021,
    },
    {
      title:
        'Virufy: Global Applicability of Crowdsourced and Clinical Datasets for AI Detection of COVID-19 from Cough',
      date: 'Noviembre 2020',
      subText:
        'Este preprint entrenó la IA con grabaciones de tos compartidas públicamente y luego la probó con toses de América Latina y de dos clínicas del sur de Asia. En una escala donde 0.5 equivale al azar y 1.0 es perfecto, obtuvo 0.77 en grabaciones de las colecciones originales, cerca de 0.72 en América Latina y en una clínica, y 0.59 en una clínica más ruidosa. Los autores señalan que sus conjuntos de datos eran pequeños, y el artículo aún no ha sido revisado por pares.',
      url: 'https://arxiv.org/abs/2011.13320',
      contentType: 'publications',
      image: '/images/sevenNews/publications/November_26_2020.png',
      year: 2020,
    },
  ],
};

export default PublicationsContent;
