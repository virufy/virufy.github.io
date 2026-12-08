import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'do-not-sell-my-data');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
