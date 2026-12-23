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
        slug="uae-adghw-apr-2025"
        page="publications/uae-adghw-apr-2025"
      />
      {children}
    </>
  );
}
