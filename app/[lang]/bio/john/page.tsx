import { redirectStubMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return redirectStubMetadata(params.lang, 'bio/john');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const JohnBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/john-bio'} />;
};

export default JohnBioPage;
