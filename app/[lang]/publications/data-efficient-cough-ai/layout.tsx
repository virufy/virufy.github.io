import { PublicationJsonLd } from '../../components/JsonLd';
import type { Locale } from '@/i18n-config';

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
        slug="data-efficient-cough-ai"
        page="publications/data-efficient-cough-ai"
      headline="Data-Efficient Cough Analysis Through Active Learning and Segmentation"
      datePublished="2026-03-08"
      />
      {children}
    </>
  );
}
