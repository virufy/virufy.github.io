import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'bio/ankit');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const AnkitBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/ankit-bio'} />;
};

export default AnkitBioPage;
