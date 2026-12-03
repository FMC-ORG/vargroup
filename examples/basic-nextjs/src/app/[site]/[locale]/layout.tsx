import '../../globals.css';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Bootstrap from 'src/Bootstrap';
import { isSupportedSiteLocale } from 'src/lib/markets';

// The document must be below [locale] to render lang from static route params,
// rather than hardcoding English or making every page depend on request headers.
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ site: string; locale: string }>;
}) {
  const { site, locale } = await params;
  if (!isSupportedSiteLocale(site, locale)) notFound();
  setRequestLocale(`${site}_${locale}`);
  const { isEnabled } = await draftMode();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://edge-platform.sitecorecloud.io" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Bootstrap siteName={site} isPreviewMode={isEnabled} />
        {children}
      </body>
    </html>
  );
}
