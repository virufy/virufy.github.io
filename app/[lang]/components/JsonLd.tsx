import { pageMetadata, type MetadataPage } from '@/app/i18n/metadata';
import type { Locale } from '@/i18n-config';

const SITE = 'https://virufy.org';

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

/** Site-wide Organization + WebSite graph (rendered once per language layout). */
export function SiteJsonLd({ lang }: { lang: Locale }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['Organization', 'NGO'],
            '@id': `${SITE}/#organization`,
            name: 'Virufy',
            legalName: 'Covid Detection Foundation',
            url: `${SITE}/`,
            logo: `${SITE}/images/logos/virufy.svg`,
            nonprofitStatus: 'Nonprofit501c3',
            sameAs: [
              'https://www.linkedin.com/company/virufy/',
              'https://x.com/VirufyOrg',
              'https://x.com/virufy_japan',
              'https://www.instagram.com/virufy/',
              'https://www.tiktok.com/@virufy',
              'https://www.youtube.com/@virufy1993',
            ],
            description: pageMetadata(lang, 'home').description,
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE}/#website`,
            url: `${SITE}/`,
            name: 'Virufy',
            inLanguage: lang,
            publisher: { '@id': `${SITE}/#organization` },
          },
        ],
      }}
    />
  );
}

/** BreadcrumbList: Home > Publications > (page). */
export function publicationBreadcrumb(
  lang: Locale,
  name: string,
  slug?: string
) {
  const pubs = pageMetadata(lang, 'publications').title as string;
  const items = [
    { name: 'Virufy', url: `${SITE}/${lang}/` },
    { name: pubs.replace(/ \| Virufy$/, ''), url: `${SITE}/${lang}/publications/` },
  ];
  if (slug) items.push({ name, url: `${SITE}/${lang}/publications/${slug}/` });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Article page: BreadcrumbList plus ScholarlyArticle when a headline/date is known. */
export function PublicationJsonLd({
  lang,
  slug,
  page,
  headline,
  datePublished,
}: {
  lang: Locale;
  slug: string;
  page: MetadataPage;
  headline?: string;
  datePublished?: string;
}) {
  const meta = pageMetadata(lang, page);
  const url = `${SITE}/${lang}/publications/${slug}/`;
  const title = (meta.title as string).replace(/ \| Virufy$/, '');
  const graph: object[] = [publicationBreadcrumb(lang, title, slug)];
  if (headline && datePublished) {
    graph.push({
      '@type': 'ScholarlyArticle',
      '@id': `${url}#article`,
      url,
      mainEntityOfPage: url,
      headline,
      name: headline,
      description: meta.description,
      datePublished,
      inLanguage: lang,
      author: { '@id': `${SITE}/#organization` },
      publisher: { '@id': `${SITE}/#organization` },
      isPartOf: { '@id': `${SITE}/#website` },
    });
  }
  return <JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }} />;
}
