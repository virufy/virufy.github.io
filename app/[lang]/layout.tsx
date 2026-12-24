import { i18n, type Locale } from '@/i18n-config';
import Footer from './Footer';
import Navbar from './Navbar';
import SearchProvider from './SearchProvider';
import ClientConsentWrapper from './components/ClientConsentWrapper';
import SetHtmlLang from './components/SetHtmlLang';
import { SiteJsonLd } from './components/JsonLd';
import { Suspense } from 'react';
import { usei18n } from '../i18n';

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = (await params).lang as Locale;
  // Resolve the dictionary on the server and hand client components only the
  // slice they render, so the browser does not download every language.
  const { navbar, footer, cookieModal } = usei18n(lang);

  return (
    <>
      <SiteJsonLd lang={lang} />
      <SetHtmlLang lang={lang} />
      <ClientConsentWrapper cookieModal={cookieModal} />
      <SearchProvider>
        <Suspense fallback={null}>
          <Navbar lang={lang} navbar={navbar} />
        </Suspense>

        <section>{children}</section>
        <Footer
          lang={lang}
          footer={{
            cookiePolicy: { title: footer.cookiePolicy.title },
            privacyPolicy: { title: footer.privacyPolicy.title },
            IntellectualProperty: { title: footer.IntellectualProperty.title },
            personalInfo: footer.personalInfo,
            nonProfitSection: footer.nonProfitSection,
          }}
        />
      </SearchProvider>
    </>
  );
}
