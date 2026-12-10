import { i18n, type Locale } from '@/i18n-config';
import type { Metadata } from 'next';
import { Montserrat, Nunito_Sans } from 'next/font/google';
import './globals.css';

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito-sans',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://virufy.org'),
  title: 'Virufy | Choose your language',
  description:
    'Visit Virufy in English, Japanese, Spanish or Arabic to explore our research into AI-powered respiratory health screening.',
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params: { lang },
}: Readonly<{
  children: React.ReactNode;
  params: { lang: Locale };
}>) {
  return (
    <html lang={lang ?? i18n.defaultLocale} suppressHydrationWarning>
      <body className={`${montserrat.className} ${nunitoSans.variable}`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
