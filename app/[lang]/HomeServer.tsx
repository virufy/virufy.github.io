import type { Locale } from '@/i18n-config';
import { usei18n } from '../i18n';
import SevenHomepage from './HomeClient';

// Server wrapper for the home page: resolves the dictionary on the server and
// hands the client component only the `home` strings, so the browser does not
// download every language.
export default function HomeServer({ params }: { params: { lang: Locale } }) {
  return <SevenHomepage params={params} home={usei18n(params.lang).home} />;
}
