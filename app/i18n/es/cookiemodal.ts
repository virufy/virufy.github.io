import { type CookieModal } from '../types/cookiemodal';

const cookieModal: CookieModal = {
  title: 'Tus opciones de cookies',
  text: 'Con tu permiso, usamos Google Analytics 4 para comprender cómo se utiliza este sitio. Google Signals y la personalización de anuncios están desactivados. Hasta que elijas, no se establece ninguna cookie analítica, y puedes cambiar tu elección en cualquier momento desde el pie de página.',
  yes: 'Aceptar',
  no: 'Rechazar',
  manage: 'Gestionar opciones',
  necessaryTitle: 'Estrictamente necesarias',
  necessaryDesc:
    'Guardan tu elección sobre cookies en el navegador (CookieConsent) y mantienen el sitio en funcionamiento. No se usan para el seguimiento.',
  analyticsTitle: 'Analíticas (Google Analytics 4 y, en la página de demostración, Hotjar)',
  analyticsDesc:
    'Cuentan las visitas y las páginas vistas para que podamos mejorar el sitio. Establecen las cookies _ga y _ga_ZV5G86ZDRG durante un máximo de 2 años y envían datos de uso a Google. En la página de demostración también se carga Hotjar, que establece las cookies _hjSession.',
  alwaysOn: 'Siempre activas',
  save: 'Guardar opciones',
  close: 'Cerrar',
  policyLink: 'Política de Cookies',
  settingsLink: 'Configuración de cookies',
};
export default cookieModal;
