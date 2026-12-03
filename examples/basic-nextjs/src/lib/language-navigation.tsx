'use client';

import { createContext, useContext } from 'react';
import { useRouter } from 'next/navigation';
import type { PageLanguageNavigation } from './page-languages';

// Interface chrome, not authored Sitecore fields.
const labels: Record<
  string,
  { name: string; selector: string; unavailable: string; editing: string }
> = {
  en: {
    name: 'English',
    selector: 'Language',
    unavailable: 'unavailable',
    editing: 'Use the Sitecore language controls in editing or preview.',
  },
  'it-IT': {
    name: 'Italiano',
    selector: 'Lingua',
    unavailable: 'non disponibile',
    editing: 'Usa i controlli lingua di Sitecore in modifica o anteprima.',
  },
  'es-ES': {
    name: 'Español',
    selector: 'Idioma',
    unavailable: 'no disponible',
    editing: 'Utiliza los controles de idioma de Sitecore en edición o vista previa.',
  },
};

export const LanguageNavigationContext = createContext<PageLanguageNavigation | null>(null);

export function LanguageSwitcher() {
  const navigation = useContext(LanguageNavigationContext);
  const router = useRouter();
  if (!navigation) return null;
  const ui = labels[navigation.locale] || labels.en;

  return (
    <label className="relative block shrink-0" title={navigation.disabled ? ui.editing : undefined}>
      <span className="sr-only">{ui.selector}</span>
      <select
        value={navigation.locale}
        disabled={navigation.disabled}
        onChange={(event) => {
          const option = navigation.options.find((item) => item.locale === event.target.value);
          if (navigation.disabled || !option?.href || option.locale === navigation.locale) return;
          // Use the public browser URL for query/hash, never the SDK's internal rewrite.
          router.push(option.href + window.location.search + window.location.hash);
        }}
        className="min-h-11 w-24 cursor-pointer appearance-none rounded-none border border-transparent bg-transparent pl-2 pr-6 text-sm font-medium hover:text-[var(--brand-primary)] focus-visible:border-current focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-60"
      >
        {navigation.options.map((option) => (
          <option
            key={option.locale}
            value={option.locale}
            lang={option.locale}
            disabled={!option.href && option.locale !== navigation.locale}
            className="bg-white text-black"
          >
            {labels[option.locale]?.name || option.locale}
            {!option.href && !navigation.disabled && option.locale !== navigation.locale
              ? ` — ${ui.unavailable}`
              : ''}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="m4 6 4 4 4-4" />
      </svg>
    </label>
  );
}
