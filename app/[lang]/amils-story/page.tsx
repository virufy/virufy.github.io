import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'amils-story');
}

import AmilClient from './AmilClient';
import { usei18n } from '../../i18n';
import { type Locale } from '@/i18n-config';

export default function Page({ params }: { params: { lang: Locale } }) {
  return (
    <AmilClient params={params} amilsStory={usei18n(params.lang).amilsStory} />
  );
}
