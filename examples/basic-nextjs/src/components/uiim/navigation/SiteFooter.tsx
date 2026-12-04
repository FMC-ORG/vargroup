import React, { JSX } from 'react';
import {
  Field,
  ImageField,
  NextImage as ContentSdkImage,
  RichText as ContentSdkRichText,
  Text,
} from '@sitecore-content-sdk/nextjs';
import { hasRichText, hasText } from '@/lib/field-utils';
import Link from 'next/link';
import { ComponentProps } from 'lib/component-props';
import { cn } from '@/lib/utils';
import { intranetSection, intranetSectionId } from '@/lib/intranet-presentation';

type SiteFooterProps = ComponentProps & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fields: any;
};

function getBrandLogo(props: SiteFooterProps): ImageField | undefined {
  const fields = props.fields;
  // Path 1: ComponentQuery → fields.data.datasource
  const fromFields = fields?.data?.datasource?.brandLogo?.jsonValue;
  if (fromFields) return fromFields;
  // Path 2: rendering.fields.data.datasource
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rendering = props.rendering as any;
  const fromRendering = rendering?.fields?.data?.datasource?.brandLogo?.jsonValue;
  if (fromRendering) return fromRendering;
  // Path 3: Direct datasource field access
  const fromDirect = rendering?.fields?.BrandLogo;
  if (fromDirect?.value?.src) return fromDirect;
  return undefined;
}

const SiteFooterDefaultComponent = (): JSX.Element => (
  <div className="component site-footer">
    <div className="component-content">
      <span className="is-empty-hint">SiteFooter</span>
    </div>
  </div>
);

const LINK_COLUMNS = [
  {
    title: 'Products',
    links: ['Overview', 'Features', 'Pricing', 'Integrations'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog', 'Press'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact', 'Documentation', 'Status'],
  },
];

const Logo = ({ brandLogo }: { brandLogo?: ImageField }) => {
  const hasImage = brandLogo?.value?.src;
  return (
    <Link
      href="/"
      className="flex items-center text-xl font-bold tracking-tight"
      style={{ color: 'var(--brand-footer-fg, #ffffff)' }}
    >
      {hasImage ? (
        <ContentSdkImage
          field={brandLogo}
          className="h-8 w-auto object-contain brightness-0 invert sm:h-10"
        />
      ) : (
        <>
          <span style={{ color: 'var(--brand-primary)' }}>Brand</span>Logo
        </>
      )}
    </Link>
  );
};

const SocialIcons = () => (
  <div className="flex items-center gap-4">
    {['X', 'Li', 'Fb', 'Ig'].map((label) => (
      <a
        key={label}
        href="#"
        className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-opacity hover:opacity-70"
        style={{
          backgroundColor: 'var(--brand-footer-fg, #ffffff)',
          color: 'var(--brand-footer-bg, #111111)',
          opacity: 0.2,
        }}
        aria-label={label}
      >
        {label}
      </a>
    ))}
  </div>
);

const Copyright = () => (
  <p className="text-sm opacity-50 font-body" style={{ color: 'var(--brand-footer-fg, #ffffff)' }}>
    &copy; {new Date().getFullYear()} BrandName. All rights reserved.
  </p>
);

/* ────────────────────────────────────────────
   Default — multi-column layout
   ──────────────────────────────────────────── */
export const Default = (props: SiteFooterProps): JSX.Element => {
  const { params } = props;
  const { styles, RenderingIdentifier } = params;
  const brandLogo = getBrandLogo(props);

  if (!params) return <SiteFooterDefaultComponent />;

  return (
    <div className={cn('component site-footer', styles)} id={RenderingIdentifier}>
      <footer
        className="w-full"
        style={{
          backgroundColor: 'var(--brand-footer-bg, #111111)',
          color: 'var(--brand-footer-fg, #ffffff)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
          <div className="grid gap-8 md:grid-cols-5">
            {/* Logo + description */}
            <div className="md:col-span-2 space-y-4">
              <Logo brandLogo={brandLogo} />
              <p className="max-w-xs text-sm opacity-60 font-body">
                Building the future of digital experiences. Trusted by teams worldwide.
              </p>
              <SocialIcons />
            </div>

            {/* Link columns */}
            {LINK_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider opacity-70 font-heading">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm opacity-60 transition-opacity hover:opacity-100 font-body"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div
            className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row"
            style={{ borderColor: 'rgba(255,255,255,0.1)' }}
          >
            <Copyright />
            <div className="flex gap-6 text-sm opacity-50">
              <a href="#" className="hover:opacity-100 transition-opacity">
                Privacy Policy
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* ────────────────────────────────────────────
   Minimal — single row
   ──────────────────────────────────────────── */
export const Minimal = (props: SiteFooterProps): JSX.Element => {
  const { params } = props;
  const { styles, RenderingIdentifier } = params;
  const brandLogo = getBrandLogo(props);

  if (!params) return <SiteFooterDefaultComponent />;

  return (
    <div className={cn('component site-footer', styles)} id={RenderingIdentifier}>
      <footer
        className="w-full"
        style={{
          backgroundColor: 'var(--brand-footer-bg, #111111)',
          color: 'var(--brand-footer-fg, #ffffff)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6">
          <Logo brandLogo={brandLogo} />
          <nav className="flex flex-wrap items-center gap-6 text-sm opacity-60">
            {['About', 'Products', 'Blog', 'Contact', 'Privacy'].map((link) => (
              <a key={link} href="#" className="transition-opacity hover:opacity-100 font-body">
                {link}
              </a>
            ))}
          </nav>
          <Copyright />
        </div>
      </footer>
    </div>
  );
};

/* ────────────────────────────────────────────
   MegaFooter — expanded with newsletter
   ──────────────────────────────────────────── */
export const MegaFooter = (props: SiteFooterProps): JSX.Element => {
  const { params } = props;
  const { styles, RenderingIdentifier } = params;
  const brandLogo = getBrandLogo(props);

  if (!params) return <SiteFooterDefaultComponent />;

  const extraColumns = [
    {
      title: 'Resources',
      links: ['Webinars', 'Case Studies', 'White Papers', 'API Docs'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
    },
  ];

  return (
    <div className={cn('component site-footer', styles)} id={RenderingIdentifier}>
      <footer
        className="w-full"
        style={{
          backgroundColor: 'var(--brand-footer-bg, #111111)',
          color: 'var(--brand-footer-fg, #ffffff)',
        }}
      >
        {/* Newsletter bar */}
        <div className="border-b" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6">
            <div>
              <h3 className="text-lg font-semibold font-heading">Subscribe to our newsletter</h3>
              <p className="mt-1 text-sm opacity-60 font-body">
                Get the latest updates delivered to your inbox.
              </p>
            </div>
            <div className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-[var(--brand-button-radius,0.375rem)] border px-4 py-2 text-sm"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: 'var(--brand-footer-fg, #ffffff)',
                }}
              />
              <button
                type="button"
                className="shrink-0 rounded-[var(--brand-button-radius,0.375rem)] px-5 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--brand-primary)',
                  color: 'var(--brand-primary-foreground)',
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Main footer content */}
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-6">
            <div className="md:col-span-2 space-y-4">
              <Logo brandLogo={brandLogo} />
              <p className="max-w-xs text-sm opacity-60 font-body">
                Building the future of digital experiences. Trusted by teams worldwide.
              </p>
              <SocialIcons />
            </div>

            {LINK_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider opacity-70 font-heading">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm opacity-60 transition-opacity hover:opacity-100 font-body"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {extraColumns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider opacity-70 font-heading">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm opacity-60 transition-opacity hover:opacity-100 font-body"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row"
            style={{ borderColor: 'rgba(255,255,255,0.1)' }}
          >
            <Copyright />
            <div className="flex gap-6 text-sm opacity-50">
              <a href="#" className="hover:opacity-100 transition-opacity">
                Privacy Policy
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                Terms of Service
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                Cookie Settings
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const Intranet = (props: SiteFooterProps): JSX.Element => {
  const { params, page } = props;
  const datasource = props.fields?.data?.datasource;
  if (!datasource || !params) return <SiteFooterDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  const logo = getBrandLogo(props);
  const description: Field<string> | undefined = datasource.brandDescription?.jsonValue;
  const title: Field<string> | undefined = datasource.servicesTitle?.jsonValue;
  const links: Field<string> | undefined = datasource.serviceLinks?.jsonValue;
  const legal: Field<string> | undefined = datasource.legalText?.jsonValue;
  const legalLinks: Field<string> | undefined = datasource.legalLinks?.jsonValue;
  return (
    <footer
      className={cn('component site-footer border-t border-slate-200 bg-white', params.styles)}
      id={intranetSectionId(params)}
    >
      <div className={cn(intranetSection, 'py-8')}>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            {(logo?.value?.src || isEditing) && (
              <ContentSdkImage field={logo} className="mb-3 h-6 w-auto object-contain" />
            )}
            {(hasRichText(description?.value) || isEditing) && (
              <ContentSdkRichText
                field={description}
                className="max-w-lg text-sm leading-relaxed text-slate-600"
              />
            )}
          </div>
          <div>
            {(hasText(title?.value) || isEditing) && (
              <Text field={title} tag="h2" className="text-sm font-semibold font-heading" />
            )}
            {(hasRichText(links?.value) || isEditing) && (
              <ContentSdkRichText
                field={links}
                className="mt-2 text-sm [&_ul]:flex [&_ul]:list-none [&_ul]:flex-wrap [&_ul]:gap-x-5 [&_ul]:p-0 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-[var(--brand-primary)] [&_a:hover]:underline"
              />
            )}
          </div>
        </div>
        <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
          {(hasText(legal?.value) || isEditing) && <Text field={legal} tag="p" />}
          {(hasRichText(legalLinks?.value) || isEditing) && (
            <ContentSdkRichText field={legalLinks} className="[&_a]:underline" />
          )}
        </div>
      </div>
    </footer>
  );
};

/* ────────────────────────────────────────────
   VarGroup variant — light grey footer: logo (muted, not inverted) and short
   blurb left; link columns right under a thin rule with chevrons; legal line
   bottom-left and policy links bottom-right. All market-specific copy and
   links come from the datasource's language version.
   ──────────────────────────────────────────── */
export const VarGroup = (props: SiteFooterProps): JSX.Element => {
  const { params, page } = props;
  if (!params) return <SiteFooterDefaultComponent />;
  const { styles, RenderingIdentifier } = params;
  const brandLogo = getBrandLogo(props);
  const isEditing = page?.mode?.isEditing;
  const datasource = props.fields?.data?.datasource;
  const description: Field<string> | undefined = datasource?.brandDescription?.jsonValue;
  const servicesTitle: Field<string> | undefined = datasource?.servicesTitle?.jsonValue;
  const services: Field<string> | undefined = datasource?.serviceLinks?.jsonValue;
  const legalText: Field<string> | undefined = datasource?.legalText?.jsonValue;
  const legalLinks: Field<string> | undefined = datasource?.legalLinks?.jsonValue;

  return (
    <div className={cn('component site-footer', styles)} id={RenderingIdentifier}>
      <footer
        className="w-full"
        style={{
          backgroundColor: 'var(--brand-footer-bg, #eaeaea)',
          color: 'var(--brand-footer-fg, #4a4a4a)',
        }}
      >
        <div className="mx-auto max-w-[1600px] px-6 pt-16 md:px-16">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="space-y-6 md:col-span-4">
              <Link href="/" className="inline-flex items-center">
                {brandLogo?.value?.src || isEditing ? (
                  <ContentSdkImage
                    field={brandLogo}
                    className="h-7 w-auto object-contain opacity-70 grayscale"
                  />
                ) : (
                  <span className="text-xl font-bold tracking-tight">BrandLogo</span>
                )}
              </Link>
              {(hasRichText(description?.value) || isEditing) && (
                <ContentSdkRichText
                  field={description}
                  className="max-w-xs text-sm leading-relaxed font-body"
                />
              )}
            </div>
            <div className="md:col-span-8">
              {(hasText(servicesTitle?.value) || isEditing) && (
                <Text
                  field={servicesTitle}
                  tag="h2"
                  className="mb-3 text-sm font-normal text-[var(--brand-primary)] font-heading"
                />
              )}
              {(hasRichText(services?.value) || isEditing) && (
                <ContentSdkRichText
                  field={services}
                  className="border-t pt-3 text-xs font-body [&_ul]:grid [&_ul]:list-none [&_ul]:gap-x-10 [&_ul]:p-0 sm:[&_ul]:grid-cols-3 [&_a]:flex [&_a]:items-center [&_a]:justify-between [&_a]:py-2 [&_a]:after:content-['›'] [&_a:hover]:text-[var(--brand-primary)]"
                  style={{ borderColor: 'var(--brand-footer-fg, #4a4a4a)' }}
                />
              )}
            </div>
          </div>
          <div
            className="mt-14 flex flex-col gap-4 border-t py-8 text-xs md:flex-row md:items-start md:justify-between"
            style={{ borderColor: 'var(--brand-footer-fg, #4a4a4a)' }}
          >
            {(hasText(legalText?.value) || isEditing) && (
              <Text
                field={legalText}
                tag="p"
                className="max-w-3xl text-xs leading-relaxed font-body"
              />
            )}
            {(hasRichText(legalLinks?.value) || isEditing) && (
              <ContentSdkRichText
                field={legalLinks}
                className="text-xs font-body md:max-w-md md:text-right [&_a:hover]:text-[var(--brand-primary)]"
              />
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
