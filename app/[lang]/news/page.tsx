import { pageMetadata } from '@/app/i18n/metadata';
import ArticlesClient from '../components/articles/ArticlesClient';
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

export async function generateMetadata(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'news');
}

export default async function Page(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return (
    <ArticlesClient
      section="news"
      params={params}
      content={newsContentMap[params.lang]}
    />
  );
}
