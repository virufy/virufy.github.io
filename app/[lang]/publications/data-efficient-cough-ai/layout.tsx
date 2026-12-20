import { PublicationJsonLd } from '../../components/JsonLd';
import type { Locale } from '@/i18n-config';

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
        slug="data-efficient-cough-ai"
        page="publications/data-efficient-cough-ai"
      headline="Data-Efficient Cough Analysis Through Active Learning and Segmentation"
      datePublished="2026-03-08"
      />
      {children}
    </>
  );
}
