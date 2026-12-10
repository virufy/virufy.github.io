import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  // Client-side redirect to an external document: keep it out of search results and the sitemap.
  return {
    ...pageMetadata(params.lang, 'virumap-slide-jp'),
    robots: { index: false, follow: true },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
