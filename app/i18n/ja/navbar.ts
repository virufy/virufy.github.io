import { type NavbarType } from '../types/navbar';

export const navbar: NavbarType = {
  openMenu: 'メニューを開く',
  closeMenu: 'メニューを閉じる',
  closeSearch: '検索を閉じる',
  toggleNavigation: 'メニューを開閉',
  search: '検索',
  openSearch: '検索を開く',
  clearSearch: '検索をクリア',

  home: 'ホーム',
  ourTechnology: {
    section: '活動内容',
  },
  coughCheckApp: {
    section: '咳チェックアプリ',
    covid19: 'COVID-19',
    flu: 'インフルエンザ',
    copd: 'COPD',
    rsv: 'RSV',
  },
  aboutUs: {
    section: '団体について',
    advisors: 'アドバイザー',
    leadership: 'リーダーシップチーム',
    ourFounder: '私たちの創業者・CEO',
    ourSupporters: 'サポーター',

    oneYoungWorld: 'One Young World',
  },
  media: {
    section: 'メディア',
    pressReleases: 'プレスリリース',
    ourResearch: '出版物',
    blog: 'ブログ',
  },
  faq: 'よくある質問',
  donate: {
    buttonText: '寄付',
    optionsTitle: '寄付方法',
  },
  joinUs: {
    buttonText: '参加する',
  },
  searchPlaceholder: '検索...',
  noResultsPlaceholder: '結果が見つかりませんでした',
};

export default navbar;
