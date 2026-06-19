import type { Metadata } from 'next';
import { Lato, Open_Sans } from 'next/font/google';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import { AppProviders } from '@/app/providers/AppProviders';
import '@/app/styles/globals.css';

// У Lato из Google Fonts нет кириллицы, поэтому кириллические глифы падают
// на Open Sans — ближайший по духу гуманистический шрифт с кириллицей.
const lato = Lato({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-open-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Meta');
  return { title: t('title'), description: t('description') };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${lato.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <AppRouterCacheProvider options={{ key: 'mui' }}>
          <NextIntlClientProvider locale={locale} messages={messages} now={new Date()}>
            <AppProviders>{children}</AppProviders>
          </NextIntlClientProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
