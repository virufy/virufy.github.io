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
        slug="gitex-global-2025-dubai"
        page="publications/gitex-global-2025-dubai"
      />
      {children}
    </>
  );
}
