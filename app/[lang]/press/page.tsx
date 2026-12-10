import { pageMetadata } from '@/app/i18n/metadata';

export function generateMetadata({
  params,
}: {
  params: { lang: import('@/i18n-config').Locale };
}) {
  return pageMetadata(params.lang, 'press');
}

import { redirect } from 'next/navigation';
import { type Locale } from '@/i18n-config';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }, { lang: 'ar' }, { lang: 'ja' }];
}

const PressPage = ({ params: { lang } }: { params: { lang: Locale } }) => {
  redirect(`/${lang}/news`);
};

export default PressPage;
