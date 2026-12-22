import { pageMetadata } from '@/app/i18n/metadata';
import type { Locale } from '@/i18n-config';
import HomeClient from './HomeClient';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'home');
}

export default async function HomePage(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'NGO'],
        '@id': 'https://virufy.org/#organization',
        name: 'Virufy',
        url: 'https://virufy.org/',
        logo: 'https://virufy.org/images/logos/virufy.svg',
        sameAs: [
          'https://www.linkedin.com/company/virufy/',
          'https://x.com/VirufyOrg',
          'https://x.com/virufy_japan',
          'https://www.instagram.com/virufy/',
          'https://www.tiktok.com/@virufy',
          'https://www.youtube.com/@virufy1993',
        ],
        description: pageMetadata(params.lang, 'home').description,
      },
      {
        '@type': 'WebSite',
        '@id': 'https://virufy.org/#website',
        url: 'https://virufy.org/',
        name: 'Virufy',
        inLanguage: params.lang,
        publisher: { '@id': 'https://virufy.org/#organization' },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <HomeClient params={params} />
    </>
  );
}
