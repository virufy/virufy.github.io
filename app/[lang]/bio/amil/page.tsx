import { redirectStubMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return redirectStubMetadata(params.lang, 'bio/amil');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const AmilBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/amil-bio'} />;
};

export default AmilBioPage;
