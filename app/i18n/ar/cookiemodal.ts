import { type CookieModal } from '../types/cookiemodal';

const cookieModal: CookieModal = {
  title: 'خياراتك بشأن ملفات تعريف الارتباط',
  text: 'بموافقتك فقط، نستخدم Google Analytics 4 لفهم كيفية استخدام الزوار لهذا الموقع. تم تعطيل Google Signals وتخصيص الإعلانات. إلى أن تختار، لا يتم تعيين أي ملفات تعريف ارتباط تحليلية، ويمكنك تغيير اختيارك في أي وقت من أسفل الصفحة.',
  yes: 'قبول',
  no: 'رفض',
  manage: 'إدارة الخيارات',
  necessaryTitle: 'ضرورية تمامًا',
  necessaryDesc:
    'تحفظ اختيارك بشأن ملفات تعريف الارتباط في متصفحك (CookieConsent) وتُبقي الموقع يعمل. لا تُستخدم للتتبع.',
  analyticsTitle: 'التحليلات (Google Analytics 4 وفي صفحة العرض التجريبي Hotjar أيضًا)',
  analyticsDesc:
    'تحصي الزيارات والصفحات المعروضة لنتمكن من تحسين الموقع. تضع ملفي _ga و _ga_ZV5G86ZDRG لمدة تصل إلى سنتين وترسل بيانات الاستخدام إلى Google. وفي صفحة العرض التجريبي يُحمَّل Hotjar أيضًا ويضع ملفات _hjSession.',
  alwaysOn: 'مفعّلة دائمًا',
  save: 'حفظ الخيارات',
  close: 'إغلاق',
  policyLink: 'سياسة ملفات تعريف الارتباط',
  settingsLink: 'إعدادات ملفات تعريف الارتباط',
};
export default cookieModal;
