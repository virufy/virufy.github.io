import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'amils-story');
}

import AmilClient from './AmilClient';
import { usei18n } from '../../i18n';
import { type Locale } from '@/i18n-config';

export default async function Page(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return (
    <AmilClient params={params} amilsStory={usei18n(params.lang).amilsStory} />
  );
}
