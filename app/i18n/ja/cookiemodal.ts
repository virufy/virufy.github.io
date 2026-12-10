import { type CookieModal } from '../types/cookiemodal';

const cookieModal: CookieModal = {
  title: 'Cookie の選択',
  text: 'ご同意いただいた場合に限り、サイトの利用状況を把握するために Google Analytics 4 を使用します。Google Signals と広告のパーソナライズは無効です。選択いただくまで分析用 Cookie は設定されず、選択はいつでもページ下部から変更できます。',
  yes: '同意する',
  no: '拒否する',
  manage: '設定を管理',
  necessaryTitle: '必須 Cookie',
  necessaryDesc:
    'Cookie に関するお客様の選択をブラウザに保存（CookieConsent）し、サイトの動作を維持します。追跡には使用しません。',
  analyticsTitle: '分析（Google Analytics 4、デモページでは Hotjar も）',
  analyticsDesc:
    '訪問数や閲覧ページを集計し、サイトの改善に役立てます。_ga と _ga_ZV5G86ZDRG という Cookie を最長 2 年間保存し、利用状況のデータを Google に送信します。デモページでは Hotjar も読み込まれ、_hjSession 系の Cookie を設定します。',
  alwaysOn: '常に有効',
  save: '選択を保存',
  close: '閉じる',
  policyLink: 'Cookie ポリシー',
  settingsLink: 'Cookie 設定',
};
export default cookieModal;
