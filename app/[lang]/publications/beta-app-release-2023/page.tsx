import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'publications/beta-app-release-2023');
}

export { default } from '../../components/articles/BetaAppRelease2023';
