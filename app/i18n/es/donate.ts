import type { Donate } from '../types/donate';

const donate: Donate = {
  introSection: {
    tag: 'Apoya nuestra misión',
    title: ['Juntos podemos revolucionar', 'salud respiratoria global'],
    text: 'Cada contribución nos acerca a la entrega de herramientas de diagnóstico basadas en inteligencia artificial a pacientes y comunidades de todo el mundo que ofrecen equidad en salud.',
    buttonText: 'Cómo contribuir',
  },
  impactSection: {
    title: 'Tu donación crea un impacto duradero.',
    description:
      'Cada donación ayuda a Virufy a llevar tecnología de salud digital accesible a comunidades desatendidas. Al apoyarnos, estás acelerando la innovación y brindando a los pacientes las herramientas para proteger su salud.',
  },

  pillars: [
    {
      title: 'Ampliar acceso',
      description:
        'Lleva herramientas de cribado de salud impulsadas por IA y sus beneficios a comunidades desatendidas en todo el mundo.',
      icon: '/images/icons/icon-expand-access.png',
    },
    {
      title: 'Investigación avanzada',
      description:
        'Apoyar estudios de vanguardia que mejoren la detección temprana de enfermedades respiratorias.',
      icon: '/images/icons/icon-advance-research.png',
    },
    {
      title: 'Empoderar a los pacientes',
      description:
        'Ayuda a las personas a tomar el control de su salud con información accesible y basada en la ciencia.',
      icon: '/images/icons/icon-empower-patients.png',
    },
  ],
  donateOptions: {
    title: 'Elige cómo te gustaría donar.',
    subtitle:
      'Tu apoyo importa. Selecciona una de las opciones de donación a continuación para comenzar.',
    options: [
      {
        name: 'Donación única',
        description:
          'Haz una sola donación del monto que quieras. Las contribuciones se procesan directamente a través de la cuenta de PayPal de Virufy.',
        buttonText: 'Donar una vez',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
      {
        name: 'Donación mensual',
        description:
          'Aporta un poco cada mes para sostener el avance constante de la investigación. Elige la opción mensual en la página de PayPal.',
        buttonText: 'Donar cada mes',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
    ],
    alternative: {
      text: '¿Prefieres otra forma de donar?',
      linkText: 'Donar en GoFundMe',
      url: 'https://www.gofundme.com/f/donate-virufy',
    },
  },
  banner: {
    title: 'Transparencia en la que puedes confiar.',
    text: [
      'Virufy es una organización sin fines de lucro 501(c)(3). Tus donaciones son deducibles de impuestos cuando corresponda. Estamos comprometidos con la transparencia y la responsabilidad, garantizando que tu donación apoye directamente la investigación, la innovación y el acceso de los pacientes.',
    ],
  },
  matching: {
    title: 'Duplica tu donación con tu empleador.',
    subtitle:
      'Muchos empleadores igualan las donaciones o conceden fondos por las horas de voluntariado. Suele llevar solo unos minutos.',
    steps: [
      {
        title: '1. Consulta el programa de tu empleador',
        description:
          'Pregunta a Recursos Humanos o al equipo de responsabilidad social, o revisa la intranet, si existe un programa de donaciones equivalentes o de subvenciones por voluntariado.',
      },
      {
        title: '2. Busca a Virufy',
        description:
          'En el portal de donaciones (por ejemplo Benevity, YourCause, Bright Funds o CyberGrants), busca «Covid Detection Foundation» o el EIN 85-1865445. Virufy es nuestro nombre comercial.',
      },
      {
        title: '3. Dona y envía la solicitud',
        description:
          'Dona desde el portal, o dona aquí y sube tu recibo al portal. Después, tu empleador revisa la igualación.',
      },
      {
        title: '4. Voluntarios: solicita una subvención',
        description:
          'Si eres voluntario en Virufy, registra tus horas en el mismo portal y solicita una subvención por voluntariado, si tu empleador la ofrece.',
      },
    ],
    programs:
      'Las reglas, los porcentajes de igualación y los plazos los define cada empleador, así que revisa las condiciones de tu programa.',
    note: 'Si Virufy no aparece en tu portal, pide al administrador del programa que la agregue con nuestro EIN.',
  },
  legal: {
    title: 'Datos de nuestra organización sin fines de lucro',
    legalName:
      'Nombre legal: Covid Detection Foundation (nombre comercial Virufy), corporación sin fines de lucro de California',
    einLabel: 'EIN',
    ein: '85-1865445',
    sourceText:
      'Verifica en ProPublica Nonprofit Explorer, basado en datos del IRS',
    sourceUrl:
      'https://projects.propublica.org/nonprofits/organizations/851865445',
  },
};
export default donate;
