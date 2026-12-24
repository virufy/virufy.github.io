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
        slug="press-release-dubai"
        page="publications/press-release-dubai"
      />
      {children}
    </>
  );
}
