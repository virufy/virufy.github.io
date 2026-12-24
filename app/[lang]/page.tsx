import { pageMetadata } from '@/app/i18n/metadata';
import type { Locale } from '@/i18n-config';
import HomeClient from './HomeServer'; // wraps HomeClient, passes only the home strings

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'home');
}

// Organization and WebSite JSON-LD is rendered site-wide by app/[lang]/layout.tsx.
export default async function HomePage(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const params = await props.params;
  return <HomeClient params={params} />;
}
