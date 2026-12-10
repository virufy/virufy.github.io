import { type Footer } from '../types/footer';

const footer: Footer = {
  cookiePolicy: {
    title: 'Política de Cookies',
    lastUpdated: 'Última actualización: 10 de diciembre de 2026',
    analyticsNotice:
      'Usamos Google Analytics 4 solo después de que aceptes las cookies. Google Signals y la personalización de anuncios están desactivados. Respetamos Global Privacy Control (GPC) como una denegación hasta que hagas una elección, y puedes cambiarla en cualquier momento con el enlace «Configuración de cookies» del pie de página. Usamos Hotjar solo en la página de demostración y solo si aceptas. No usamos Meta Pixel, X Pixel ni etiquetas de Google Ads.',
    body: [
      {
        question: 'Qué utiliza este sitio web',
        answer: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'Esta lista se comprobó cargando todas las páginas del sitio en un navegador sin ninguna elección previa. Se actualiza cuando el sitio cambia.' }],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'Estrictamente necesarias (siempre activas)' },
              { type: 'text', text: ': «CookieConsent» (almacenamiento del navegador, propia, se conserva hasta que lo borres) recuerda tu elección sobre cookies. «lang-redirected» y «lang-redirect-code» (almacenamiento del navegador, propias, se conservan hasta que las borres) recuerdan tu idioma. La página de demostración guarda «i18nextLng» y «predictionDisease» (almacenamiento del navegador, propias) con el mismo fin. Cuando se muestra una ventana de anuncio, una cookie propia como «world_lung_day_modal_closed» recuerda durante 30 días que la cerraste.' },
            ],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'Analíticas, solo si aceptas' },
              { type: 'text', text: ': Google Analytics 4 (Google LLC) establece las cookies propias «_ga» y «_ga_ZV5G86ZDRG», cada una durante un máximo de 2 años, y envía las visitas a las páginas a Google. Google Signals y la personalización de anuncios están desactivados. Solo en la página de demostración (/demo) también se carga Hotjar (Hotjar Ltd.), que establece las cookies propias «_hjSessionUser_1878866» (1 año) y «_hjSession_1878866» (30 minutos). Si eliges Rechazar, o retiras el consentimiento más tarde, esto se detiene y se eliminan estas cookies.' },
            ],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'Estadísticas del alojamiento, sin cookies' },
              { type: 'text', text: ': nuestro proveedor de alojamiento, Cloudflare, añade un pequeño script (Cloudflare Web Analytics) que informa a Cloudflare del rendimiento de carga de las páginas y del número de visitas. No establece cookies y no se usa para publicidad ni para seguirte entre sitios web.' },
            ],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'Lo que no usamos' },
              { type: 'text', text: ': cookies de publicidad o marketing, píxeles de redes sociales, herramientas de grabación de sesiones y vídeos incrustados que establezcan cookies. Las fuentes se sirven desde este sitio web, salvo en la página de demostración, que aún carga Google Fonts desde Google.' },
            ],
          },
        ],
      },
      {
        question: 'Preguntas generales',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'La Fundación para la Detección del Covid (“Virufy”, “nosotros” o “nuestro”), una corporación sin fines de lucro de California ubicada en 4546, El Camino Real, B10 #614, Los Altos, código postal 94022, Estados Unidos de América, respeta tu privacidad y se compromete a procesar tu información personal de acuerdo con la ley. Esta Política de Cookies (“Política”) explica cómo Virufy utiliza cookies y tecnologías similares para procesar tu información personal que nos proporcionas cuando visitas nuestro sitio web (www.virufy.org) (“Sitio web”) o participas en nuestra encuesta de investigación para la compilación de un conjunto de datos necesario para el desarrollo de algoritmos de inteligencia artificial (IA) para la detección de COVID-19 basada en dispositivos.',
              },
            ],
          },

          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Para usuarios ubicados en:',
              },
            ],
          },

          // Europe
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Europa',
              },
              {
                type: 'text',
                text: ': Esta política de cookies será tratada bajo el Considerando 30 del Reglamento General de Protección de Datos 2016/679 de la Unión Europea (el “GDPR”).',
              },
            ],
          },

          // Spain
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'España',
              },
              {
                type: 'text',
                text: ': Esta política de cookies será tratada bajo el Considerando 30 del Reglamento General de Protección de Datos 2016/679 de la Unión Europea (el “GDPR”) y bajo el Artículo 22 de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSICE).',
              },
            ],
          },

          // Argentina
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Argentina',
              },
              {
                type: 'text',
                text: ': Esta política de cookies será tratada bajo la Ley Argentina 25.326 de Protección de Datos Personales.',
              },
            ],
          },

          // Brazil
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Brazil',
              },
              {
                type: 'text',
                text: ': Esta política de cookies será tratada bajo la Ley General de Protección de Datos Personales, número 13.709 / 2018 de Brasil (la “LGPD”).',
              },
            ],
          },

          // Colombia
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Colombia',
              },
              {
                type: 'text',
                text: ': Esta política de cookies será tratada bajo la Ley Colombiana 1581 de 2012.',
              },
            ],
          },

          // United Mexican States
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Estados Unidos Mexicanos',
              },
              {
                type: 'text',
                text: ': Esta política de cookies se considerará parte del Aviso de Privacidad de Virufy y será tratada bajo la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Siempre que se haga referencia a “Política de Privacidad” en el presente documento, se entiende de manera intercambiable el término “Aviso de Privacidad”.',
              },
            ],
          },

          // Bolivia
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Bolivia',
              },
              {
                type: 'text',
                text: ': Esta política de cookies será tratada bajo la ley boliviana.',
              },
            ],
          },

          // Peru
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Perú',
              },
              {
                type: 'text',
                text: ': Esta política de cookies será tratada bajo la ley peruana.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Virufy es el “responsable del tratamiento” y el encargado de tu información personal recopilada de acuerdo con esta Política de Cookies. Para obtener más información sobre cómo usamos, almacenamos, divulgamos y procesamos los datos personales que obtenemos a través del uso de nuestro Sitio web, visita nuestra Política de Privacidad.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Cuando accedas por primera vez a nuestro Sitio web, recibirás un mensaje informándote que se utilizan cookies y tecnologías similares. Al hacer clic en "Usar solo cookies necesarias" o "Permitir todas las cookies", confirmas que entiendes y aceptas el uso de estas tecnologías, como se describe en esta Política de Cookies.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Si tienes alguna consulta o queja con respecto a nuestra Política de Cookies, contáctanos por correo electrónico a ',
              },
              {
                type: 'link',
                text: 'study@virufy.org',
                href: 'mailto:study@virufy.org',
              },
              {
                type: 'text',
                text: '. Nuestro equipo responderá dentro de los 30 días hábiles siguientes a la recepción de tu solicitud.',
              },
            ],
          },
        ],
      },
      {
        question: '¿Qué son las Cookies?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Las cookies son archivos de texto que contienen pequeños fragmentos de datos que se almacenan en tu computadora o dispositivo móvil cada vez que accedes a un sitio web. Se utilizan para hacer que los sitios web funcionen o lo hagan de manera más eficiente, así como para proporcionar información a los propietarios del sitio. Las cookies mejoran la experiencia del usuario permitiendo que los sitios web las lean y escriban, lo que les permite reconocer a los visitantes y recordar información importante que hace más conveniente el uso del sitio web.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Las cookies establecidas por el propietario del sitio web (en este caso, Virufy) se denominan "cookies de origen". Las cookies establecidas por terceros se denominan "cookies de terceros". Las cookies de terceros permiten que se proporcionen funcionalidades o características de terceros dentro del Sitio web (por ejemplo, análisis).',
              },
            ],
          },
        ],
      },
      {
        question: '¿Cómo usamos las Cookies?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Las cookies son mensajes que los servidores web envían a los navegadores web cuando visitas sitios web. Las cookies se usan más comúnmente para rastrear la actividad en el sitio web, las compras en línea, recordar tus preferencias y mejorar tu experiencia de usuario mediante páginas personalizadas.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Podemos utilizar los siguientes tipos de Cookies* para hacer que el sitio web sea más fácil de usar:',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Cookies Esenciales',
              },
              {
                type: 'text',
                text: ': El Sitio web puede usar cookies técnicas para llevar a cabo actividades que son estrictamente necesarias para el funcionamiento o la entrega de servicios. Incluyen, por ejemplo, cookies que te permiten acceder a áreas seguras del sitio web. Usamos estas cookies para obtener el consentimiento necesario para procesar los datos.',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Cookies de Preferencias',
              },
              {
                type: 'text',
                text: ': Estas cookies permiten que un sitio web recuerde información que cambia la forma en que el sitio se comporta o se ve, como tu idioma preferido o la región en la que te encuentras.',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Cookies de Rendimiento',
              },
              {
                type: 'text',
                text: ': También conocidas como cookies de análisis, estas cookies pueden ser utilizadas para recopilar información sobre tu uso del Sitio web y hacerlo más fácil de usar. El uso de cookies analíticas incluye, entre otros, distinguir a los usuarios y entender los patrones generales de uso del Sitio web. Utilizamos esta información de forma agregada para mejorar el funcionamiento de nuestro Sitio.',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Cookies de Marketing',
              },
              {
                type: 'text',
                text: ': Estas cookies se utilizan para rastrear a los visitantes a través de sitios web. La intención es mostrar anuncios que sean relevantes y atractivos para el usuario individual y, por tanto, más valiosos para los editores y anunciantes de terceros. Estas cookies se pueden eliminar o bloquear ajustando la configuración de tu navegador (consulta "¿Cómo puedes controlar las Cookies?" más abajo). Alternativamente, sigue este enlace para ',
              },
              {
                type: 'link',
                text: 'excluirte de Google Analytics',
                href: 'https://tools.google.com/dlpage/gaoptout',
              },
              {
                type: 'text',
                text: '.',
              },
            ],
          },
        ],
      },
      {
        question: '¿Cómo puedes controlar las Cookies?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Tienes el derecho de decidir si aceptas o rechazas las cookies. No estás obligado a aceptarlas y puedes retirar tu consentimiento en cualquier momento. Ten en cuenta que las cookies esenciales no se pueden rechazar, ya que son estrictamente necesarias para brindarte los servicios de nuestro Sitio web.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Al utilizar nuestro Banner de Consentimiento de Cookies, puedes seleccionar las categorías de cookies que deseas aceptar o rechazar. El Banner de Consentimiento de Cookies se encuentra en la notificación emergente y en nuestro Sitio web. Puedes cambiar o revocar tu consentimiento directamente desde el sitio web haciendo clic en "Configuración de cookies" al pie de la página.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Si decides no hacer clic en "¡Entendido!" o no cierras el mensaje, aún puedes utilizar nuestro Sitio web. También puedes rechazar cookies de este Sitio web en cualquier momento activando la configuración en tu navegador que te permite rechazarlas.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Consulta los siguientes enlaces para obtener información útil sobre los navegadores más populares:',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Apple Safari',
                href: 'https://support.apple.com/en-us/105082',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Google Chrome',
                href: 'https://support.google.com/chrome/answer/95647?co=GENIE.Platform%3DDesktop&hl',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Microsoft Edge',
                href: 'https://support.microsoft.com/en-us/help/10607/microsoft-edge-view-delete-browser-history',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Microsoft Internet Explorer',
                href: 'https://support.microsoft.com/en-gb/help/17442/windows-internet-explorer-delete-manage-cookies',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Mozilla Firefox',
                href: 'https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Opera',
                href: 'https://blogs.opera.com/news/2015/08/how-to-manage-cookies-in-opera/',
              },
            ],
          },
        ],
      },
      {
        question: 'Modificaciones a esta Política de Cookies',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Podemos actualizar esta Política de Cookies ocasionalmente para reflejar, por ejemplo, cambios en las cookies que utilizamos o por otros motivos operativos, legales o regulatorios. Dado que no recopilamos datos personales como tu dirección IP, correo electrónico ni ninguna otra forma de contacto, y por lo tanto no tenemos forma de comunicarnos contigo por tu seguridad, te recomendamos revisar periódicamente esta Política de Cookies para mantenerte informado sobre nuestro uso de cookies y tecnologías relacionadas.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'La fecha en la parte superior de esta Política de Cookies indica cuándo fue actualizada por última vez.',
              },
            ],
          },
        ],
      },
      {
        question: '¿Cómo puedes contactarnos si tienes preguntas?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Si tienes alguna inquietud relacionada con nuestro uso de cookies u otras tecnologías, por favor contáctanos en ',
              },
              {
                type: 'link',
                text: 'study@virufy.org',
                href: 'mailto:study@virufy.org',
              },
              {
                type: 'text',
                text: '.',
              },
            ],
          },
        ],
      },
    ],
  },
  privacyPolicy: {
    title: 'Política de Privacidad',
    body: [
      {
        question: 'Argentina',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1Fef7l77QP3EZboej6mw_q7fBNrayvs03/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Bolivia',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1ZSrRivk4YJyyDioqYeAsz0fgNAP3UwVn/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Brazil',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1Zl9QO-Dliik84xjuXCdFGcDOk5GytXr1/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Colombia',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1eQOx81C5e5CoESYsEnrE9sWhCkTMDPEq/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Grecia',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1lMVygBx3pV_lZBhFtZe5go4UM4mFt0qP/view',
              },
            ],
          },
        ],
      },
      {
        question: 'México',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1Qr3cFttfhjUoKxLcQrVEhsuO-OJ6VE0_/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Perú',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1UgN2Bu2XIvv2YirLRYloSPlbYln_uzf9/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Estados Unidos',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1EB_9q8nSxvJXWMtCfxCWmisM-n03TJYz/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Europa',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1EB_9q8nSxvJXWMtCfxCWmisM-n03TJYz/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Japón',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/11RTMmnHW4SqHNf7htr3xuSi-o2v2vWlp/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Otros países',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Política de Privacidad',
                href: 'https://drive.google.com/file/d/1hnxvDJ5qHBnUi7cnkNdyD4PuWMz8Ntss/view',
              },
            ],
          },
        ],
      },
    ],
  },
  personalInfo: {
    title: 'No Vendas Mi Información Personal',
    body: [
      {
        question:
          'Derechos según la Ley de Privacidad del Consumidor de California',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Los consumidores de California tienen derecho a conocer, acceder y eliminar su información personal bajo la Ley de Privacidad del Consumidor de California. También tienen derecho a optar por no vender su información personal a una empresa y a no ser discriminados por ejercer sus derechos de privacidad. Virufy no vende la información personal de los consumidores de California y no discrimina en respuesta a solicitudes relacionadas con derechos de privacidad.',
              },
            ],
          },
        ],
      },
      {
        question:
          'Virufy proporciona información sobre nuestras prácticas de privacidad en nuestra Política de Privacidad',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'La Política de Privacidad incluye qué información y datos personales se recopilan, la fuente de esta información, cómo se procesan y almacenan, y los fines para los que se usan. Virufy también revela qué información personal se comparte y, de ser así, con qué categorías de terceros. Más información sobre cómo Virufy maneja la información personal en relación con servicios específicos de Virufy se proporciona en avisos específicos del servicio al momento o antes del primer uso de la aplicación web de Virufy, y están disponibles en todo momento. Para ver una copia de las versiones más recientes de los avisos de privacidad específicos del servicio y las divulgaciones específicas para California, consulte nuestra Política de Privacidad.',
              },
            ],
          },
        ],
      },
      {
        question: 'Cómo Ejercer los Derechos Anteriores',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Los consumidores de California pueden ejercer sus derechos de acceso o eliminación de su información directamente o a través de un agente autorizado contactando a Virufy en ',
              },
              {
                type: 'link',
                text: 'info@virufy.org',
                href: 'mailto:info@virufy.org',
              },
              {
                type: 'text',
                text: '. Virufy solicitará la información que considere necesaria para verificar su identidad por motivos de seguridad y para prevenir fraudes. Esta información puede incluir nombre, información de contacto e información relacionada con su relación con Virufy, pero la información específica solicitada puede variar dependiendo de las circunstancias de su solicitud, para su seguridad y para proteger los derechos de privacidad. Si eliminamos su información personal, haremos que cierta información sea irrecuperable permanentemente y también desidentificaremos cierta información personal.',
              },
            ],
          },
        ],
      },
      {
        question: 'Marketing Directo y Señales de "No Rastrear"',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Virufy no rastrea a sus usuarios a lo largo del tiempo ni en sitios web de terceros para ofrecer publicidad dirigida, y por lo tanto no responde a señales de “no rastrear” de los navegadores web. Si llega a nuestro sitio web a través de un enlace desde un sitio de terceros que sí responde a solicitudes de “no rastrear”, dicho reconocimiento finalizará al llegar a nuestro sitio. Los terceros no pueden recopilar ninguna información personal identificable de los sitios web de Virufy a menos que usted se la proporcione directamente. Esto también se describe en nuestra Política de Privacidad.',
              },
            ],
          },
        ],
      },
      {
        question: 'Aviso para Menores de Edad',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'No recopilamos intencionalmente información en línea de niños menores de 18 años. Si se nos notifica que hemos recopilado información personal, según lo definido por la Ley de Protección de la Privacidad Infantil en Línea (“COPPA”), de un menor de 13 años, eliminaremos dicha información lo más pronto posible. Nunca vendemos la información personal de menores de 18 años y no lo haremos en el futuro sin la autorización afirmativa del consumidor (si tiene entre 13 y 16 años) o del padre/madre o tutor del consumidor (si tiene menos de 13 años).',
              },
            ],
          },
        ],
      },
    ],
  },
  nonProfitSection: {
    title: 'Estatus como Organización Sin Fines de Lucro',
    textOne:
      'Virufy es una corporación sin fines de lucro registrada en California y reconocida por el Servicio de Impuestos Internos (IRS) de los Estados Unidos como una organización benéfica pública exenta de impuestos bajo la Sección 501(c)(3) del Código de Rentas Internas.',
    textTwo:
      '©2026 Virufy | VIRUFY es una marca registrada de The Covid Detection Foundation, una corporación sin fines de lucro en California | Todos los derechos reservados',
  },
  IntellectualProperty: {
    title: 'Propiedad intelectual ',
    body: 'La tecnología y los servicios que ofrece Virufy están protegidos por patentes en Estados Unidos y otras jurisdicciones.',
    patentTitle: 'Protegido por la patente estadounidense n.° 12.444.502.',
    addpatentpending: 'Patentes adicionales pendientes.',
  },
};

export default footer;
