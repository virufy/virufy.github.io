import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'publications/beta-app-release-2023');
}

export { default } from '../../components/articles/BetaAppRelease2023';
