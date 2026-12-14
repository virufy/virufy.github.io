import type { Donate } from '../types/donate';

const donate: Donate = {
  introSection: {
    tag: '私たちのミッションへのご支援',
    title: ['世界の呼吸器医療を', 'ともに前進させましょう'],
    text: '皆さまからのご支援は、AI を活用した診断ツールを世界中の患者さんや地域社会へ届け、健康の公平性を実現するという私たちの目標を前進させます。',
    buttonText: '支援方法について',
  },
  impactSection: {
    title: '皆さまのご支援が未来を変える力になります。',
    description:
      '皆さまからのご寄付は、医療サービスが十分に行き届いていない地域に、誰もが利用しやすいデジタルヘルス技術を届けるための大きな力となります。一人ひとりのご支援が、革新的な技術の開発を後押しし、より多くの人々に健康を守るための選択肢を広げます。',
  },

  pillars: [
    {
      title: 'アクセスの拡大',
      description:
        'AI を活用した健康スクリーニング技術とその恩恵を、世界中の医療アクセスが限られた地域へ届けます。',
      icon: '/images/icons/icon-expand-access.png',
    },
    {
      title: '研究の推進',
      description:
        '呼吸器疾患の早期発見の精度向上を目指す、最先端の研究を支援します。',
      icon: '/images/icons/icon-advance-research.png',
    },
    {
      title: '患者さんの力になる',
      description:
        '誰もが自分の健康状態を理解し、主体的に健康を守れるよう、科学的根拠に基づく情報をわかりやすく届けます。',
      icon: '/images/icons/icon-empower-patients.png',
    },
  ],
  donateOptions: {
    title: 'ご希望の寄付方法をお選びください。',
    subtitle:
      '皆さまのご支援が大きな力となります。以下からご希望の寄付方法をお選びください。',
    options: [
      {
        name: '単発のご寄付',
        description:
          '金額を問わず、一度だけご寄付いただけます。寄付は Virufy の PayPal アカウントを通じて直接処理されます。',
        buttonText: '一度だけ寄付する',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
      {
        name: '毎月のご寄付',
        description:
          '毎月少額ずつ、研究の着実な前進を支えていただけます。PayPal のページで毎月の寄付を選択してください。',
        buttonText: '毎月寄付する',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
    ],
    alternative: {
      text: '別の方法をご希望の方は',
      linkText: 'GoFundMe で寄付する',
      url: 'https://www.gofundme.com/f/donate-virufy',
    },
  },
  banner: {
    title: '透明性への取り組み',
    text: [
      'Virufy は米国法 501(c)(3) に認定された非営利団体です。ご寄付は、適用される税法に従い、税控除の対象となる場合があります。私たちは透明性と説明責任を大切にし、皆さまからのご支援が社会に最大限の成果をもたらすよう努めています。',
    ],
  },
  matching: {
    title: '勤務先のマッチングギフトで寄付を2倍に。',
    subtitle:
      '寄付額に上乗せしてくれる企業や、ボランティア活動時間に応じて助成してくれる企業があります。手続きは数分で済むことが多いです。',
    steps: [
      {
        title: '1. 勤務先の制度を確認',
        description:
          '人事や社会貢献の担当部署、または社内ポータルで、マッチングギフトやボランティア助成の制度があるか確認してください。',
      },
      {
        title: '2. Virufy を検索',
        description:
          'Benevity、YourCause、Bright Funds、CyberGrants などの寄付ポータルで「Covid Detection Foundation」またはEIN 85-1865445 で検索してください。Virufy は通称です。',
      },
      {
        title: '3. 寄付と申請',
        description:
          'ポータルから寄付するか、こちらで寄付して領収書をポータルに提出してください。その後、勤務先が内容を確認します。',
      },
      {
        title: '4. ボランティアの方は助成を申請',
        description:
          'Virufy でボランティア活動をされている方は、同じポータルで活動時間を記録し、勤務先に制度があればボランティア助成を申請できます。',
      },
    ],
    programs:
      '条件、上乗せの割合、締切は勤務先ごとに異なりますので、ご自身の制度の規定をご確認ください。',
    note: 'ポータルに Virufy が表示されない場合は、担当者に EIN を伝えて追加を依頼してください。',
  },
  legal: {
    title: '団体情報',
    legalName:
      '正式名称：Covid Detection Foundation（Virufy として活動）、カリフォルニア州の非営利法人',
    einLabel: 'EIN（米国納税者番号）',
    ein: '85-1865445',
    sourceText:
      'IRS データに基づく ProPublica Nonprofit Explorer で確認できます',
    sourceUrl:
      'https://projects.propublica.org/nonprofits/organizations/851865445',
  },
};
export default donate;
