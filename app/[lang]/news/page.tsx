import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'news');
}

import SevenNewsClient from './SevenNewsClient';
import { type Locale } from '@/i18n-config';
import enNewsContent from '@/app/i18n/en/news';
import esNewsContent from '@/app/i18n/es/news';
import jaNewsContent from '@/app/i18n/ja/news';
import arNewsContent from '@/app/i18n/ar/news';

const newsContentMap: Record<Locale, typeof enNewsContent> = {
  en: enNewsContent,
  es: esNewsContent,
  ja: jaNewsContent,
  ar: arNewsContent,
};


export default function Page({ params }: { params: { lang: Locale } }) {
  return (
    <SevenNewsClient params={params} content={newsContentMap[params.lang]} />
  );
}
