'use client';
import React from 'react';
import {
  ComponentPropsCollection,
  ComponentPropsContext,
  Page,
  SitecoreProvider,
} from '@sitecore-content-sdk/nextjs';
import scConfig from 'sitecore.config';
import components from '.sitecore/component-map.client';
import { LanguageNavigationContext } from 'src/lib/language-navigation';
import type { PageLanguageNavigation } from 'src/lib/page-languages';

export default function Providers({
  children,
  page,
  componentProps = {},
  languageNavigation = null,
}: {
  children: React.ReactNode;
  page: Page;
  componentProps?: ComponentPropsCollection;
  languageNavigation?: PageLanguageNavigation | null;
}) {
  return (
    <SitecoreProvider
      api={scConfig.api}
      componentMap={components}
      page={page}
      loadImportMap={() => import('.sitecore/import-map.client')}
    >
      <LanguageNavigationContext.Provider value={languageNavigation}>
        <ComponentPropsContext value={componentProps}>{children}</ComponentPropsContext>
      </LanguageNavigationContext.Provider>
    </SitecoreProvider>
  );
}
