import { pageMetadata } from '@/app/i18n/metadata';
import type { Locale } from '@/i18n-config';
import { PublicationJsonLd } from '../../components/JsonLd';

export async function generateMetadata(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'publications/virufy-white-paper-2026');
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const lang = (await params).lang as Locale;
  return (
    <>
      <PublicationJsonLd
        lang={lang}
        slug="virufy-white-paper-2026"
        page="publications/virufy-white-paper-2026"
        headline="AI-Powered Acoustic Diagnostics for Global Respiratory Health"
        datePublished="2026-06"
      />
      {children}
    </>
  );
}
