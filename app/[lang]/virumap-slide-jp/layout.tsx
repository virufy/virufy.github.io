import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  // Client-side redirect to an external document: keep it out of search results and the sitemap.
  return {
    ...pageMetadata(params.lang, 'virumap-slide-jp'),
    robots: { index: false, follow: true },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
