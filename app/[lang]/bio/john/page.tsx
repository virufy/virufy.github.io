import { redirectStubMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return redirectStubMetadata(params.lang, 'bio/john');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const JohnBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/john-bio'} />;
};

export default JohnBioPage;
