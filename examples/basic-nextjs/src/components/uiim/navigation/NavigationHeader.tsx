'use client';

import React, { JSX, useState, useEffect, useId } from 'react';
import { hasText } from '@/lib/field-utils';
import {
  Field,
  ImageField,
  LinkField,
  NextImage as ContentSdkImage,
  Link as ContentSdkLink,
  Text,
} from '@sitecore-content-sdk/nextjs';
import Link from 'next/link';
import { ComponentProps } from 'lib/component-props';
import { cn } from '@/lib/utils';
import { intranetSectionId, intranetLink } from '@/lib/intranet-presentation';
import { TypeaheadSearchBox } from '@/lib/search-ui/TypeaheadSearchBox';
import { LanguageSwitcher } from '@/lib/language-navigation';
import { getMarketPath } from '@/lib/markets';

interface NavigationLinkFields {
  id: string;
  linkText: { jsonValue: Field<string> };
  linkUrl: { jsonValue: LinkField };
}

interface NavigationHeaderDatasource {
  brandLogo: { jsonValue: ImageField };
  ctaLabel: { jsonValue: Field<string> };
  ctaLink: { jsonValue: LinkField };
  // Optional header search slot — renders a typeahead in the nav row when
  // SearchIndex is filled on the datasource. Empty = no search box.
  searchIndex?: { jsonValue: Field<string> };
  titleMapping?: { jsonValue: Field<string> };
  linkMapping?: { jsonValue: Field<string> };
  resultsPage?: { jsonValue: LinkField };
  maxSuggestions?: { jsonValue: Field<string> };
  children: {
    results: NavigationLinkFields[];
  };
}

interface NavigationHeaderFields {
  data: {
    datasource: NavigationHeaderDatasource;
  };
}

type NavigationHeaderProps = ComponentProps & {
  fields: NavigationHeaderFields;
};

const NavigationHeaderDefaultComponent = (): JSX.Element => (
  <div className="component navigation-header">
    <div className="component-content">
      <span className="is-empty-hint">NavigationHeader</span>
    </div>
  </div>
);

const Logo = ({
  className,
  brandLogo,
  href = '/',
}: {
  className?: string;
  brandLogo?: ImageField;
  href?: string;
}) => {
  const hasImage = brandLogo?.value?.src;
  return (
    <Link
      href={href}
      className={cn('flex items-center text-xl font-bold tracking-tight', className)}
      style={{ color: 'var(--brand-header-fg, inherit)' }}
    >
      {hasImage ? (
        <ContentSdkImage field={brandLogo} className="h-8 w-auto object-contain sm:h-10" />
      ) : (
        <>
          <span style={{ color: 'var(--brand-primary)' }}>Brand</span>Logo
        </>
      )}
    </Link>
  );
};

const NavLinks = ({ className, items }: { className?: string; items: NavigationLinkFields[] }) => (
  <nav className={cn('hidden md:flex items-center gap-6', className)}>
    {items.map((item) => (
      <ContentSdkLink
        key={item.id}
        field={item.linkUrl?.jsonValue}
        className="text-sm font-medium transition-opacity hover:opacity-70"
        style={{ color: 'var(--brand-header-fg, inherit)' }}
      >
        {hasText(item.linkText?.jsonValue?.value) && <Text field={item.linkText?.jsonValue} />}
      </ContentSdkLink>
    ))}
  </nav>
);

const MobileMenu = ({
  items,
  open,
  onClose,
}: {
  items: NavigationLinkFields[];
  open: boolean;
  onClose: () => void;
}) => {
  if (!open) return null;
  return (
    <div className="md:hidden border-t" style={{ borderColor: 'var(--brand-border, #e5e7eb)' }}>
      <div className="px-4 py-4 flex flex-col gap-4">
        {items.map((item) => (
          <ContentSdkLink
            key={item.id}
            field={item.linkUrl?.jsonValue}
            className="text-sm font-medium"
            style={{ color: 'var(--brand-header-fg, inherit)' }}
            onClick={onClose}
          >
            {hasText(item.linkText?.jsonValue?.value) && <Text field={item.linkText?.jsonValue} />}
          </ContentSdkLink>
        ))}
      </div>
    </div>
  );
};

const CtaButton = ({
  className,
  label,
  link,
  isEditing,
}: {
  className?: string;
  label?: Field<string>;
  link?: LinkField;
  isEditing?: boolean;
}) => {
  if (!link?.value?.href && !isEditing) return null;

  const ctaClassName = cn(
    'hidden md:inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90',
    className,
  );
  const ctaStyle = {
    backgroundColor: 'var(--brand-primary)',
    color: 'var(--brand-primary-foreground)',
  };

  if (!link) {
    return (
      <span className={ctaClassName} style={ctaStyle}>
        {hasText(label?.value) && <Text field={label} />}
      </span>
    );
  }

  return (
    <ContentSdkLink field={link} className={ctaClassName} style={ctaStyle}>
      {hasText(label?.value) && <Text field={label} />}
    </ContentSdkLink>
  );
};

// The in-row search slot: glass pill sized for the nav bar, only when the
// datasource carries a search index. Hidden on mobile (the bar is too tight).
const HeaderSearch = ({
  datasource,
  page,
  rendering,
}: Pick<ComponentProps, 'page' | 'rendering'> & {
  datasource: NavigationHeaderDatasource;
}) => {
  if (!datasource.searchIndex?.jsonValue?.value) return null;
  return (
    <div className="hidden md:block">
      <TypeaheadSearchBox
        compact
        onDark
        fields={{
          SearchIndex: datasource.searchIndex?.jsonValue,
          TitleMapping: datasource.titleMapping?.jsonValue,
          LinkMapping: datasource.linkMapping?.jsonValue,
          ResultsPage: datasource.resultsPage?.jsonValue,
          MaxSuggestions: datasource.maxSuggestions?.jsonValue,
        }}
        page={page}
        rendering={rendering}
        className="w-44 lg:w-64"
      />
    </div>
  );
};

const MenuButton = ({ open, onClick }: { open: boolean; onClick: () => void }) => (
  <button
    className="md:hidden p-2"
    onClick={onClick}
    aria-label="Toggle menu"
    style={{ color: 'var(--brand-header-fg, inherit)' }}
  >
    {open ? (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    ) : (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    )}
  </button>
);

export const Default = ({
  fields,
  params,
  page,
  rendering,
}: NavigationHeaderProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const [menuOpen, setMenuOpen] = useState(false);

  const datasource = fields?.data?.datasource;
  if (!datasource) return <NavigationHeaderDefaultComponent />;

  const links = datasource.children?.results || [];
  const brandLogo = datasource.brandLogo?.jsonValue;

  return (
    <div className={cn('component navigation-header', styles)} id={RenderingIdentifier}>
      <header
        className="w-full border-b"
        style={{
          backgroundColor: 'var(--brand-header-bg, #ffffff)',
          borderColor: 'var(--brand-border, #e5e7eb)',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo brandLogo={brandLogo} />
          <NavLinks items={links} />
          <div className="flex items-center gap-3">
            <HeaderSearch datasource={datasource} page={page} rendering={rendering} />
            <CtaButton
              label={datasource.ctaLabel?.jsonValue}
              link={datasource.ctaLink?.jsonValue}
              isEditing={isEditing}
            />
            <MenuButton open={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
          </div>
        </div>
        <MobileMenu items={links} open={menuOpen} onClose={() => setMenuOpen(false)} />
      </header>
    </div>
  );
};

export const Transparent = ({ fields, params, page }: NavigationHeaderProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const datasource = fields?.data?.datasource;

  useEffect(() => {
    if (!datasource) return;
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [datasource]);

  if (!datasource) return <NavigationHeaderDefaultComponent />;

  const links = datasource.children?.results || [];
  const brandLogo = datasource.brandLogo?.jsonValue;

  return (
    <div className={cn('component navigation-header', styles)} id={RenderingIdentifier}>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300',
          scrolled ? 'border-b shadow-sm' : '',
        )}
        style={{
          backgroundColor: scrolled ? 'var(--brand-header-bg, #ffffff)' : 'transparent',
          borderColor: scrolled ? 'var(--brand-border, #e5e7eb)' : 'transparent',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo
            brandLogo={brandLogo}
            className={cn('transition-colors duration-300', !scrolled && 'drop-shadow-sm')}
          />
          <NavLinks
            items={links}
            className={cn(
              'transition-colors duration-300',
              !scrolled && '[&_a]:!text-white [&_a]:drop-shadow-sm',
            )}
          />
          <div className="flex items-center gap-2">
            <CtaButton
              label={datasource.ctaLabel?.jsonValue}
              link={datasource.ctaLink?.jsonValue}
              isEditing={isEditing}
            />
            <MenuButton open={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
          </div>
        </div>
        <MobileMenu items={links} open={menuOpen} onClose={() => setMenuOpen(false)} />
      </header>
    </div>
  );
};

export const Minimal = ({ fields, params }: NavigationHeaderProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;

  const datasource = fields?.data?.datasource;
  if (!datasource) return <NavigationHeaderDefaultComponent />;

  const brandLogo = datasource.brandLogo?.jsonValue;

  return (
    <div className={cn('component navigation-header', styles)} id={RenderingIdentifier}>
      <header
        className="w-full"
        style={{
          backgroundColor: 'var(--brand-header-bg, #ffffff)',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-4 sm:px-6">
          <Logo brandLogo={brandLogo} />
        </div>
      </header>
    </div>
  );
};

/** Internal navigation only; no simulated account, search or login controls. */
export const Intranet = ({ fields, params, page }: NavigationHeaderProps): JSX.Element => {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const datasource = fields?.data?.datasource;
  if (!datasource) return <NavigationHeaderDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  const items = datasource.children?.results || [];
  const home = getMarketPath(page?.siteName || '', page?.locale || '') || '/';
  const italian = page?.locale === 'it-IT';
  return (
    <header
      className={cn(
        'component navigation-header border-t-4 border-[var(--brand-primary)] bg-white text-slate-900',
        params.styles,
      )}
      id={intranetSectionId(params)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
    >
      <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        {(datasource.brandLogo?.jsonValue?.value?.src || isEditing) && (
          <Link
            href={home}
            className="mr-auto inline-flex shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <ContentSdkImage
              field={datasource.brandLogo?.jsonValue}
              className="h-6 w-auto max-w-28 object-contain sm:h-7 sm:max-w-36"
            />
          </Link>
        )}
        {(datasource.ctaLink?.jsonValue?.value?.href || isEditing) && (
          <ContentSdkLink
            field={datasource.ctaLink?.jsonValue}
            className={cn(intranetLink, 'ml-auto hidden sm:inline-flex')}
          >
            {(hasText(datasource.ctaLabel?.jsonValue?.value) || isEditing) && (
              <Text field={datasource.ctaLabel?.jsonValue} />
            )}
          </ContentSdkLink>
        )}
        <LanguageSwitcher />
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-slate-200 md:hidden"
          aria-label={italian ? 'Menu di navigazione' : 'Toggle navigation'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(!open)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d={open ? 'm6 6 12 12M6 18 18 6' : 'M3 6h18M3 12h18M3 18h18'} />
          </svg>
        </button>
      </div>
      <nav
        id={menuId}
        aria-label={italian ? 'Navigazione dipendenti' : 'Employee navigation'}
        className={cn(
          'mx-auto max-w-7xl flex-col gap-x-7 border-t border-slate-100 px-4 pb-2 sm:px-6 md:flex md:flex-row md:flex-wrap lg:px-8',
          open ? 'flex' : 'hidden',
        )}
      >
        {items.map((item) => (
          <ContentSdkLink
            key={item.id}
            field={item.linkUrl?.jsonValue}
            onClick={() => setOpen(false)}
            className={cn(intranetLink, 'font-medium text-slate-700')}
          >
            {(hasText(item.linkText?.jsonValue?.value) || isEditing) && (
              <Text field={item.linkText?.jsonValue} />
            )}
          </ContentSdkLink>
        ))}
      </nav>
    </header>
  );
};

/* ────────────────────────────────────────────
   VarGroup variant — white 80px bar, logo left, light nav links beside it,
   search + burger icons right, burger opens a full-width link panel (all sizes)
   ──────────────────────────────────────────── */
export const VarGroup = ({
  fields,
  params,
  page,
  rendering,
}: NavigationHeaderProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  const [menuOpen, setMenuOpen] = useState(false);

  const datasource = fields?.data?.datasource;
  if (!datasource) return <NavigationHeaderDefaultComponent />;

  const links = datasource.children?.results || [];
  const brandLogo = datasource.brandLogo?.jsonValue;

  return (
    <div className={cn('component navigation-header', styles)} id={RenderingIdentifier}>
      <header
        className="relative w-full"
        style={{
          backgroundColor: 'var(--brand-header-bg, #ffffff)',
          color: 'var(--brand-header-fg, #141414)',
        }}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center gap-3 px-4 sm:gap-8 sm:px-6 md:px-16">
          <Logo
            brandLogo={brandLogo}
            href={getMarketPath(page?.siteName || '', page?.locale || '')}
            className="shrink-0 [&_img]:h-7 [&_img]:sm:h-8"
          />
          <nav className="hidden flex-1 items-center gap-6 xl:flex 2xl:gap-10">
            {links.map((item) => (
              <ContentSdkLink
                key={item.id}
                field={item.linkUrl?.jsonValue}
                className="text-[15px] font-normal font-body transition-colors hover:text-[var(--brand-primary)]"
              >
                {hasText(item.linkText?.jsonValue?.value) && (
                  <Text field={item.linkText?.jsonValue} />
                )}
              </ContentSdkLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-6">
            <LanguageSwitcher />
            <HeaderSearch datasource={datasource} page={page} rendering={rendering} />
            {/* Optional CTA as a Var Group text link (the live site has none; empty = hidden
                outside editing, placeholder stays clickable in Pages) */}
            {(datasource.ctaLink?.jsonValue?.value?.href || isEditing) && (
              <ContentSdkLink
                field={datasource.ctaLink?.jsonValue}
                className="hidden items-center text-sm font-semibold text-[var(--brand-primary)] font-body transition-opacity hover:opacity-80 md:inline-flex"
              >
                {hasText(datasource.ctaLabel?.jsonValue?.value) && (
                  <Text field={datasource.ctaLabel?.jsonValue} />
                )}
              </ContentSdkLink>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="p-1 transition-colors hover:text-[var(--brand-primary)]"
            >
              <svg
                width="22"
                height="16"
                viewBox="0 0 22 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {menuOpen ? (
                  <>
                    <line x1="4" y1="1" x2="18" y2="15" />
                    <line x1="18" y1="1" x2="4" y2="15" />
                  </>
                ) : (
                  <>
                    <line x1="1" y1="1.5" x2="21" y2="1.5" />
                    <line x1="1" y1="8" x2="21" y2="8" />
                    <line x1="1" y1="14.5" x2="21" y2="14.5" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div
            className="absolute left-0 right-0 top-full z-50 border-t"
            style={{
              backgroundColor: 'var(--brand-header-bg, #ffffff)',
              borderColor: 'var(--brand-border, #c8c8c8)',
            }}
          >
            <nav className="mx-auto grid max-w-[1600px] gap-6 px-6 py-10 sm:grid-cols-2 md:px-16 lg:grid-cols-3">
              {links.map((item) => (
                <ContentSdkLink
                  key={item.id}
                  field={item.linkUrl?.jsonValue}
                  className="text-2xl font-light font-heading transition-colors hover:text-[var(--brand-primary)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {hasText(item.linkText?.jsonValue?.value) && (
                    <Text field={item.linkText?.jsonValue} />
                  )}
                </ContentSdkLink>
              ))}
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};
