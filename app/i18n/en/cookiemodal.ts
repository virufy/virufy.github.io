import { type CookieModal } from '../types/cookiemodal';

const cookieModal: CookieModal = {
  title: 'Your cookie choices',
  text: 'With your permission, we use Google Analytics 4 to understand how visitors use this site. Google Signals and ad personalization are off. Until you choose, no analytics cookies are set, and you can change your choice at any time from the footer.',
  yes: 'Accept',
  no: 'Reject',
  manage: 'Manage choices',
  necessaryTitle: 'Strictly necessary',
  necessaryDesc:
    'Stores your cookie choice in your browser (CookieConsent) and keeps the site working. These are not used for tracking.',
  analyticsTitle: 'Analytics (Google Analytics 4 and, on the demo page, Hotjar)',
  analyticsDesc:
    'Counts visits and pages viewed so we can improve the site. Sets the _ga and _ga_ZV5G86ZDRG cookies for up to 2 years and sends usage data to Google. On the demo page, Hotjar also loads and sets the _hjSession cookies.',
  alwaysOn: 'Always on',
  save: 'Save choices',
  close: 'Close',
  policyLink: 'Cookie Policy',
  settingsLink: 'Cookie settings',
};
export default cookieModal;
