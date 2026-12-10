import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'bio/amil');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const AmilBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/amil-bio'} />;
};

export default AmilBioPage;
