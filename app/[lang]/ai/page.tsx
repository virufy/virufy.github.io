import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'ai');
}

import AiClient from './AiClient';
import { type Locale } from '@/i18n-config';


export default function Page({ params }: { params: { lang: Locale } }) {
  return <AiClient params={params} />;
}
