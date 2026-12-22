import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'publications/gitex-global-2025-dubai');
}

export { default } from '../../components/articles/GitexGlobal2025Dubai';
