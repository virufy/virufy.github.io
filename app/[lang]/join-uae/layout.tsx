import { redirectStubMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return redirectStubMetadata(params.lang, 'join-uae');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
