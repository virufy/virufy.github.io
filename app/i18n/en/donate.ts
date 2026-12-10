import type { Donate } from '../types/donate';

const donate: Donate = {
  introSection: {
    tag: 'Support Our Mission',
    title: ['Together, we can revolutionize', 'global respiratory health'],
    text: 'Every contribution brings us closer to delivering AI-powered diagnostic tools to patients and communities worldwide offering health equity.',
    buttonText: 'How to Contribute',
  },
  impactSection: {
    title: 'Your gift creates a lasting impact.',
    description:
      "Every donation helps Virufy bring accessible digital health technology to underserved communities. By supporting us, you're accelerating innovation and giving patients the tools to protect their health.",
  },

  pillars: [
    {
      title: 'Expand Access',
      description:
        'Bring AI-powered health screening tools and advantages to underserved communities worldwide.',
      icon: '/images/icons/icon-expand-access.png',
    },
    {
      title: 'Advance Research',
      description:
        'Support cutting-edge studies that improve early detection of respiratory illness.',
      icon: '/images/icons/icon-advance-research.png',
    },
    {
      title: 'Empower Patients',
      description:
        'Help individuals take control of their health with accessible, science-driven insights.',
      icon: '/images/icons/icon-empower-patients.png',
    },
  ],
  donateOptions: {
    title: 'Choose how you’d like to give.',
    subtitle:
      'Your support matters. Select a donation option below to get started.',
    options: [
      {
        name: 'One-time gift',
        description:
          'Make a single gift of any amount. Contributions are processed directly through Virufy’s PayPal account.',
        buttonText: 'Give once',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
      {
        name: 'Monthly gift',
        description:
          'Give a little each month to support steady research progress. Choose the monthly option on the PayPal page.',
        buttonText: 'Give monthly',
        url: 'https://www.paypal.com/us/fundraiser/charity/4348461',
        icon: '/images/icons/icon-donate.png',
      },
    ],
    alternative: {
      text: 'Prefer another way to give?',
      linkText: 'Donate on GoFundMe',
      url: 'https://www.gofundme.com/f/donate-virufy',
    },
  },
  banner: {
    title: 'Transparency you can trust.',
    text: [
      'Virufy is a 501(c)(3) nonprofit organization. Your donations are tax-deductible where applicable. We are committed to transparency and accountability, ensuring that your gift directly supports research, innovation, and patient access.',
    ],
  },
  matching: {
    title: 'Double your gift through your employer.',
    subtitle:
      'Many employers match donations or give grants for volunteer hours. It often takes only a few minutes.',
    steps: [
      {
        title: '1. Check your employer’s program',
        description:
          'Ask your HR or community-giving team, or look on your intranet, for a matching-gift or volunteer-grant program.',
      },
      {
        title: '2. Find Virufy',
        description:
          'Search your giving portal (for example Benevity, YourCause, Bright Funds or CyberGrants) for “Covid Detection Foundation” or by EIN 85-1865445. Virufy is our trade name.',
      },
      {
        title: '3. Give and submit the request',
        description:
          'Donate through the portal, or give here and submit your receipt to the portal. Your employer then reviews the match.',
      },
      {
        title: '4. Volunteers: request a grant',
        description:
          'If you volunteer with Virufy, log your hours in the same portal and request a volunteer grant, where your employer offers one.',
      },
    ],
    programs:
      'Rules, match ratios and deadlines are set by each employer, so please check your own program’s terms.',
    note: 'If Virufy does not appear in your portal, ask your program administrator to add it using our EIN.',
  },
  legal: {
    title: 'Our nonprofit details',
    legalName:
      'Legal name: Covid Detection Foundation (doing business as Virufy), a California nonprofit corporation',
    einLabel: 'EIN',
    ein: '85-1865445',
    sourceText: 'Verify on the IRS-based ProPublica Nonprofit Explorer',
    sourceUrl:
      'https://projects.propublica.org/nonprofits/organizations/851865445',
  },
};
export default donate;
