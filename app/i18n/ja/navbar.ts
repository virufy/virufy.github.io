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
    section: 'CoughCheckアプリ',
    covid19: 'COVID-19',
    flu: 'インフルエンザ',
    copd: 'COPD',
    rsv: 'RSウイルス',
  },
  aboutUs: {
    section: '団体について',
    sectionsubtext: '団体の紹介',
    advisors: 'アドバイザー',
    advisorsubtext: '各分野の第一線の専門家',
    leadership: 'リーダーシップチーム',
    leadershipsubtext: '各部門のリーダー紹介',
    ourFounder: 'カンザダ博士のご紹介',
    foundersubtext: '創業者・CEO',
    ourSupporters: 'サポーター',
    supportersubtext: '共に取り組むパートナー',

    oneYoungWorld: 'One Young World',
    oymsubtext: '若手リーダーとの連携',
  },
  media: {
    section: 'メディア',
    pressReleases: 'ニュース',
    presssubtext: '最新のメディア掲載',
    ourResearch: '論文・出版物',
    researchsubtext: '査読済みの研究',
    blog: 'ブログ',
    blogsubtext: '知見と最新情報',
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
