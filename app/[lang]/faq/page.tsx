import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'faq');
}

import FAQClient from './FAQClient';
import { usei18n } from '../../i18n';
import { type Locale } from '@/i18n-config';

export default function Page({ params }: { params: { lang: Locale } }) {
  return <FAQClient params={params} faq={usei18n(params.lang).faq} />;
}
