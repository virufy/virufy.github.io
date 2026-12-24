import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  // Same article as /news/gitex-global-2025-dubai/ (the URL the news list
  // links to), so point search engines there.
  const metadata = pageMetadata(
    params.lang,
    'publications/gitex-global-2025-dubai'
  );
  return {
    ...metadata,
    alternates: {
      canonical: `https://virufy.org/${params.lang}/news/gitex-global-2025-dubai/`,
    },
  };
}

export { default } from '../../components/articles/GitexGlobal2025Dubai';
