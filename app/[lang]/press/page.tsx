import type { Metadata } from 'next';
import Link from 'next/link';
import { type Locale } from '@/i18n-config';
import { usei18n } from '../../i18n';
import { withSeo } from '@/app/i18n/metadata';
import { ColorProps, TextSizeProps } from '../themes';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }, { lang: 'ar' }, { lang: 'ja' }];
}

export async function generateMetadata(props: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  const { press } = usei18n(lang);
  return withSeo(lang, 'press', press.meta.title, press.meta.description);
}

// Internal links in the shared data are written as /en/...; point them at the current language.
const localize = (url: string, lang: Locale) =>
  url.startsWith('/en/') ? `/${lang}/${url.slice(4)}` : url;

const sectionTitle = `mb-6 ${TextSizeProps.h2} ${ColorProps.textGreenDark}`;

const PressPage = async (props: { params: Promise<{ lang: Locale }> }) => {
  const { lang } = await props.params;
  const { press, publications } = usei18n(lang);
  const { hero, logo, boilerplate, facts, papers, talks, contact } = press;
  const paperItems = publications.newsCards.filter(
    (c) => c.contentType === 'publications'
  );

  return (
    <main
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="bg-[#F3F8FF] pb-24 text-[#2c3540]"
    >
      {/* HERO */}
      <section className="mx-auto max-w-5xl px-6 pb-8 pt-24 md:pt-32">
        <div className="mb-6 inline-flex items-center rounded-full border border-[#bcc7d4] bg-[#d9eaf8] px-5 py-1 text-[#084b8a]">
          {hero.tag}
        </div>
        <h1 className={`mb-6 text-black ${TextSizeProps.h1}`}>{hero.title}</h1>
        <p className={`max-w-3xl ${TextSizeProps.p}`}>{hero.subtitle}</p>
      </section>

      {/* LOGO */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h2 className={sectionTitle}>{logo.title}</h2>
        <p className="mb-6 max-w-3xl text-lg">{logo.text}</p>
        <div className="flex flex-col items-start gap-4">
          <div className="flex h-40 w-full max-w-md items-center justify-center rounded-2xl border border-[#bcc7d4] bg-white p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logos/virufy.svg"
              alt={logo.alt}
              width={202}
              height={60}
              className="h-auto w-48"
            />
          </div>
          <a
            href="/images/logos/virufy.svg"
            download
            className="rounded border-2 border-solid border-[#3074DC] bg-white px-5 py-3 font-bold text-[#3074DC] hover:bg-[#D7E4F8]"
          >
            {logo.download}
          </a>
          <p className="text-base text-[#4a5663]">{logo.usage}</p>
        </div>
      </section>

      {/* BOILERPLATE */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h2 className={sectionTitle}>{boilerplate.title}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#bcc7d4] bg-white p-6">
            <h3 className="mb-3 text-lg font-semibold text-[#084b8a]">
              {boilerplate.shortLabel}
            </h3>
            <p className="leading-relaxed">{boilerplate.short}</p>
          </div>
          <div className="rounded-2xl border border-[#bcc7d4] bg-white p-6">
            <h3 className="mb-3 text-lg font-semibold text-[#084b8a]">
              {boilerplate.longLabel}
            </h3>
            <p className="leading-relaxed">{boilerplate.long}</p>
          </div>
        </div>
      </section>

      {/* FACT SHEET */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h2 className={sectionTitle}>{facts.title}</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#bcc7d4] bg-white">
          <table className="w-full border-collapse text-start">
            <thead className="bg-[#d9eaf8] text-[#084b8a]">
              <tr>
                <th scope="col" className="px-4 py-3 text-start">
                  {facts.columns.fact}
                </th>
                <th scope="col" className="px-4 py-3 text-start">
                  {facts.columns.value}
                </th>
                <th scope="col" className="px-4 py-3 text-start">
                  {facts.columns.source}
                </th>
              </tr>
            </thead>
            <tbody>
              {facts.rows.map((r) => (
                <tr key={r.fact} className="border-t border-[#e1e8f0]">
                  <th scope="row" className="px-4 py-3 text-start font-medium">
                    {r.fact}
                  </th>
                  <td className="px-4 py-3 font-semibold">{r.value}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/${lang}${r.sourcePath || '/'}`}
                      className="text-[#0E72C9] underline"
                    >
                      {r.source}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* PAPERS */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h2 className={sectionTitle}>{papers.title}</h2>
        <p className="mb-6 max-w-3xl text-lg">{papers.text}</p>
        <ul className="space-y-3">
          {paperItems.map((p) => (
            <li
              key={p.url}
              className="rounded-2xl border border-[#bcc7d4] bg-white p-4"
            >
              <a
                href={localize(p.url, lang)}
                className="font-medium text-[#0E72C9] underline"
                {...(p.url.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {p.title}
              </a>
              <span className="block text-sm text-[#4a5663]">{p.date}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link
            href={`/${lang}/publications`}
            className="font-bold text-[#3074DC] underline"
          >
            {papers.allLink}
          </Link>
        </p>
      </section>

      {/* TALKS */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h2 className={sectionTitle}>{talks.title}</h2>
        <p className="mb-6 max-w-3xl text-lg">{talks.text}</p>
        <ul className="space-y-3">
          {talks.items.map((t) => (
            <li
              key={t.path}
              className="rounded-2xl border border-[#bcc7d4] bg-white p-4"
            >
              <Link
                href={`/${lang}${t.path}`}
                className="font-medium text-[#0E72C9] underline"
              >
                {t.title}
              </Link>
              <span className="block text-sm text-[#4a5663]">{t.date}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CONTACT */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h2 className={sectionTitle}>{contact.title}</h2>
        <p className="mb-4 max-w-3xl text-lg">{contact.text}</p>
        <a
          href={`mailto:${contact.email}`}
          className="text-xl font-semibold text-[#0E72C9] underline"
        >
          {contact.email}
        </a>
      </section>
    </main>
  );
};

export default PressPage;
