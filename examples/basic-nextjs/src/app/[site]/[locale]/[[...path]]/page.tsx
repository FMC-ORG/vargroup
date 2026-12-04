import { isDesignLibraryPreviewData } from '@sitecore-content-sdk/nextjs/editing';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { draftMode, headers as nextHeaders } from 'next/headers';
import { getPageMetadata } from '@sitecore-content-sdk/nextjs';
import sites from '.sitecore/sites.json';
import { getMarketStaticParams } from 'src/lib/market-static-params';
import { getMarketCanonical, isSupportedSiteLocale } from 'src/lib/markets';
import scConfig from 'sitecore.config';
import client from 'src/lib/sitecore-client';
import Layout from 'src/Layout';
import components from '.sitecore/component-map';
import Providers from 'src/Providers';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { isIndexingAllowed } from 'lib/indexing';
import { getPageLanguages } from 'src/lib/page-languages';
import { getLocalizedPagePath } from 'src/lib/localized-page-path';
import { withIntranetPresentation } from 'src/lib/intranet-demo';

type PageProps = {
  params: Promise<{
    site: string;
    locale: string;
    path?: string[];
    [key: string]: string | string[] | undefined;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { site, locale, path } = await params;
  if (!isSupportedSiteLocale(site, locale)) notFound();
  const draft = await draftMode();

  // Set site and locale to be available in src/i18n/request.ts for fetching the dictionary
  setRequestLocale(`${site}_${locale}`);

  // Fetch the page data from Sitecore
  let page;
  if (draft.isEnabled) {
    const headers = await nextHeaders();
    const previewData = client.getPreviewData(headers);
    if (isDesignLibraryPreviewData(previewData)) {
      page = await client.getDesignLibraryData(previewData);
    } else {
      page = await client.getPreview(previewData);
    }
  } else {
    page = await client.getPage(path ?? [], { site, locale });
  }

  // If the page is not found, return a 404
  if (!page) {
    notFound();
  }

  // Employee-demo defaults only on the normal public Home; Pages controls its own variants.
  if (!draft.isEnabled) page = withIntranetPresentation(page);

  // Fetch the component data from Sitecore (Likely will be deprecated)
  const componentProps = await client.getComponentData(page.layout, {}, components);

  const languageNavigation = await getPageLanguages(page, path ?? [], client);

  return (
    <NextIntlClientProvider>
      <Providers
        page={page}
        componentProps={componentProps}
        languageNavigation={languageNavigation}
      >
        <Layout page={page} />
      </Providers>
    </NextIntlClientProvider>
  );
}

// This function gets called at build and export time to determine
// pages for SSG ("paths", as tokenized array).
export const generateStaticParams = async () => {
  if (process.env.NODE_ENV !== 'development' && scConfig.generateStaticPaths) {
    return getMarketStaticParams(client, sites);
  }
  return [];
};

type AuthoredField = { value?: unknown };

/** Maps this starter's page fields onto the names getPageMetadata reads. */
function toSdkMetadataFields(fields: Record<string, AuthoredField | undefined> | undefined) {
  const text = (field?: AuthoredField) => {
    const value = field?.value;
    if (typeof value !== 'string' && typeof value !== 'number') return undefined;
    return String(value) ? field : undefined;
  };
  const title =
    text(fields?.Title) ??
    text(fields?.metadataTitle) ??
    text(fields?.pageTitle) ??
    text(fields?.ogTitle);

  return {
    ...fields,
    Title: title,
    baseMetadataTitle: text(fields?.baseMetadataTitle) ?? text(fields?.metadataTitle) ?? title,
    baseMetadataDescription:
      text(fields?.baseMetadataDescription) ??
      text(fields?.metadataDescription) ??
      text(fields?.pageSummary) ??
      text(fields?.ogDescription),
    baseMetadataKeywords: text(fields?.baseMetadataKeywords) ?? text(fields?.metadataKeywords),
    baseMetadataAuthor: text(fields?.baseMetadataAuthor) ?? text(fields?.metadataAuthor),
    baseOgTitle: text(fields?.baseOgTitle) ?? text(fields?.ogTitle) ?? title,
    baseOgDescription:
      text(fields?.baseOgDescription) ??
      text(fields?.ogDescription) ??
      text(fields?.metadataDescription) ??
      text(fields?.pageSummary),
    baseOgImage: fields?.baseOgImage ?? fields?.ogImage ?? fields?.thumbnailImage,
  };
}

// Metadata fields for the page.
export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const { path, site, locale } = await params;
  if (!isSupportedSiteLocale(site, locale)) notFound();
  // The same call as for rendering the page. Should be cached by default react behavior
  const page = await client.getPage(path ?? [], { site, locale });
  const route = page?.layout.sitecore.route;
  const draft = await draftMode();
  const localizedPath =
    page && !draft.isEnabled ? await getLocalizedPagePath(page, locale, path ?? [], client) : null;
  const canonicalUrl = route ? getMarketCanonical(site, locale, localizedPath ?? path) : undefined;

  return {
    ...getPageMetadata(
      route && {
        ...route,
        fields: toSdkMetadataFields(
          route.fields as Record<string, AuthoredField | undefined> | undefined,
        ) as typeof route.fields,
      },
    ),
    ...(canonicalUrl && {
      alternates: {
        canonical: canonicalUrl,
      },
    }),
    // Demo sites are not indexed unless SITE_ALLOW_INDEXING=true (ADR 0012).
    ...(!isIndexingAllowed() && {
      robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    }),
  };
};
