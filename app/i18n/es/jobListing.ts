import { type JobListing } from '../types/jobListing';

const jobListing: JobListing = {
  title: {
    before: 'Ayuda a dar forma al futuro de ',
    highlight: 'la salud respiratoria',
    after: '',
  },
  subtitle:
    'Únete a nuestro equipo global de innovadores, investigadores y defensores de la salud que trabajan para que la detección temprana basada en IA sea accesible para todos.',
  titlebuttonText: 'Explorar oportunidades',
  tag: 'Únete a nuestro equipo',
  modal: {
    closeLabel: 'Cerrar ventana',
    text:
      '¿Entiendes que todos estos puestos son sin remuneración y voluntarios?',
    yes: 'Sí',
    no: 'No',
  },
  placeholder: 'Buscar un puesto...',
  positiontitle: 'Posiciones abiertas',
  positionsubtitle:
    'Si un puesto te interesa, nos encantaría saber de ti. Damos la bienvenida a colaboradores de todos los orígenes y valoramos experiencias diversas.',
  applyButtonText: 'Postularse',
  Banner: {
    title: '¿No ves un ajuste perfecto?',
    text:
      'Siempre estamos buscando personas apasionadas que compartan nuestra misión. Envíanos tu currículum y cuéntanos cómo te gustaría contribuir a avanzar la salud respiratoria global.',
    buttonText: 'Ponte en contacto',
    contactTitle: 'Contáctanos',
    emailText: 'Envíanos un correo a',
    closeText: 'Cerrar',
    url: '/donate',
  },
  jobDetailSectionTitles: {
    responsibilities: 'Responsabilidades',
    desiredSkills: 'Habilidades deseadas',
    minQualifications: 'Calificaciones mínimas',
    hours: 'Horas',
    questions: '¿Preguntas?',
    applyButtonText: 'Postularse para este puesto',
  },
  jobList: [
    {
      category: 'Gestión',
      positions: [
        {
          title: 'Pasante de Dirección Ejecutiva',
          remote: 'Remoto',
          id: 'us-executive-intern',
          region: 'US',
        },
        {
          title: 'Líder de Adopción de IA',
          remote: 'Remoto',
          id: 'us-ai-adoption-lead',
          region: 'US',
        },
        {
          title: 'Gestor de proyectos del equipo web',
          remote: 'Remoto',
          id: 'us-web-team-project-manager',
          region: 'US',
        },
        {
          title: 'Gerente de Proyectos',
          remote: 'Remoto',
          id: 10,
          region: 'US',
        },
        {
          title: 'Gerente de Producto',
          remote: 'Remoto',
          id: 11,
          region: 'US',
        },
        {
          title: 'Gerente de Proyectos',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-project-manager',
          region: 'UAE',
        },
        {
          title: 'Pasante de Dirección Ejecutiva',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-executive-intern',
          region: 'UAE',
        },
        {
          title: 'Líder de Adopción de IA',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-ai-adoption-lead',
          region: 'UAE',
        },
        {
          title: 'Líder de Adopción de IA',
          remote: 'Remoto o Japón',
          id: 'jp-ai-adoption-lead',
          region: 'JP',
        },
      ],
    },
    {
      category: 'Recursos Humanos',
      positions: [
        {
          title: 'Líder de Recursos Humanos',
          remote: 'Remoto',
          id: 'us-hr-lead',
          region: 'US',
        },
        {
          title: 'Socio de Recursos Humanos',
          remote: 'Remoto',
          id: 12,
          region: 'US',
        },
        {
          title: 'Asistente Administrativo de Recursos Humanos',
          remote: 'Remoto',
          id: 13,
          region: 'US',
        },
        {
          title: 'Reclutador Técnico',
          remote: 'Remoto',
          id: 14,
          region: 'US',
        },
        {
          title: 'Socio de Recursos Humanos',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-hr-business-partner',
          region: 'UAE',
        },
        {
          title: 'Asistente Administrativo de Recursos Humanos',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-hr-administrative-assistant',
          region: 'UAE',
        },
        {
          title: 'Reclutador Técnico',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-technical-recruiter',
          region: 'UAE',
        },
        {
          title: 'Socio de Recursos Humanos',
          remote: 'Remoto o Japón',
          id: 'jp-hr-business-partner',
          region: 'JP',
        },
        {
          title: 'Asistente Administrativo de Recursos Humanos',
          remote: 'Remoto o Japón',
          id: 'jp-hr-administrative-assistant',
          region: 'JP',
        },
        {
          title: 'Reclutador Técnico',
          remote: 'Remoto o Japón',
          id: 'jp-technical-recruiter',
          region: 'JP',
        },
      ],
    },
    {
      category: 'General',
      positions: [
        {
          title: 'Solicitud de empleo general',
          remote: 'Remoto',
          id: 26,
          region: 'US',
        },
        {
          title: 'Solicitud de empleo general',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-general-job-application',
          region: 'UAE',
        },
        {
          title: 'Solicitud de empleo general',
          remote: 'Remoto o Japón',
          id: 'jp-general-job-application',
          region: 'JP',
        },
      ],
    },
    {
      category: 'Datos',
      positions: [
        {
          title: 'Pasante en Privacidad de Datos',
          remote: 'Remoto',
          id: 7,
          region: 'US',
        },
        {
          title: 'Científico de Datos Asociado',
          remote: 'Remoto',
          id: 8,
          region: 'US',
        },
        {
          title: 'Pasante en Privacidad de Datos',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-data-privacy-intern',
          region: 'UAE',
        },
        {
          title: 'Científico de Datos Asociado',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-associate-data-scientist',
          region: 'UAE',
        },
        {
          title: 'Pasante en Privacidad de Datos',
          remote: 'Remoto o Japón',
          id: 'jp-data-privacy-intern',
          region: 'JP',
        },
        {
          title: 'Científico de Datos Asociado',
          remote: 'Remoto o Japón',
          id: 'jp-associate-data-scientist',
          region: 'JP',
        },
      ],
    },
    {
      category: 'Legal',
      positions: [
        {
          title: 'Abogado Corporativo (Orientado a TI)',
          remote: 'Remoto',
          id: 15,
          region: 'US',
        },
        {
          title: 'Abogado Corporativo (Orientado a TI)',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-corporate-attorney-it-oriented',
          region: 'UAE',
        },
        {
          title: 'Abogado Corporativo (Orientado a TI)',
          remote: 'Remoto o Japón',
          id: 'jp-corporate-attorney-it-oriented',
          region: 'JP',
        },
      ],
    },
    {
      category: 'Marketing',
      positions: [
        {
          title: 'Asistente de marketing',
          remote: 'Remoto',
          id: 'us-marketing-associate',
          region: 'US',
        },
      ],
    },
    {
      category: 'Ingeniería',
      positions: [
        {
          title: 'Desarrollador web',
          remote: 'Remoto',
          id: 'us-web-developer',
          region: 'US',
        },
        {
          title: 'Ingeniero de aprendizaje automático',
          remote: 'Remoto',
          id: 2,
          region: 'US',
        },
        {
          title: 'Ingeniero de aprendizaje automático (Modelado)',
          remote: 'Remoto',
          id: 3,
          region: 'US',
        },
        {
          title: 'Ingeniero de Procesamiento de Señales de Audio',
          remote: 'Remoto',
          id: 4,
          region: 'US',
        },
        {
          title: 'Ingeniero de Software',
          remote: 'Remoto',
          id: 1,
          region: 'US',
        },
        {
          title: 'Ingeniero DevOps',
          remote: 'Remoto',
          id: 5,
          region: 'US',
        },
        {
          title: 'Ingeniero de Seguridad Informática',
          remote: 'Remoto',
          id: 6,
          region: 'US',
        },
        {
          title: 'Diseñador de UX',
          remote: 'Remoto',
          id: 'us-ux-designer',
          region: 'US',
        },
        {
          title: 'Pasante de Aprendizaje Automático y Ciencia de Datos',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-machine-learning-data-science-intern',
          region: 'UAE',
        },
        {
          title:
            'Pasante de Infraestructura en la Nube y Seguridad (DevSecOps)',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-cloud-infrastructure-security-engineer-intern-devsecops',
          region: 'UAE',
        },
        {
          title:
            'Pasante de Desarrollo de Aplicaciones Móviles (Mobile App Developer Intern)',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-mobile-app-developer-intern',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de aprendizaje automático',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-machine-learning-engineer',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de aprendizaje automático (Modelado)',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-machine-learning-engineer-modeling',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de Procesamiento de Señales de Audio',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-audio-signal-processing-engineer',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de Software',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-software-engineer',
          region: 'UAE',
        },
        {
          title: 'Ingeniero DevOps',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-devops-engineer',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de Seguridad Informática',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-infosec-engineer',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de aprendizaje automático',
          remote: 'Remoto o Japón',
          id: 'jp-machine-learning-engineer',
          region: 'JP',
        },
        {
          title: 'Ingeniero de aprendizaje automático (Modelado)',
          remote: 'Remoto o Japón',
          id: 'jp-machine-learning-engineer-modeling',
          region: 'JP',
        },
        {
          title: 'Ingeniero de Procesamiento de Señales de Audio',
          remote: 'Remoto o Japón',
          id: 'jp-audio-signal-processing-engineer',
          region: 'JP',
        },
        {
          title: 'Ingeniero de Software',
          remote: 'Remoto o Japón',
          id: 'jp-software-engineer',
          region: 'JP',
        },
        {
          title: 'Ingeniero DevOps',
          remote: 'Remoto o Japón',
          id: 'jp-devops-engineer',
          region: 'JP',
        },
        {
          title: 'Ingeniero de Seguridad Informática',
          remote: 'Remoto o Japón',
          id: 'jp-infosec-engineer',
          region: 'JP',
        },
      ],
    },
    {
      category: 'Tecnología de la Información (TI)',
      positions: [
        {
          title: 'Programador Python',
          remote: 'Remoto',
          id: 18,
          region: 'US',
        },
        {
          title: 'Redactor Técnico',
          remote: 'Remoto',
          id: 19,
          region: 'US',
        },
        {
          title: 'Ingeniero de Aseguramiento de Calidad',
          remote: 'Remoto',
          id: 20,
          region: 'US',
        },
        {
          title: 'Desarrollador AWS',
          remote: 'Remoto',
          id: 21,
          region: 'US',
        },
        {
          title: 'Arquitecto AWS',
          remote: 'Remoto',
          id: 22,
          region: 'US',
        },
        {
          title: 'Ingeniero AWS',
          remote: 'Remoto',
          id: 23,
          region: 'US',
        },
        {
          title: 'Ingeniero de la Nube',
          remote: 'Remoto',
          id: 24,
          region: 'US',
        },
        {
          title: 'Administrador Unix',
          remote: 'Remoto',
          id: 25,
          region: 'US',
        },
        {
          title: 'Analista de Negocios',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-business-analyst',
          region: 'UAE',
        },
        {
          title: 'Programador Python',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-python-programmer',
          region: 'UAE',
        },
        {
          title: 'Redactor Técnico',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-technical-writer',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de Aseguramiento de Calidad',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-quality-assurance-engineer',
          region: 'UAE',
        },
        {
          title: 'Desarrollador AWS',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-aws-developer',
          region: 'UAE',
        },
        {
          title: 'Arquitecto AWS',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-aws-architect',
          region: 'UAE',
        },
        {
          title: 'Ingeniero AWS',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-aws-engineer',
          region: 'UAE',
        },
        {
          title: 'Ingeniero de la Nube',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-cloud-engineer',
          region: 'UAE',
        },
        {
          title: 'Administrador Unix',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-unix-administrator',
          region: 'UAE',
        },
        {
          title: 'Programador Python',
          remote: 'Remoto o Japón',
          id: 'jp-python-programmer',
          region: 'JP',
        },
        {
          title: 'Redactor Técnico',
          remote: 'Remoto o Japón',
          id: 'jp-technical-writer',
          region: 'JP',
        },
        {
          title: 'Ingeniero de Aseguramiento de Calidad',
          remote: 'Remoto o Japón',
          id: 'jp-quality-assurance-engineer',
          region: 'JP',
        },
        {
          title: 'Desarrollador AWS',
          remote: 'Remoto o Japón',
          id: 'jp-aws-developer',
          region: 'JP',
        },
        {
          title: 'Arquitecto AWS',
          remote: 'Remoto o Japón',
          id: 'jp-aws-architect',
          region: 'JP',
        },
        {
          title: 'Ingeniero AWS',
          remote: 'Remoto o Japón',
          id: 'jp-aws-engineer',
          region: 'JP',
        },
        {
          title: 'Ingeniero de la Nube',
          remote: 'Remoto o Japón',
          id: 'jp-cloud-engineer',
          region: 'JP',
        },
        {
          title: 'Administrador Unix',
          remote: 'Remoto o Japón',
          id: 'jp-unix-administrator',
          region: 'JP',
        },
      ],
    },
    {
      category: 'Recaudación de fondos',
      positions: [
        {
          title: 'Redactor/a de Subvenciones',
          remote: 'Remoto o Dubái, EAU',
          id: 'uae-grant-writer',
          region: 'UAE',
        },
        {
          title: 'Redactor/a de Subvenciones',
          remote: 'Remoto o Japón',
          id: 'jp-grant-writer',
          region: 'JP',
        },
      ],
    },
  ],
  regions: {
    US: 'EE. UU. y global',
    UAE: 'EAU',
    JP: 'Japón',
  },
};

export default jobListing;
