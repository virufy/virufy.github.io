import type { Metadata } from 'next';
import { i18n, type Locale } from '@/i18n-config';
import { usei18n } from '.';
import en from './en/metadata';
import ja from './ja/metadata';
import es from './es/metadata';
import ar from './ar/metadata';

const dictionaries = { en, ja, es, ar };
export type MetadataPage = keyof typeof en;

export function withSeo(
  lang: Locale,
  path: string,
  title: string,
  description: string
): Metadata {
  const normalizedPath = path.replace(/^\/+|\/+$/g, '');
  const urlFor = (locale: Locale) =>
    `https://virufy.org/${locale}/${normalizedPath ? `${normalizedPath}/` : ''}`;
  const canonical = urlFor(lang);
  const locales = { en: 'en_US', ja: 'ja_JP', es: 'es_ES', ar: 'ar_AR' };
  const image = 'https://virufy.org/images/og/virufy-og.jpg';

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: urlFor('en'),
        ja: urlFor('ja'),
        es: urlFor('es'),
        ar: urlFor('ar'),
        'x-default': urlFor('en'),
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Virufy',
      url: canonical,
      title,
      description,
      locale: locales[lang],
      alternateLocale: i18n.locales
        .filter((locale) => locale !== lang)
        .map((locale) => locales[locale]),
      images: [{ url: image, width: 1200, height: 630, alt: 'Virufy' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export function pageMetadata(lang: Locale, page: MetadataPage): Metadata {
  const { title, description } = dictionaries[lang][page];
  return withSeo(
    lang,
    page === 'home' ? '' : page,
    `${title} | Virufy`,
    description
  );
}

export function roleMetadata(lang: Locale, id: string): Metadata {
  const { jobDetails, jobListing } = usei18n(lang);
  const job = jobDetails[id];
  if (!job) return pageMetadata(lang, 'join-us');
  const role =
    job.title + (job.region ? ` (${jobListing.regions[job.region]})` : '');
  const descriptions = {
    en: `Apply for ${role} at Virufy. Learn about responsibilities, qualifications and volunteering with our respiratory health team.`,
    ja: `Virufyの${role}を募集しています。仕事内容、応募資格、呼吸器の健康を支えるボランティア活動についてご覧ください。`,
    es: `Postúlate para ${role} en Virufy. Conoce las responsabilidades, los requisitos y el voluntariado en nuestro equipo de salud respiratoria.`,
    ar: `تقدّم لوظيفة ${role} لدى Virufy. تعرّف على المسؤوليات والمؤهلات والتطوع مع فريق صحة الجهاز التنفسي.`,
  };
  return withSeo(lang, `join-us/${id}`, `${role} | Virufy`, descriptions[lang]);
}

export function blogContent(lang: Locale, slug: string) {
  const key = `blog/${slug}` as MetadataPage;
  return dictionaries[lang][key] ?? dictionaries[lang].blog;
}

export function blogMetadata(lang: Locale, slug: string): Metadata {
  const { title, description } = blogContent(lang, slug);
  const metadata = withSeo(
    lang,
    `blog/${slug}`,
    `${title} | Virufy`,
    description
  );
  // Post bodies exist only in English (every locale renders
  // app/i18n/en/blogPosts), so all four URLs point search engines at the
  // English original instead of competing as duplicates.
  return {
    ...metadata,
    alternates: { canonical: `https://virufy.org/en/blog/${slug}/` },
  };
}

// Pages that only forward visitors elsewhere (short bio links, application
// forms) should not be indexed or listed in the sitemap.
export function redirectStubMetadata(
  lang: Locale,
  page: MetadataPage
): Metadata {
  return {
    ...pageMetadata(lang, page),
    robots: { index: false, follow: true },
  };
}
