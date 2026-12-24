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
        slug="gitex-global-2025-dubai"
        page="publications/gitex-global-2025-dubai"
      />
      {children}
    </>
  );
}
