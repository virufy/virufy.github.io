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
        slug="beta-app-release-2023"
        page="publications/beta-app-release-2023"
      />
      {children}
    </>
  );
}
