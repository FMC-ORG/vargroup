/** @jest-environment node */
import { NextRequest, NextResponse } from 'next/server';
import { AppRouterMultisiteProxy, defineProxy } from '@sitecore-content-sdk/nextjs/proxy';
import { MarketLocaleProxy } from '../../i18n/market-locale-proxy';

// Include the SDK-generated English wildcard: it must not override market defaults.
const sites = [
  { name: 'main-website', hostName: '*', language: 'en' },
  { name: 'main-website', hostName: '*', language: 'it-IT' },
  { name: 'vargroup-spain', hostName: 'vargroup-es.vercel.app', language: 'es-ES' },
  { name: 'intranet', hostName: 'vargroup-intranet.vercel.app', language: 'it-IT' },
];
const locales = ['en', 'it-IT', 'es-ES'];

async function route(url: string, cookie = '', cookieResolution = false, initial?: NextResponse) {
  const req = new NextRequest(url, { headers: { host: new URL(url).host, cookie } });
  const locale = new MarketLocaleProxy({
    sites,
    locales,
    useCookieResolution: () => cookieResolution,
  });
  const multisite = new AppRouterMultisiteProxy({
    sites,
    enabled: true,
    useCookieResolution: () => cookieResolution,
  });
  return defineProxy(locale, multisite).exec(req, initial);
}

test.each([
  ['https://vargroup-intranet.vercel.app/', '/intranet/it-IT/', 'it-IT'],
  ['https://vargroup-intranet.vercel.app/en', '/intranet/en', 'en'],
  ['https://vargroup.vercel.app/', '/main-website/it-IT/', 'it-IT'],
  ['https://vargroup-es.vercel.app/', '/vargroup-spain/es-ES/', 'es-ES'],
  ['https://vargroup.vercel.app/en', '/main-website/en', 'en'],
  ['https://vargroup-es.vercel.app/en/About', '/vargroup-spain/en/About', 'en'],
  ['https://vargroup.vercel.app/it-IT/About', '/main-website/it-IT/About', 'it-IT'],
  ['https://vargroup-es.vercel.app/es-ES/About', '/vargroup-spain/es-ES/About', 'es-ES'],
])('rewrites %s to the correct site and locale', async (url, path, language) => {
  const res = await route(url);
  expect(new URL(res.headers.get('x-middleware-rewrite')!).pathname).toBe(path.replace(/\/$/, ''));
  expect(res.headers.get('x-sc-locale')).toBe(language);
});

test('does not interpret a nested content segment as a locale prefix', async () => {
  const res = await route('https://vargroup-es.vercel.app/services/en?campaign=test');
  const rewritten = new URL(res.headers.get('x-middleware-rewrite')!);
  expect(rewritten.pathname).toBe('/vargroup-spain/es-ES/services/en');
  expect(rewritten.search).toBe('?campaign=test');
});

test.each(['sc_site', 'site'])(
  'uses the SDK %s site override for the default language',
  async (key) => {
    const res = await route(`https://vargroup.vercel.app/?${key}=vargroup-spain`);
    expect(new URL(res.headers.get('x-middleware-rewrite')!).pathname).toBe(
      '/vargroup-spain/es-ES',
    );
  },
);

test('uses the selected preview site rather than the preview deployment hostname', async () => {
  const res = await route('https://preview.vercel.app/', 'sc_site=vargroup-spain', true);
  expect(new URL(res.headers.get('x-middleware-rewrite')!).pathname).toBe('/vargroup-spain/es-ES');
});

test('does not let a production site cookie change the market or its language', async () => {
  const res = await route('https://vargroup.vercel.app/', 'sc_site=vargroup-spain');
  expect(new URL(res.headers.get('x-middleware-rewrite')!).pathname).toBe('/main-website/it-IT');
});

test('preserves the Sitecore preview site even when the hostname and query disagree', async () => {
  const res = await route(
    'https://vargroup.vercel.app/?site=main-website',
    'sc_preview=1; sc_site=vargroup-spain',
  );
  expect(new URL(res.headers.get('x-middleware-rewrite')!).pathname).toBe('/vargroup-spain/es-ES');
});

test('keeps an explicit English prefix with a preview site override', async () => {
  const res = await route('https://preview.vercel.app/en?site=vargroup-spain');
  const rewritten = new URL(res.headers.get('x-middleware-rewrite')!);
  expect(rewritten.pathname).toBe('/vargroup-spain/en');
  expect(rewritten.search).toBe('?site=vargroup-spain');
});

test('keeps the existing API and asset bypasses', async () => {
  for (const path of ['/api/subscribe', '/favicon.ico', '/sitecore/api/editing/render']) {
    const res = await route(`https://vargroup-es.vercel.app${path}`);
    expect(res.headers.has('x-middleware-rewrite')).toBe(false);
  }
});

test('preserves an upstream editing locale', async () => {
  const initial = NextResponse.next();
  initial.headers.set('x-sc-locale', 'en');
  const res = await route('https://vargroup-es.vercel.app/', '', false, initial);
  expect(new URL(res.headers.get('x-middleware-rewrite')!).pathname).toBe('/vargroup-spain/en');
});
