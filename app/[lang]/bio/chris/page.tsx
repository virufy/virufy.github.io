import { redirectStubMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return redirectStubMetadata(params.lang, 'bio/chris');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const ChrisBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/chris-bio'} />;
};

export default ChrisBioPage;
