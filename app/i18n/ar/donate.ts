import type { Donate } from '../types/donate';

const donate: Donate = {
  introSection: {
    tag: 'دعم مهمتنا',
    title: ['معًا، يمكننا إحداث ثورة', 'صحة الجهاز التنفسي العالمية'],
    text: 'كل مساهمة تقربنا من تقديم أدوات التشخيص المدعومة بالذكاء الاصطناعي للمرضى والمجتمعات في جميع أنحاء العالم التي تقدم العدالة الصحية.',
    buttonText: 'كيفية المساهمة',
  },
  impactSection: {
    title: 'تبرعك تخلق تأثيرًا دائمًا.',
    description:
      'يساعد كل تبرع شركة Virufy على توفير تكنولوجيا الصحة الرقمية التي يمكن الوصول إليها للمجتمعات المحرومة. من خلال دعمنا، فإنك تعمل على تسريع الابتكار وتزويد المرضى بالأدوات اللازمة لحماية صحتهم.',
  },

  pillars: [
    {
      title: 'قم بتوسيع الوصول',
      description:
        'توفير أدوات ومزايا الفحص الصحي المدعومة بالذكاء الاصطناعي للمجتمعات المحرومة في جميع أنحاء العالم.',
      icon: '/images/icons/icon-expand-access.png',
    },
    {
      title: 'البحوث المتقدمة',
      description:
        'دعم الدراسات المتطورة التي تعمل على تحسين الكشف المبكر عن أمراض الجهاز التنفسي.',
      icon: '/images/icons/icon-advance-research.png',
    },
    {
      title: 'تمكين المرضى',
      description:
        'ساعد الأفراد على التحكم في صحتهم من خلال رؤى علمية يمكن الوصول إليها.',
      icon: '/images/icons/icon-empower-patients.png',
    },
  ],
  donateOptions: {
    title: 'اختر الطريقة التي ترغب في تقديمها.',
    subtitle: 'دعمكم مهم. حدد خيار التبرع أدناه للبدء.',
    options: [
      {
        name: 'تبرع لمرة واحدة',
        description:
          'قدّم تبرعًا واحدًا بأي مبلغ. تتم معالجة المساهمات مباشرة عبر حساب Virufy على PayPal.',
        buttonText: 'تبرع مرة واحدة',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
      {
        name: 'تبرع شهري',
        description:
          'تبرّع بمبلغ بسيط كل شهر لدعم تقدم البحث بشكل مستمر. اختر الخيار الشهري في صفحة PayPal.',
        buttonText: 'تبرع شهريًا',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
    ],
    alternative: {
      text: 'هل تفضل طريقة أخرى للتبرع؟',
      linkText: 'تبرع عبر GoFundMe',
      url: 'https://www.gofundme.com/f/donate-virufy',
    },
  },
  banner: {
    title: 'الشفافية التي يمكنك الوثوق بها.',
    text: [
      'Virufy هي منظمة غير ربحية بموجب المادة 501(c)(3). تبرعاتك قابلة للخصم الضريبي حيثما ينطبق ذلك. نحن ملتزمون بالشفافية والمساءلة، مما يضمن أن تبرعك تدعم بشكل مباشر البحث والابتكار ووصول المرضى.',
    ],
  },
  matching: {
    title: 'ضاعف تبرعك عبر جهة عملك.',
    subtitle:
      'تقدّم كثير من جهات العمل مبالغ مماثلة للتبرعات أو منحًا مقابل ساعات التطوع. وغالبًا ما يستغرق الأمر بضع دقائق فقط.',
    steps: [
      {
        title: '1. تحقق من برنامج جهة عملك',
        description:
          'اسأل الموارد البشرية أو فريق المسؤولية المجتمعية، أو تصفح الشبكة الداخلية، عن برنامج مطابقة التبرعات أو منح التطوع.',
      },
      {
        title: '2. ابحث عن Virufy',
        description:
          'في بوابة التبرعات (مثل Benevity أو YourCause أو Bright Funds أو CyberGrants) ابحث عن «Covid Detection Foundation» أو برقم EIN 85-1865445. Virufy هو اسمنا التجاري.',
      },
      {
        title: '3. تبرع وقدّم الطلب',
        description:
          'تبرع عبر البوابة، أو تبرع هنا وارفع إيصالك إلى البوابة. بعد ذلك تراجع جهة عملك طلب المطابقة.',
      },
      {
        title: '4. للمتطوعين: اطلب منحة',
        description:
          'إذا كنت متطوعًا لدى Virufy، سجّل ساعاتك في البوابة نفسها واطلب منحة تطوع، إن كانت جهة عملك تقدمها.',
      },
    ],
    programs:
      'تحدد كل جهة عمل القواعد ونسب المطابقة والمواعيد النهائية، لذا يرجى مراجعة شروط برنامجك.',
    note: 'إذا لم تظهر Virufy في بوابتك، فاطلب من مسؤول البرنامج إضافتها باستخدام رقم EIN الخاص بنا.',
  },
  legal: {
    title: 'بيانات منظمتنا غير الربحية',
    legalName:
      'الاسم القانوني: Covid Detection Foundation (باسم Virufy التجاري)، شركة غير ربحية في كاليفورنيا',
    einLabel: 'رقم EIN',
    ein: '85-1865445',
    sourceText:
      'تحقق عبر ProPublica Nonprofit Explorer المعتمد على بيانات مصلحة الضرائب الأمريكية',
    sourceUrl:
      'https://projects.propublica.org/nonprofits/organizations/851865445',
  },
};
export default donate;
