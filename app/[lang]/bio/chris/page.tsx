import { redirectStubMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return redirectStubMetadata(params.lang, 'bio/chris');
}

import RedirectWithSpinner from '../../components/RedirectWithSpinner';

const ChrisBioPage = () => {
  return <RedirectWithSpinner targetUrl={'https://tiny.cc/chris-bio'} />;
};

export default ChrisBioPage;
