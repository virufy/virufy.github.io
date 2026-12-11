import { type Footer } from '../types/footer';

const footer: Footer = {
  cookiePolicy: {
    title: 'Cookie Policy',
    lastUpdated: 'Last updated: December 10, 2026',
    analyticsNotice:
      'We use Google Analytics 4 only after you accept cookies. Google Signals and ad personalization are disabled. We honor Global Privacy Control (GPC) as a decline until you make a choice, and you can change your choice at any time with the “Cookie settings” link in the footer. We use Hotjar only on the demo page and only after you accept. We do not use Meta Pixel, X Pixel, or Google Ads tags.',
    body: [
      {
        question: 'What this website uses',
        answer: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'This list was checked by loading every page of the website in a browser with no prior choice made. It is updated when the site changes.' }],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'Strictly necessary (always on)' },
              { type: 'text', text: ': “CookieConsent” (browser storage, first party, kept until you clear it) remembers your cookie choice. “lang-redirected” and “lang-redirect-code” (browser storage, first party, kept until you clear it) remember your language. The demo page stores “i18nextLng” and “predictionDisease” (browser storage, first party) for the same purpose. When an announcement pop-up is shown, a first-party cookie such as “world_lung_day_modal_closed” remembers that you closed it for 30 days.' },
            ],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'Analytics, only after you accept' },
              { type: 'text', text: ': Google Analytics 4 (Google LLC) sets the first-party cookies “_ga” and “_ga_ZV5G86ZDRG”, each kept for up to 2 years, and sends page views to Google. Google Signals and ad personalization are off. On the demo page (/demo) only, Hotjar (Hotjar Ltd.) also loads and sets the first-party cookies “_hjSessionUser_1878866” (1 year) and “_hjSession_1878866” (30 minutes). Choosing Reject, or withdrawing consent later, stops this and removes these cookies.' },
            ],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'Hosting statistics, no cookies' },
              { type: 'text', text: ': our website host, Cloudflare, adds a small script (Cloudflare Web Analytics) that reports page load performance and visit counts to Cloudflare. It sets no cookies and is not used for advertising or to follow you across websites.' },
            ],
          },
          {
            type: 'list',
            content: [
              { type: 'bold', text: 'What we do not use' },
              { type: 'text', text: ': advertising or marketing cookies, social media pixels, session replay tools, and embedded videos that set cookies. Fonts are served from this website, except on the demo page, which still loads Google Fonts from Google.' },
            ],
          },
        ],
      },
      {
        question: 'General',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'The Covid Detection Foundation (“Virufy”, “we”, “us” or “our”), a California nonprofit corporation located at 4546, El Camino Real, B10 #614, Los Altos, código postal 94022, United States of America respects your privacy and is committed to processing your personal information in accordance with the law. This Cookie Policy (“Policy”) explains how Virufy uses cookies and similar technologies to process your personal information that you provide to us when you visit our website (www.virufy.org) (“Website”) or participate in our research survey for the compilation of a dataset needed for the development of artificial intelligence (AI) algorithms for device-based COVID-19 detection.',
              },
            ],
          },

          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'For users located in:',
              },
            ],
          },

          // Europe
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Europe',
              },
              {
                type: 'text',
                text: ': This cookie policy will be treated under Recital 30 of the European General Data Protection Regulation 2016/679 (the “GDPR”).',
              },
            ],
          },

          // Spain
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Spain',
              },
              {
                type: 'text',
                text: ': This cookie policy will be treated under Recital 30 of the European General Data Protection Regulation 2016/679 (the “GDPR”) and under Article 22 of Law 34/2002, of July 11, on information society services and electronic commerce (LSSICE).',
              },
            ],
          },

          // Argentina
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Argentina',
              },
              {
                type: 'text',
                text: ': This cookie policy will be treated under Argentinian Law 25.326 on Protection of Personal Data.',
              },
            ],
          },

          // Brazil
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Brazil',
              },
              {
                type: 'text',
                text: ': This cookie policy will be treated under the General Personal Data Protection Law, number 13.709 / 2018 of Brazil (the “LGPD”).',
              },
            ],
          },

          // Colombia
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Colombia',
              },
              {
                type: 'text',
                text: ': This cookie policy will be treated under Colombian law 1581 of 2012.',
              },
            ],
          },

          // United Mexican States
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'United Mexican States',
              },
              {
                type: 'text',
                text: ': This cookie policy will be considered part of the Virufy Privacy Notice and will be treated under the Federal Law on Protection of Personal Data Held by Private Parties. Whenever reference is made to “Privacy Policy” in the present, the term “Privacy Notice” is understood interchangeably.',
              },
            ],
          },

          // Bolivia
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Bolivia',
              },
              {
                type: 'text',
                text: ': This cookie policy will be treated under Bolivian Law.',
              },
            ],
          },

          // Peru
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Peru',
              },
              {
                type: 'text',
                text: ': This cookie policy will be treated under Peruvian Law.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Virufy is the “data controller” of, and responsible for, your personal information collected in accordance with this Cookie Policy. For further information about how we use, store, disclose and process personal data that we obtain through or in connection with the use of our Website, please visit our Privacy Policy.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'When you first access our Website, you will receive a message advising you that cookies and similar technologies are in use. By clicking “Use necessary cookies only” or “Allow all cookies”, you signify that you understand and agree to the use of these technologies, as described in this Cookie Policy.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'If you have any inquiries or complaints regarding our Cookie Policy, please contact us by email at ',
              },
              {
                type: 'link',
                text: 'study@virufy.org',
                href: 'mailto:study@virufy.org',
              },
              {
                type: 'text',
                text: '. Our team will reply to you within 30 business days upon receipt of your request.',
              },
            ],
          },
        ],
      },
      {
        question: 'What are Cookies?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Cookies are text files containing small pieces of data that are stored on your computer or mobile device whenever you access a website. They are used to make websites operate or function more efficiently, as well as to provide information to the owners of the website. Cookies enhance user experience by allowing websites to read and write them, enabling them to recognize visitors and remember important information that makes the visitor’s use of the website more convenient.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Cookies set by a website owner (in this case, Virufy) are called “first party cookies”. Cookies set by parties other than the website owner are called “third party cookies”. Third party cookies enable third party features or functionality to be provided on or through the Website (e.g., analytics).',
              },
            ],
          },
        ],
      },
      {
        question: 'How do we use Cookies?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Cookies are messages that web servers pass to web browsers when you visit websites. Cookies are most commonly used to track website activity, to track online shopping, remembering your preferences, and improving your user experience through personalized web pages.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'We may use the following types of Cookies* to make the website user-friendly:',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Essential Cookies',
              },
              {
                type: 'text',
                text: ': The Website may use technical cookies to carry out activities that are strictly necessary for the operation or delivery of services. They include, for example, cookies that allow you to access secure areas of the website. We use this cookie to obtain the required consent to process data.',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Preference Cookies',
              },
              {
                type: 'text',
                text: ': These cookies enable a website to remember information that changes the way the website behaves or looks, like preferred language or the region that you are in.',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Performance Cookies',
              },
              {
                type: 'text',
                text: ': Also known as analytics cookies, these cookies may be used to collect information about your use of the Website and make the Website more user-friendly. Usage of analytic cookies includes but is not limited to distinguishing users and understanding overall patterns of usage of the Website. We use this information in aggregate form to improve the way our Website works.',
              },
            ],
          },
          {
            type: 'list',
            content: [
              {
                type: 'bold',
                text: 'Marketing Cookies',
              },
              {
                type: 'text',
                text: ': These cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for the individual user and thereby more valuable for publishers and third-party advertisers. These cookies can be deleted or blocked by adjusting your browser settings (see "How can you control Cookies" below). Alternatively, please follow this link to ',
              },
              {
                type: 'link',
                text: 'opt-out of Google Analytics',
                href: 'https://tools.google.com/dlpage/gaoptout',
              },
              {
                type: 'text',
                text: '.',
              },
            ],
          },
        ],
      },
      {
        question: 'How can you control Cookies?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'You have the right to decide whether to accept or reject cookies. You do not have to accept cookies and consent can be withdrawn at any time. Please note that essential cookies cannot be rejected as they are strictly necessary to provide you with services of our Website.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'By using our Cookie Consent Banner, you can select the categories of cookies which you choose to accept or reject. The Cookie Consent Banner can be found in the notification banner and on our Website. You can change or revoke consent for your cookie policies directly from the website by clicking “Cookie settings” at the bottom of the page.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'If you choose not to click on “Got it!”, or do not close the message, you may still use our Website. You may also refuse to accept cookies from this Website at any time by activating the setting on your browser which allows you to refuse cookies.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Please follow the links below to helpful information for the most popular browsers:',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Apple Safari',
                href: 'https://support.apple.com/en-us/105082',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Google Chrome',
                href: 'https://support.google.com/chrome/answer/95647?co=GENIE.Platform%3DDesktop&hl',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Microsoft Edge',
                href: 'https://support.microsoft.com/en-us/help/10607/microsoft-edge-view-delete-browser-history',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Microsoft Internet Explorer',
                href: 'https://support.microsoft.com/en-gb/help/17442/windows-internet-explorer-delete-manage-cookies',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Mozilla Firefox',
                href: 'https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences',
              },
              {
                type: 'text',
                text: ', ',
              },
              {
                type: 'link',
                text: 'Opera',
                href: 'https://blogs.opera.com/news/2015/08/how-to-manage-cookies-in-opera/',
              },
            ],
          },
        ],
      },
      {
        question: 'Amendments to this Cookie Policy',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Since we do not collect personal data such as your IP address, email or any other form of contact, thus having no means to reach you for your safety, please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.',
              },
            ],
          },
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'The date at the top of this Cookie Policy indicates when it was last updated.',
              },
            ],
          },
        ],
      },
      {
        question: 'How can you contact us with questions?',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'If you have any concerns relating to our use of cookies or other technologies, please contact us at ',
              },
              {
                type: 'link',
                text: 'study@virufy.org',
                href: 'mailto:study@virufy.org',
              },
              {
                type: 'text',
                text: '.',
              },
            ],
          },
        ],
      },
    ],
  },
  privacyPolicy: {
    title: 'Privacy Policy',
    body: [
      {
        question: 'Argentina',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1Fef7l77QP3EZboej6mw_q7fBNrayvs03/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Bolivia',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1ZSrRivk4YJyyDioqYeAsz0fgNAP3UwVn/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Brazil',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1Zl9QO-Dliik84xjuXCdFGcDOk5GytXr1/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Colombia',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1eQOx81C5e5CoESYsEnrE9sWhCkTMDPEq/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Greece',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1lMVygBx3pV_lZBhFtZe5go4UM4mFt0qP/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Mexico',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1Qr3cFttfhjUoKxLcQrVEhsuO-OJ6VE0_/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Peru',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1UgN2Bu2XIvv2YirLRYloSPlbYln_uzf9/view',
              },
            ],
          },
        ],
      },
      {
        question: 'United States',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: '/en/privacy-policy/en',
              },
            ],
          },
        ],
      },
      {
        question: 'Europe',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1EB_9q8nSxvJXWMtCfxCWmisM-n03TJYz/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Japan',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/11RTMmnHW4SqHNf7htr3xuSi-o2v2vWlp/view',
              },
            ],
          },
        ],
      },
      {
        question: 'Other Countries',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'link',
                text: 'Privacy Policy',
                href: 'https://drive.google.com/file/d/1hnxvDJ5qHBnUi7cnkNdyD4PuWMz8Ntss/view',
              },
            ],
          },
        ],
      },
    ],
  },
  personalInfo: {
    title: 'Do Not Sell My Personal Info',
    body: [
      {
        question: 'California Consumer Privacy Act Rights',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'California consumers have a right to knowledge, access, and deletion of their personal information under the California Consumer Privacy Act. California consumers also have a right to opt out of the sale of their personal information by a business and a right not to be discriminated against for exercising one of their California privacy rights. Virufy does not sell the personal information of California consumers and does not discriminate in response to privacy rights requests.',
              },
            ],
          },
        ],
      },
      {
        question:
          'Virufy provides notice of our privacy practices in our Privacy Policy',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'The Privacy Policy includes what personal information and data is collected, the source of the personal information and data collected, how personal information and data is processed and stored, and the purposes of use of personal information. Virufy also discloses what personal information and if so, the categories of third parties to whom data and personal information is disclosed. More information about how Virufy handles personal information in connection with specific Virufy services is presented in service-specific notices at or before your first use of the Virufy web app and available at any time. To view a copy of the latest versions of the service-specific privacy notices and the California-specific disclosures, please see our Privacy Policy.',
              },
            ],
          },
        ],
      },
      {
        question: 'How to Exercise the Above Rights',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'California consumers can exercise their rights to access or delete their information directly or through an authorized agent by contacting Virufy at ',
              },
              {
                type: 'link',
                text: 'info@virufy.org',
                href: 'mailto:info@virufy.org',
              },
              {
                type: 'text',
                text: '. Virufy will ask you for information which we consider necessary to verify your identity for security and to prevent fraud. This information may include name, contact information, and information related to your relationship with Virufy, but the specific information requested may differ depending on the circumstances of your request for your security and to protect privacy rights. If we delete your personal information, we will both render certain personal information about you permanently unrecoverable and also de-identify certain personal information.',
              },
            ],
          },
        ],
      },
      {
        question: 'Direct Marketing and Do Not Track',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Virufy does not track its customers over time and across third party websites to provide targeted advertising and therefore does not respond to web browsers “do not track” signals. If you arrive at our website by way of a link from a third party site that does respond to “do not track” requests, the recognition of any “do not track” request you have initiated will end as soon as you reach our website. Third parties cannot collect any other personally identifiable information from Virufy’s websites unless you provide it to them directly. This is also described in our Privacy Policy.',
              },
            ],
          },
        ],
      },
      {
        question: 'Notice for Minors',
        answer: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'We do not knowingly collect online information from children under the age of 18. If we are notified that we have collected personal information, as defined by the Children’s Online Privacy Protection Act (“COPPA”), of a child under the age of 13, we will delete the information as expeditiously as possible. We never sell the personal information of minors under 18 years of age and would not do so in the future without affirmative authorization of the consumer if between 13 to 16 years of age, or the parent or guardian of a consumer less than 13 years of age.',
              },
            ],
          },
        ],
      },
    ],
  },
  nonProfitSection: {
    title: 'Nonprofit Status',
    textOne:
      'Virufy is a California nonprofit corporation recognized by the United States Internal Revenue Service (IRS) as a tax-exempt public charity under Section 501(c)(3) of the Internal Revenue Code.',
    textTwo:
      '©2026 Virufy | VIRUFY is a trademark of The Covid Detection Foundation, a California nonprofit corporation | All rights reserved',
  },
  IntellectualProperty: {
    title: 'Intellectual Property',
    body: 'The technology and services provided by Virufy are protected by patents in the United States and other jurisdictions.',
    patentTitle: 'Protected by U.S. Patent No. 12,444,502.',
    addpatentpending: 'Additional patents pending.',
  },
};

export default footer;
