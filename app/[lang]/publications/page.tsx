import { pageMetadata } from '@/app/i18n/metadata';
import { type Locale } from '@/i18n-config';
import ArticlesClient from '../components/articles/ArticlesClient';
import enPublicationsContent from '@/app/i18n/en/publications';
import esPublicationsContent from '@/app/i18n/es/publications';
import jaPublicationsContent from '@/app/i18n/ja/publications';
import arPublicationsContent from '@/app/i18n/ar/publications';

const publicationsContentMap: Record<Locale, typeof enPublicationsContent> = {
  en: enPublicationsContent,
  es: esPublicationsContent,
  ja: jaPublicationsContent,
  ar: arPublicationsContent,
};

export async function generateMetadata(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'publications');
}

export default async function Page(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return (
    <ArticlesClient
      section="publications"
      params={params}
      content={publicationsContentMap[params.lang]}
    />
  );
}
