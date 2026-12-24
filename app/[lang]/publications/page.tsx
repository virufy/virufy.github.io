import { pageMetadata } from '@/app/i18n/metadata';
import { type Locale } from '@/i18n-config';
import { JsonLd, publicationBreadcrumb } from '../components/JsonLd';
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

const MONTHS = [
  'january','february','march','april','may','june','july','august',
  'september','october','november','december',
];

// Convert the English display dates ("July 2026", "March 8, 2026") to ISO.
function isoDate(text: string): string | undefined {
  const m = text.toLowerCase().match(/([a-z]+)(?:\s+(\d{1,2}),)?\s+(\d{4})/);
  if (!m) return undefined;
  const month = MONTHS.indexOf(m[1]) + 1;
  if (!month) return undefined;
  const mm = String(month).padStart(2, '0');
  return m[2] ? `${m[3]}-${mm}-${m[2].padStart(2, '0')}` : `${m[3]}-${mm}`;
}

export default async function Page(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  const list = enPublicationsContent.newsCards
    .filter((card) => card.contentType === 'publications')
    .map((card, i) => {
      const url = card.url.startsWith('/')
        ? `https://virufy.org${card.url}/`
        : card.url;
      const doi = url.match(/doi\.org\/(10\..+)$|\/doi\/(10\..+)$/);
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'ScholarlyArticle',
          headline: card.title,
          url,
          datePublished: isoDate(card.date),
          ...(doi ? { sameAs: `https://doi.org/${doi[1] ?? doi[2]}` } : {}),
        },
      };
    });
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            publicationBreadcrumb(params.lang, ''),
            {
              '@type': 'CollectionPage',
              '@id': `https://virufy.org/${params.lang}/publications/#page`,
              url: `https://virufy.org/${params.lang}/publications/`,
              name: 'Virufy Publications',
              inLanguage: params.lang,
              isPartOf: { '@id': 'https://virufy.org/#website' },
              mainEntity: { '@type': 'ItemList', itemListElement: list },
            },
          ],
        }}
      />
      <ArticlesClient
        section="publications"
        params={params}
        content={publicationsContentMap[params.lang]}
      />
    </>
  );
}
