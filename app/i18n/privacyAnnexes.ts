/**
 * Country annexes of the Privacy Policy (Annex C Japan, Annex D UAE).
 *
 * Each annex is shown on every locale of /privacy-policy in the local language
 * first and then in English, because the web apps link to one policy URL.
 * Keep the two versions of an annex in step: same sections, same facts.
 *
 * Inline links are written as [text](href).
 */
export interface AnnexSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
}

export interface AnnexVersion {
  lang: 'ja' | 'ar' | 'en';
  dir: 'ltr' | 'rtl';
  label: string;
  title: string;
  updated: string;
  intro: string[];
  sections: AnnexSection[];
}

export interface CountryAnnex {
  id: string;
  /** Shown near the top of the policy, in the local language and English. */
  note: { local: string; localLink: string; en: string; enLink: string };
  versions: [AnnexVersion, AnnexVersion];
}

const email = '[info@virufy.org](mailto:info@virufy.org)';

const japan: CountryAnnex = {
  id: 'content15',
  note: {
    local: '日本にお住まいの方へ：',
    localLink: '附属書C「日本にお住まいの方への補足説明」',
    en: 'Special Note to People in Japan:',
    enLink: 'Annex C – Supplemental Notice for People in Japan',
  },
  versions: [
    {
      lang: 'ja',
      dir: 'ltr',
      label: '日本語',
      title: '日本にお住まいの方への補足説明',
      updated: '最終更新日：2026年12月24日',
      intro: [
        'この附属書は、日本国内にいる方の個人情報の取扱いに「個人情報の保護に関する法律」（平成15年法律第57号。以下「個人情報保護法」）が適用される場合に、本プライバシーポリシーを補足するものです。',
        '研究に参加される場合は、その研究の説明文書と同意書もあわせてお読みください。この附属書は、研究への同意に代わるものではありません。',
      ],
      sections: [
        {
          heading: '1. 個人情報を取り扱う事業者',
          paragraphs: [
            'The Covid Detection Foundation（通称 Virufy）。米国カリフォルニア州の非営利法人です。',
            '所在地：4546 El Camino Real B10 #614, Los Altos, California 94022, United States of America',
          ],
        },
        {
          heading: '2. 取得する情報',
          list: [
            '研究用ウェブアプリ（終了済み。現在は情報を取得していません）：咳、呼吸、発声の録音、年齢、性別、人種・民族、お住まいの地域、症状、持病、喫煙状況、ワクチン接種状況、検査の結果と時期',
            'ボランティアや求人への応募：連絡先、職歴、履歴書など、応募時にご提供いただく情報',
            'お問い合わせ、寄付、イベント：お名前、連絡先、ご連絡の内容、寄付に関する情報',
            'ウェブサイトの利用：端末と利用状況の情報、クッキー',
          ],
          after: [
            '病歴、検査結果、人種などは、個人情報保護法の「要配慮個人情報」に当たることがあります。研究用ウェブアプリでは、録音や健康に関する質問の前に同意をお願いしていました。',
            '詳しくは[第2条](#content2)をご覧ください。',
          ],
        },
        {
          heading: '3. 利用目的',
          list: [
            '咳などの音声から新型コロナウイルス感染症やその他の呼吸器疾患の兆候を調べるAIアルゴリズムの研究、開発、学習、評価',
            '上記の研究に使うデータセットの作成と、呼吸器疾患に関する統計的な分析',
            'ボランティアや求人への応募の受付と選考',
            'お問い合わせへの回答、寄付とイベントの受付、活動のご案内',
            'ウェブサイトとアプリの運営、改善、安全の確保',
          ],
          after: ['利用目的の全体は[第3条](#content3)に記載しています。'],
        },
        {
          heading: '4. 外国での取扱い',
          paragraphs: [
            '当団体は米国にあります。ウェブサイト、アプリ、フォームからお送りいただく情報は、日本国外で取り扱われます。',
          ],
          list: [
            '研究用ウェブアプリ（virufy.org/study、終了済み）から送信された情報は、米国にある Amazon Web Services のサーバーに送られました。',
            '応募フォームなどには Google のサービスを使用しています。Google のサーバーは日本国外にある場合があります。',
          ],
          after: [
            '米国には、日本の個人情報保護法のように民間部門全体を対象とする包括的な連邦法はなく、分野ごとの連邦法と州法があります。個人情報保護委員会が[米国の制度に関する調査結果](https://www.ppc.go.jp/enforcement/infoprovision/laws/offshore_report_america/)を公表しています。',
          ],
        },
        {
          heading: '5. 第三者への提供',
          paragraphs: [
            '提供先の種類は[第4条](#content4)に記載しています。個人情報保護法では、法令に基づく場合などの例外を除き、個人データを第三者に提供するにはあらかじめご本人の同意が必要です。外国にある第三者への提供には、別の定めがあります。',
            '研究用ウェブアプリの日本向け同意書には、第三者との情報の共有に同意いただく項目があり、参加にはこの同意が必要でした。同意書では、個人を特定し得る情報を取り除いたうえで共有すると説明していました。',
          ],
        },
        {
          heading: '6. 安全管理と保存',
          paragraphs: [
            '個人情報は、アクセスを制限したクラウドサービスに保存します。ウェブサイトの通信は暗号化（HTTPS）しています。保存については[第5条](#content5)をご覧ください。',
          ],
        },
        {
          heading: '7. ご本人の権利',
          paragraphs: [
            '個人情報保護法の定める条件に従い、当団体が保有するご自身の個人データについて、次の請求ができます。',
          ],
          list: [
            '利用目的の通知',
            '開示（第三者提供の記録を含む）',
            '内容が事実でない場合の訂正、追加、削除',
            '法律の定める場合の利用停止、消去、第三者への提供の停止',
          ],
          after: [
            `研究への参加の同意は、いつでも撤回できます。ご請求と撤回は ${email} までメールでお送りください。代理人による請求もできます。ご本人または代理人であることを確認するための情報をお願いすることがあります。`,
            '研究用ウェブアプリに参加された方は、送信後の画面に表示された患者ID（送信番号）をお書き添えください。該当するデータを探すために必要です。',
          ],
        },
        {
          heading: '8. お問い合わせと苦情',
          paragraphs: [
            `個人情報の取扱いに関するご質問や苦情は、${email} までご連絡ください。`,
            '個人情報保護委員会の[個人情報保護法相談ダイヤル](https://www.ppc.go.jp/personalinfo/pipldial/)（電話 03-6457-9849）に相談することもできます。',
          ],
        },
      ],
    },
    {
      lang: 'en',
      dir: 'ltr',
      label: 'English',
      title: 'Supplemental Notice for People in Japan',
      updated: 'Last updated: December 24, 2026',
      intro: [
        'This annex supplements the Privacy Policy where Japan’s Act on the Protection of Personal Information (Act No. 57 of 2003, the “APPI”) applies to our handling of personal information of people in Japan.',
        'If you take part in a study, please also read its information sheet and consent form. This annex does not replace your consent to a study.',
      ],
      sections: [
        {
          heading: '1. Who handles your information',
          paragraphs: [
            'The Covid Detection Foundation d.b.a. Virufy, a California nonprofit corporation.',
            'Address: 4546 El Camino Real B10 #614, Los Altos, California 94022, United States of America',
          ],
        },
        {
          heading: '2. Information we collect',
          list: [
            'Research web app (now closed; it no longer collects information): recordings of your cough, breathing and voice, age, sex, race or ethnicity, region, symptoms, medical conditions, smoking status, vaccination status, and test results and dates',
            'Volunteer and job applications: the information you provide when you apply, such as contact details, work history and CV',
            'Messages, donations and events: name, contact details, what you write to us, and donation details',
            'Website use: device and usage information, and cookies',
          ],
          after: [
            'Medical history, test results, race and similar information may be “special care-required personal information” under the APPI. Our research web app asked for your consent before you recorded or answered health questions.',
            'See [Section 2](#content2) for details.',
          ],
        },
        {
          heading: '3. Why we use it',
          list: [
            'To research, develop, train and evaluate AI algorithms that look for signs of COVID-19 and other respiratory diseases in coughs and other sounds',
            'To build the dataset for that research and carry out statistical analysis of respiratory diseases',
            'To receive and review volunteer and job applications',
            'To answer enquiries, handle donations and events, and tell you about our activities',
            'To run, improve and protect our website and apps',
          ],
          after: ['The full list of purposes is in [Section 3](#content3).'],
        },
        {
          heading: '4. Handling outside Japan',
          paragraphs: [
            'We are based in the United States. Information you send through our website, apps and forms is handled outside Japan.',
          ],
          list: [
            'Information submitted through our research web app (virufy.org/study, now closed) was sent to Amazon Web Services servers in the United States.',
            'We use Google services, including for application forms. Google’s servers may be outside Japan.',
          ],
          after: [
            'The United States has no comprehensive federal law covering the whole private sector in the way the APPI does. It has federal laws for particular sectors, and state laws. Japan’s Personal Information Protection Commission publishes [a survey of the US system](https://www.ppc.go.jp/enforcement/infoprovision/laws/offshore_report_america/) (in Japanese).',
          ],
        },
        {
          heading: '5. Providing information to third parties',
          paragraphs: [
            'The types of recipients are listed in [Section 4](#content4). Under the APPI, your prior consent is needed before personal data is provided to a third party, except in cases such as those based on law. Separate rules apply to third parties outside Japan.',
            'The research web app’s consent form for Japan included an item agreeing to the sharing of information with third parties, and this consent was required to take part. The form explained that information that could identify you is removed before sharing.',
          ],
        },
        {
          heading: '6. Security and storage',
          paragraphs: [
            'We store personal information in cloud services with restricted access. Connections to our website are encrypted (HTTPS). See [Section 5](#content5) for storage.',
          ],
        },
        {
          heading: '7. Your rights',
          paragraphs: [
            'Subject to the conditions in the APPI, you can make these requests about the personal data we hold about you:',
          ],
          list: [
            'to be told the purposes of use',
            'disclosure, including records of provision to third parties',
            'correction, addition or deletion if the content is not factual',
            'an end to use, erasure, or an end to provision to third parties, in the cases set by law',
          ],
          after: [
            `You can withdraw your consent to take part in research at any time. Send requests and withdrawals by email to ${email}. A representative can also make a request for you. We may ask for information to confirm that the request comes from you or your representative.`,
            'If you took part through the research web app, please include the submission ID shown after you submitted. We need it to find your data.',
          ],
        },
        {
          heading: '8. Questions and complaints',
          paragraphs: [
            `Send questions or complaints about how we handle personal information to ${email}.`,
            'You can also call the Personal Information Protection Commission’s [APPI helpline](https://www.ppc.go.jp/personalinfo/pipldial/) (in Japanese, +81-3-6457-9849).',
          ],
        },
      ],
    },
  ],
};

const uae: CountryAnnex = {
  id: 'content16',
  note: {
    local: 'إلى الموجودين في دولة الإمارات العربية المتحدة:',
    localLink: 'الملحق D: إشعار تكميلي للموجودين في دولة الإمارات',
    en: 'Special Note to People in the United Arab Emirates:',
    enLink: 'Annex D – Supplemental Notice for People in the UAE',
  },
  versions: [
    {
      lang: 'ar',
      dir: 'rtl',
      label: 'العربية',
      title: 'إشعار تكميلي للموجودين في دولة الإمارات العربية المتحدة',
      updated: 'آخر تحديث: 24 ديسمبر 2026',
      intro: [
        'يكمّل هذا الملحق سياسة الخصوصية في الحالات التي يسري فيها المرسوم بقانون اتحادي رقم (45) لسنة 2021 بشأن حماية البيانات الشخصية («قانون حماية البيانات الشخصية») على معالجتنا للبيانات الشخصية للموجودين في دولة الإمارات العربية المتحدة («الدولة»).',
        'لا يسري هذا القانون على البيانات الشخصية الصحية التي ينظم حمايتها ومعالجتها تشريع آخر، ولا على الشركات والمؤسسات الواقعة في المناطق الحرة في الدولة التي لديها تشريعات خاصة بحماية البيانات الشخصية. ولا يمس هذا الملحق أي حقوق لك بموجب تلك التشريعات.',
        'إذا شاركت في دراسة، فيُرجى أيضًا قراءة نشرة المعلومات ونموذج الموافقة الخاصين بها. ولا يحل هذا الملحق محل موافقتك على المشاركة في الدراسة.',
      ],
      sections: [
        {
          heading: '1. الجهة المسؤولة عن بياناتك',
          paragraphs: [
            'مؤسسة The Covid Detection Foundation، التي تعمل باسم Virufy، وهي مؤسسة غير ربحية في ولاية كاليفورنيا.',
            'العنوان: \u20664546 El Camino Real B10 #614, Los Altos, California 94022, United States of America\u2069',
          ],
        },
        {
          heading: '2. البيانات التي نجمعها',
          list: [
            'تطبيق الأبحاث على الويب (أُغلق ولم يعد يجمع أي معلومات): تسجيلات السعال والتنفس والصوت، والعمر، والجنس، والعرق أو الأصل الإثني، والمنطقة، والأعراض، والحالات الصحية، والتدخين، والتطعيم، ونتائج الفحوص وتواريخها',
            'طلبات التطوع والعمل: المعلومات التي تقدمها عند تقديم الطلب، مثل بيانات الاتصال والخبرة العملية والسيرة الذاتية',
            'الرسائل والتبرعات والفعاليات: الاسم وبيانات الاتصال ومضمون رسائلك وتفاصيل التبرع',
            'استخدام الموقع: معلومات الجهاز والاستخدام وملفات تعريف الارتباط',
          ],
          after: [
            'تُعد البيانات المتعلقة بالصحة أو الأصل العرقي بيانات شخصية حساسة بموجب قانون حماية البيانات الشخصية. وكان تطبيق الأبحاث يطلب موافقتك قبل التسجيل أو الإجابة عن الأسئلة الصحية.',
            'للتفاصيل، انظر [القسم 2](#content2).',
          ],
        },
        {
          heading: '3. أغراض المعالجة',
          list: [
            'البحث في خوارزميات الذكاء الاصطناعي التي تبحث في السعال والأصوات الأخرى عن علامات كوفيد-19 وأمراض الجهاز التنفسي الأخرى، وتطويرها وتدريبها وتقييمها',
            'إعداد مجموعة البيانات اللازمة لهذا البحث وإجراء تحليلات إحصائية لأمراض الجهاز التنفسي',
            'استلام طلبات التطوع والعمل ودراستها',
            'الرد على الاستفسارات، وإدارة التبرعات والفعاليات، وإطلاعك على أنشطتنا',
            'تشغيل موقعنا وتطبيقاتنا وتحسينها وحمايتها',
          ],
          after: ['ترد القائمة الكاملة للأغراض في [القسم 3](#content3).'],
        },
        {
          heading: '4. الموافقة وسحبها',
          paragraphs: [
            'لا يجيز قانون حماية البيانات الشخصية معالجة البيانات الشخصية دون موافقة صاحبها إلا في حالات محددة، منها أن تكون المعالجة ضرورية لتنفيذ عقد أنت طرف فيه. وتستند مشاركتك في أبحاثنا إلى موافقتك.',
            `يمكنك سحب موافقتك في أي وقت بمراسلتنا على ${email}. ولا يؤثر السحب على مشروعية المعالجة التي تمت قبله.`,
          ],
        },
        {
          heading: '5. من يتلقى البيانات ونقلها خارج الدولة',
          paragraphs: [
            'ترد فئات الجهات التي تتلقى البيانات في [القسم 4](#content4). ومقرنا في الولايات المتحدة، ولذلك تُعالج خارج الدولة المعلومات التي ترسلها عبر موقعنا وتطبيقاتنا ونماذجنا.',
          ],
          list: [
            'أُرسلت المعلومات المقدمة عبر تطبيق الأبحاث (\u2066virufy.org/study\u2069، وقد أُغلق) إلى خوادم Amazon Web Services في الولايات المتحدة.',
            'نستخدم خدمات Google، ومنها نماذج تقديم الطلبات. وقد تكون خوادم Google خارج الدولة.',
          ],
          after: [
            'يضع قانون حماية البيانات الشخصية شروطًا لنقل البيانات الشخصية خارج الدولة. ومن الحالات التي يجيز فيها النقل الموافقة الصريحة لصاحب البيانات، بما لا يتعارض مع المصلحة العامة والأمنية للدولة.',
          ],
        },
        {
          heading: '6. البيانات الصحية',
          paragraphs: [
            'قد تخضع المعلومات الصحية المرتبطة بخدمات صحية مقدمة في الدولة للقانون الاتحادي رقم (2) لسنة 2019 في شأن استخدام تقنية المعلومات والاتصالات في المجالات الصحية. ويقيد هذا القانون تخزين تلك المعلومات أو نقلها خارج الدولة.',
          ],
        },
        {
          heading: '7. أمن البيانات وحفظها',
          paragraphs: [
            'نحفظ البيانات الشخصية في خدمات سحابية ذات وصول مقيد. والاتصال بموقعنا مشفر (HTTPS). وللاطلاع على ما يخص الحفظ، انظر [القسم 5](#content5).',
          ],
        },
        {
          heading: '8. حقوقك',
          paragraphs: [
            'وفقًا للشروط والاستثناءات الواردة في قانون حماية البيانات الشخصية، يحق لك:',
          ],
          list: [
            'الحصول دون مقابل على معلومات عن بياناتك التي نعالجها، وأغراض المعالجة، والجهات التي نشاركها معها',
            'طلب نقل بياناتك الشخصية',
            'طلب تصحيح بياناتك الشخصية أو محوها',
            'طلب تقييد المعالجة',
            'الاعتراض على المعالجة وإيقافها في حالات منها التسويق المباشر',
            'الاعتراض على القرارات الناتجة عن المعالجة المؤتمتة',
          ],
          after: [
            `لممارسة هذه الحقوق، راسلنا على ${email}. وقد نطلب معلومات للتأكد من أن الطلب مقدم منك.`,
            'إذا شاركت عبر تطبيق الأبحاث، فيُرجى ذكر رقم المشاركة (Submission ID) الذي ظهر لك بعد الإرسال، فنحن نحتاج إليه للعثور على بياناتك.',
          ],
        },
        {
          heading: '9. الأسئلة والشكاوى',
          paragraphs: [
            `أرسل أسئلتك أو شكواك إلى ${email}. ويتيح لك قانون حماية البيانات الشخصية أيضًا تقديم شكوى إلى مكتب الإمارات للبيانات، أو إلى أي جهة تتولى اختصاصاته.`,
          ],
        },
      ],
    },
    {
      lang: 'en',
      dir: 'ltr',
      label: 'English',
      title: 'Supplemental Notice for People in the United Arab Emirates',
      updated: 'Last updated: December 24, 2026',
      intro: [
        'This annex supplements the Privacy Policy where Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (the “PDPL”) applies to our processing of personal data of people in the United Arab Emirates (“UAE”).',
        'The PDPL does not apply to health personal data whose protection and processing are governed by other legislation, or to companies and establishments in UAE free zones that have their own personal data protection legislation. This annex does not affect any rights you have under that legislation.',
        'If you take part in a study, please also read its information sheet and consent form. This annex does not replace your consent to a study.',
      ],
      sections: [
        {
          heading: '1. Who is responsible for your data',
          paragraphs: [
            'The Covid Detection Foundation d.b.a. Virufy, a California nonprofit corporation.',
            'Address: 4546 El Camino Real B10 #614, Los Altos, California 94022, United States of America',
          ],
        },
        {
          heading: '2. Data we collect',
          list: [
            'Research web app (now closed; it no longer collects information): recordings of your cough, breathing and voice, age, sex, race or ethnicity, region, symptoms, medical conditions, smoking status, vaccination status, and test results and dates',
            'Volunteer and job applications: the information you provide when you apply, such as contact details, work history and CV',
            'Messages, donations and events: name, contact details, what you write to us, and donation details',
            'Website use: device and usage information, and cookies',
          ],
          after: [
            'Data about health or ethnic origin is sensitive personal data under the PDPL. Our research web app asked for your consent before you recorded or answered health questions.',
            'See [Section 2](#content2) for details.',
          ],
        },
        {
          heading: '3. Why we process it',
          list: [
            'To research, develop, train and evaluate AI algorithms that look for signs of COVID-19 and other respiratory diseases in coughs and other sounds',
            'To build the dataset for that research and carry out statistical analysis of respiratory diseases',
            'To receive and review volunteer and job applications',
            'To answer enquiries, handle donations and events, and tell you about our activities',
            'To run, improve and protect our website and apps',
          ],
          after: ['The full list of purposes is in [Section 3](#content3).'],
        },
        {
          heading: '4. Consent and withdrawal',
          paragraphs: [
            'The PDPL allows personal data to be processed without consent only in set cases, for example when it is necessary to perform a contract with you. Taking part in our research is based on your consent.',
            `You can withdraw your consent at any time by writing to ${email}. Withdrawal does not affect the lawfulness of processing that took place before it.`,
          ],
        },
        {
          heading: '5. Who receives data, and transfers outside the UAE',
          paragraphs: [
            'The types of recipients are listed in [Section 4](#content4). We are based in the United States, so information you send through our website, apps and forms is processed outside the UAE.',
          ],
          list: [
            'Information submitted through our research web app (virufy.org/study, now closed) was sent to Amazon Web Services servers in the United States.',
            'We use Google services, including for application forms. Google’s servers may be outside the UAE.',
          ],
          after: [
            'The PDPL sets conditions for transferring personal data outside the UAE. The cases in which it allows a transfer include your explicit consent, where this does not conflict with the public and security interests of the UAE.',
          ],
        },
        {
          heading: '6. Health data',
          paragraphs: [
            'Health information connected with health services provided in the UAE may fall under Federal Law No. 2 of 2019 on the use of information and communications technology in health fields. That law restricts storing such information, or transferring it, outside the UAE.',
          ],
        },
        {
          heading: '7. Security and storage',
          paragraphs: [
            'We store personal data in cloud services with restricted access. Connections to our website are encrypted (HTTPS). See [Section 5](#content5) for storage.',
          ],
        },
        {
          heading: '8. Your rights',
          paragraphs: [
            'Subject to the conditions and exceptions in the PDPL, you have the right to:',
          ],
          list: [
            'obtain, free of charge, information about the data we process about you, the purposes, and who we share it with',
            'request the transfer of your personal data',
            'request correction or erasure of your personal data',
            'request restriction of processing',
            'object to and stop processing in cases such as direct marketing',
            'object to decisions made by automated processing',
          ],
          after: [
            `To use these rights, write to ${email}. We may ask for information to confirm that the request comes from you.`,
            'If you took part through the research web app, please include the submission ID shown after you submitted. We need it to find your data.',
          ],
        },
        {
          heading: '9. Questions and complaints',
          paragraphs: [
            `Send questions or complaints to ${email}. The PDPL also allows you to complain to the UAE Data Office, or to any authority that takes over its functions.`,
          ],
        },
      ],
    },
  ],
};

export const countryAnnexes: CountryAnnex[] = [japan, uae];
