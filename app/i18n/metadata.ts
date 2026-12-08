import type { Metadata } from 'next';
import type { Locale } from '@/i18n-config';
import { usei18n } from '.';
import en from './en/metadata';
import ja from './ja/metadata';
import es from './es/metadata';
import ar from './ar/metadata';

const dictionaries = { en, ja, es, ar };
export type MetadataPage = keyof typeof en;

export function pageMetadata(lang: Locale, page: MetadataPage): Metadata {
  const { title, description } = dictionaries[lang][page];
  return { title: `${title} | Virufy`, description };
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
  return { title: `${role} | Virufy`, description: descriptions[lang] };
}

export function blogContent(lang: Locale, slug: string) {
  const key = `blog/${slug}` as MetadataPage;
  return dictionaries[lang][key] ?? dictionaries[lang].blog;
}

export function blogMetadata(lang: Locale, slug: string): Metadata {
  const { title, description } = blogContent(lang, slug);
  return { title: `${title} | Virufy`, description };
}
