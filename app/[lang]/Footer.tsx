'use client';

import { type Locale } from '@/i18n-config';
import { type Dispatch, type SetStateAction, useEffect, useState } from 'react';
import type { Footer as FooterType } from '@/app/i18n/types/footer';
import FooterNavbar from './components/footer/FooterNavbar';
import SellMyInformationModal from './components/footer/SellMyInformationModal';

// Only the fields the footer renders; the long policy bodies stay on their own
// pages instead of being serialized into every page.
export type FooterProps = {
  cookiePolicy: Pick<FooterType['cookiePolicy'], 'title'>;
  privacyPolicy: Pick<FooterType['privacyPolicy'], 'title'>;
  IntellectualProperty: Pick<FooterType['IntellectualProperty'], 'title'>;
  personalInfo: FooterType['personalInfo'];
  nonProfitSection: FooterType['nonProfitSection'];
};

const Footer = ({ lang, footer }: { lang: Locale; footer: FooterProps }) => {
  const {
    cookiePolicy,
    privacyPolicy,
    personalInfo,
    nonProfitSection,
    IntellectualProperty,
  } = footer;

  const [showModalMyInformation, setShowModalMyInformation] = useState(false);

  type FooterPrivacyLink =
    | {
        label: string;
        showModal: Dispatch<SetStateAction<boolean>>;
        endpoint?: never;
      }
    | { label: string; endpoint: string; showModal?: never };

  const footerPrivacyLinks: FooterPrivacyLink[] = [
    {
      label: cookiePolicy.title,
      endpoint: 'cookie-policy',
    },
    {
      label: privacyPolicy.title,
      endpoint: 'privacy-policy',
    },
    {
      label: personalInfo.title,
      endpoint: 'do-not-sell-my-data',
    },
    {
      label: IntellectualProperty.title,
      endpoint: 'Intellectual-Property',
    },
  ];

  // allows user to close modal by pressing esc key
  const handleKeyPress = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setShowModalMyInformation(false);
    }
  };

  useEffect(() => {
    if (showModalMyInformation) {
      window.addEventListener('keydown', handleKeyPress);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [showModalMyInformation]);

  return (
    <>
      <div className="">
        {showModalMyInformation ? (
          <SellMyInformationModal
            lang={lang}
            personalInfo={personalInfo}
            setShowModalMyInformation={setShowModalMyInformation}
          />
        ) : null}
      </div>
      <FooterNavbar
        lang={lang}
        nonProfitSection={nonProfitSection}
        footerPrivacyLinks={footerPrivacyLinks}
      />
    </>
  );
};

export default Footer;
