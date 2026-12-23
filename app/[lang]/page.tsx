import { pageMetadata } from '@/app/i18n/metadata';
import type { Locale } from '@/i18n-config';
import HomeClient from './HomeServer'; // wraps HomeClient, passes only the home strings

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'home');
}

// Organization and WebSite JSON-LD is rendered site-wide by app/[lang]/layout.tsx.
export default function HomePage({ params }: { params: { lang: Locale } }) {
  return <HomeClient params={params} />;
}
