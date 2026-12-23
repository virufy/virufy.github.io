import { redirectStubMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return redirectStubMetadata(params.lang, 'bio/ankit');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const AnkitBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/ankit-bio'} />;
};

export default AnkitBioPage;
