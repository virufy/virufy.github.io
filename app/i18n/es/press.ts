import type { PressPageContent } from '../types/press';

const press: PressPageContent = {
  meta: {
    title: 'Kit de prensa | Virufy',
    description:
      'Logotipo, texto de presentación, datos clave, publicaciones y contacto de prensa para quienes informan sobre Virufy.',
  },
  hero: {
    tag: 'Kit de prensa',
    title: 'Kit de prensa de Virufy',
    subtitle:
      'Todo lo que necesitas para informar sobre Virufy: nuestro logotipo, descripciones listas para usar, datos clave con sus fuentes, publicaciones y un contacto de prensa.',
  },
  logo: {
    title: 'Logotipo',
    text: 'Usa el logotipo oficial de Virufy sin cambiar sus colores, proporciones ni espacios.',
    alt: 'Logotipo de Virufy',
    download: 'Descargar logotipo (SVG)',
    usage: 'No deformes, recolores ni agregues efectos al logotipo.',
  },
  boilerplate: {
    title: 'Acerca de Virufy',
    shortLabel: 'Descripción breve (unas 50 palabras)',
    short:
      'Virufy es una organización de investigación sin fines de lucro que desarrolla cribado acústico con IA: sonidos de tos y respiración, analizados en cualquier teléfono inteligente, como complemento escalable y no invasivo de los diagnósticos respiratorios habituales. Fundada en 2020 por estudiantes de Stanford, Virufy está en fase de investigación y no es una prueba médica.',
    longLabel: 'Descripción larga (unas 150 palabras)',
    long: 'Virufy es una organización de investigación sin fines de lucro que desarrolla cribado acústico con IA: sonidos de tos y respiración, analizados en cualquier teléfono inteligente, como complemento escalable y no invasivo de los diagnósticos respiratorios habituales. Nuestra tecnología está en fase de investigación y no es una prueba médica. Virufy fue fundada en 2020, en los primeros días de la pandemia de COVID-19, por un grupo de estudiantes de Stanford. Lo que empezó como un esfuerzo de investigación estudiantil creció hasta convertirse en un reclutamiento mundial de voluntarios y en estudios clínicos. Nuestra misión es lograr que la detección temprana sea accesible, privada y asequible para todos, en especial en regiones de bajos ingresos y poco atendidas. Colaboramos con universidades, ONG y gobiernos para impulsar la investigación y maximizar el impacto global. Virufy está construyendo el mayor conjunto de datos abierto de audios de tos del mundo para avanzar en la investigación en salud respiratoria, con 256 600 pacientes con prueba PCR en estudios clínicos, más de 5 países alcanzados, más de 250 voluntarios activos y más de 10 socios de investigación.',
  },
  facts: {
    title: 'Ficha de datos',
    columns: { fact: 'Dato', value: 'Cifra', source: 'Fuente' },
    rows: [
      {
        fact: 'Año de fundación',
        value: '2020',
        source: 'Nuestra historia',
        sourcePath: '/story',
      },
      {
        fact: 'Tipo de organización',
        value: 'Organización de investigación sin fines de lucro',
        source: 'Página de inicio',
        sourcePath: '',
      },
      {
        fact: 'Pacientes con prueba PCR en estudios clínicos',
        value: '256 600',
        source: 'Página de inicio, Nuestro impacto de un vistazo',
        sourcePath: '',
      },
      {
        fact: 'Países alcanzados',
        value: 'Más de 5',
        source: 'Página de inicio, Nuestro impacto de un vistazo',
        sourcePath: '',
      },
      {
        fact: 'Voluntarios activos',
        value: 'Más de 250',
        source: 'Página de inicio, Nuestro impacto de un vistazo',
        sourcePath: '',
      },
      {
        fact: 'Socios de investigación',
        value: 'Más de 10',
        source: 'Página de inicio, Nuestro impacto de un vistazo',
        sourcePath: '',
      },
    ],
  },
  papers: {
    title: 'Artículos publicados',
    text: 'Artículos revisados por pares, preprints e informes del equipo de Virufy. Los títulos se muestran en el idioma de publicación.',
    allLink: 'Todas las publicaciones',
  },
  talks: {
    title: 'Charlas y eventos',
    text: 'Eventos seleccionados en los que Virufy ha presentado su trabajo.',
    items: [
      {
        title:
          'Abu Dabi Global Healthcare Week: el éxito del cribado respiratorio de Virufy',
        date: 'Junio de 2025',
        path: '/news/uae-adghw-apr-2025',
      },
      {
        title:
          'One Young World: Virufy y la comunidad global de jóvenes líderes',
        date: 'En curso',
        path: '/one-young-world',
      },
    ],
  },
  contact: {
    title: 'Contacto de prensa',
    text: 'Para entrevistas, imágenes o verificación de datos, escribe a nuestro equipo.',
    email: 'info@virufy.org',
  },
};

export default press;
