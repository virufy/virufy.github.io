import { type NavbarType } from '../types/navbar';

export const navbar: NavbarType = {
  openMenu: 'فتح القائمة',
  closeMenu: 'إغلاق القائمة',
  closeSearch: 'إغلاق البحث',
  toggleNavigation: 'فتح أو إغلاق القائمة',
  search: 'بحث',
  openSearch: 'فتح البحث',
  clearSearch: 'مسح البحث',

  home: 'الصفحة الرئيسية',
  ourTechnology: {
    section: 'ماذا نعمل',
  },
  coughCheckApp: {
    section: 'تطبيق CoughCheck',
    covid19: 'كوفيد-19',
    flu: 'الإنفلونزا',
    copd: 'مرض الانسداد الرئوي المزمن',
    rsv: 'الفيروس المخلوي التنفسي (RSV)',
  },
  aboutUs: {
    section: 'من نحن',
    sectionsubtext: 'عن Virufy',
    advisors: 'المستشارون',
    advisorsubtext: 'خبراء رائدون في المجال',
    leadership: 'فريق القيادة',
    leadershipsubtext: 'تعرّف على رؤساء الأقسام',
    ourSupporters: 'داعمونا',
    supportersubtext: 'شركاء من أجل الأثر',
    ourFounder: 'تعرّف على الدكتور خانزادا',
    foundersubtext: 'المؤسس والرئيس التنفيذي',

    oneYoungWorld: 'One Young World',
    oymsubtext: 'شراكة مع قادة الشباب',
  },
  media: {
    section: 'وسائل الإعلام',
    pressReleases: 'الأخبار',
    presssubtext: 'أحدث التغطيات الإعلامية',
    ourResearch: 'المنشورات',
    researchsubtext: 'أبحاث محكّمة',
    blog: 'المدونة',
    blogsubtext: 'رؤى وتحديثات',
  },
  faq: 'الأسئلة الشائعة',
  donate: {
    buttonText: 'تبرع',
    optionsTitle: 'خيارات التبرع',
  },
  joinUs: {
    buttonText: 'انضم إلينا',
  },
  searchPlaceholder: 'يبحث...',
  noResultsPlaceholder: 'لم يتم العثور على نتائج',
};

export default navbar;
