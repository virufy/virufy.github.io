import { redirectStubMetadata } from '@/app/i18n/metadata';

export async function generateMetadata(props: {
  params: Promise<{ lang: import('@/i18n-config').Locale }>;
}) {
  const params = await props.params;
  return redirectStubMetadata(params.lang, 'join-jp');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
