import type { NextRequest, NextResponse } from 'next/server';
import { LocaleProxy, type LocaleProxyConfig } from '@sitecore-content-sdk/nextjs/proxy';
import { SITE_KEY } from '@sitecore-content-sdk/content/site';
import { PREVIEW_KEY } from '@sitecore-content-sdk/content/editing';
import { getMarket } from '../lib/markets';

type MarketLocaleProxyConfig = LocaleProxyConfig & {
  useCookieResolution?: (req: NextRequest) => boolean;
};

/**
 * Keep the SDK rewrite/header behaviour, but use the selected market's default.
 * Its base LocaleProxy otherwise defaults to en, irrespective of SiteInfo.language.
 */
export class MarketLocaleProxy extends LocaleProxy {
  constructor(protected config: MarketLocaleProxyConfig) {
    super(config);
  }

  protected getLocaleFromPath(path: string): string | undefined {
    const firstSegment = path.split('/')[1];
    return this.config.locales.find((locale) => locale === firstSegment);
  }

  protected getLanguage(req: NextRequest, res?: NextResponse): string {
    const upstreamLocale = this.getLanguageFromHeader(res);
    if (upstreamLocale) return upstreamLocale;

    // Mirror AppRouterMultisiteProxy's site selection so locale and site cannot
    // disagree in Pages preview, query-string previews or Vercel Preview.
    const previewSite = req.cookies.get(PREVIEW_KEY)?.value;
    const siteOverride = previewSite
      ? req.cookies.get(SITE_KEY)?.value
      : req.nextUrl.searchParams.get(SITE_KEY) ||
        req.nextUrl.searchParams.get('site') ||
        (this.config.useCookieResolution?.(req) && req.cookies.get(SITE_KEY)?.value);
    const site = siteOverride ? this.siteResolver.getByName(siteOverride) : this.getSite(req, res);

    return (
      getMarket(site?.name || '')?.defaultLocale || site?.language || super.getLanguage(req, res)
    );
  }
}
