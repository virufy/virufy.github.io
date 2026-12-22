import { pageMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return pageMetadata(params.lang, 'do-not-sell-my-data');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
