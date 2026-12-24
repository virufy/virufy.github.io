import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'faq');
}

import FAQClient from './FAQClient';
import { usei18n } from '../../i18n';
import { type Locale } from '@/i18n-config';

export default async function Page(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return <FAQClient params={params} faq={usei18n(params.lang).faq} />;
}
