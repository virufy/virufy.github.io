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
        slug="beta-app-release-2023"
        page="publications/beta-app-release-2023"
      />
      {children}
    </>
  );
}
