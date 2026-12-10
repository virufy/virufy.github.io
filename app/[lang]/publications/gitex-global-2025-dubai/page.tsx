import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'publications/gitex-global-2025-dubai');
}

export { default } from '../../components/articles/GitexGlobal2025Dubai';
