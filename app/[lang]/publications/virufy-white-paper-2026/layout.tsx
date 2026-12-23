import { pageMetadata } from '@/app/i18n/metadata';
import type { Locale } from '@/i18n-config';
import { PublicationJsonLd } from '../../components/JsonLd';

export function generateMetadata({
  params,
}: {
  params: { lang: Locale };
}) {
  return pageMetadata(params.lang, 'publications/virufy-white-paper-2026');
}

export default function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  return (
    <>
      <PublicationJsonLd
        lang={params.lang}
        slug="virufy-white-paper-2026"
        page="publications/virufy-white-paper-2026"
        headline="AI-Powered Acoustic Diagnostics for Global Respiratory Health"
        datePublished="2026-06"
      />
      {children}
    </>
  );
}
