import React, { JSX } from 'react';
import { hasRichText, hasText } from '@/lib/field-utils';
import {
  Field,
  ImageField,
  LinkField,
  Link as ContentSdkLink,
  RichText as ContentSdkRichText,
  Text,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { cn } from '@/lib/utils';
import { intranetSection, intranetSectionId, intranetLink } from '@/lib/intranet-presentation';
import { SmartMedia } from '@/components/uiim/media/SmartMedia';

interface CTABannerFields {
  Title: Field<string>;
  Description: Field<string>;
  PrimaryLink: LinkField;
  SecondaryLink: LinkField;
  BackgroundImage: ImageField;
}

type CTABannerProps = ComponentProps & {
  fields: CTABannerFields;
};

const CTABannerDefaultComponent = (): JSX.Element => (
  <div className="component cta-banner">
    <div className="component-content">
      <span className="is-empty-hint">CTABanner</span>
    </div>
  </div>
);

const PrimaryButton = ({
  field,
  isEditing,
  className,
}: {
  field: LinkField;
  isEditing?: boolean;
  className?: string;
}) => {
  if (!field?.value?.href && !isEditing) return null;
  return (
    <ContentSdkLink
      field={field}
      className={cn(
        'inline-flex items-center justify-center px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 rounded-[var(--brand-button-radius,0.375rem)]',
        className,
      )}
    />
  );
};

const SecondaryButton = ({ field, isEditing }: { field: LinkField; isEditing?: boolean }) => {
  if (!field?.value?.href && !isEditing) return null;
  return (
    <ContentSdkLink
      field={field}
      className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold border border-current bg-transparent transition-opacity hover:opacity-70 rounded-[var(--brand-button-radius,0.375rem)]"
    />
  );
};

/* ────────────────────────────────────────────
   Default — centered, --brand-primary background
   ──────────────────────────────────────────── */
export const Default = ({ fields, params, page }: CTABannerProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <CTABannerDefaultComponent />;

  return (
    <div className={cn('component cta-banner', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{
          backgroundColor: 'var(--brand-primary)',
          color: 'var(--brand-primary-foreground)',
        }}
      >
        {(hasText(fields.Title?.value) ||
          isEditing ||
          hasRichText(fields.Description?.value) ||
          fields.PrimaryLink?.value?.href ||
          fields.SecondaryLink?.value?.href) && (
          <div className="mx-auto max-w-3xl text-center">
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text
                field={fields.Title}
                tag="h2"
                className="text-3xl font-bold tracking-tight sm:text-4xl font-heading"
              />
            )}
            {(hasRichText(fields.Description?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Description}
                className="mt-4 text-lg opacity-90 font-body"
              />
            )}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton
                field={fields.PrimaryLink}
                isEditing={isEditing}
                className="bg-[var(--brand-primary-foreground)] text-[var(--brand-primary)]"
              />
              <SecondaryButton field={fields.SecondaryLink} isEditing={isEditing} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   WithImage — full-bleed background with overlay
   ──────────────────────────────────────────── */
export const WithImage = ({ fields, params, page }: CTABannerProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <CTABannerDefaultComponent />;

  return (
    <div className={cn('component cta-banner', styles)} id={RenderingIdentifier}>
      <section className="relative w-full overflow-hidden">
        {(fields.BackgroundImage?.value?.src || isEditing) && (
          <div className="absolute inset-0">
            <SmartMedia
              field={fields.BackgroundImage}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-black/60" />
        {(hasText(fields.Title?.value) ||
          isEditing ||
          hasRichText(fields.Description?.value) ||
          fields.PrimaryLink?.value?.href ||
          fields.SecondaryLink?.value?.href) && (
          <div className="relative z-10 px-4 py-16 md:py-24 text-white">
            <div className="mx-auto max-w-3xl text-center">
              {(hasText(fields.Title?.value) || isEditing) && (
                <Text
                  field={fields.Title}
                  tag="h2"
                  className="text-3xl font-bold tracking-tight sm:text-4xl font-heading"
                />
              )}
              {(hasRichText(fields.Description?.value) || isEditing) && (
                <ContentSdkRichText
                  field={fields.Description}
                  className="mt-4 text-lg opacity-90 font-body"
                />
              )}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <PrimaryButton
                  field={fields.PrimaryLink}
                  isEditing={isEditing}
                  className="bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)]"
                />
                <SecondaryButton field={fields.SecondaryLink} isEditing={isEditing} />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   Split — text left, buttons right
   ──────────────────────────────────────────── */
export const Split = ({ fields, params, page }: CTABannerProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <CTABannerDefaultComponent />;

  return (
    <div className={cn('component cta-banner', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-20"
        style={{ backgroundColor: 'var(--brand-muted, #f5f5f5)' }}
      >
        {(hasText(fields.Title?.value) ||
          isEditing ||
          hasRichText(fields.Description?.value) ||
          fields.PrimaryLink?.value?.href ||
          fields.SecondaryLink?.value?.href) && (
          <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 md:px-6">
            {(hasText(fields.Title?.value) ||
              isEditing ||
              hasRichText(fields.Description?.value)) && (
              <div>
                {(hasText(fields.Title?.value) || isEditing) && (
                  <Text
                    field={fields.Title}
                    tag="h2"
                    className="text-3xl font-bold tracking-tight sm:text-4xl font-heading"
                    style={{ color: 'var(--brand-fg, #111111)' }}
                  />
                )}
                {(hasRichText(fields.Description?.value) || isEditing) && (
                  <ContentSdkRichText
                    field={fields.Description}
                    className="mt-4 text-base font-body"
                    style={{ color: 'var(--brand-muted-foreground, #6b7280)' }}
                  />
                )}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <PrimaryButton
                field={fields.PrimaryLink}
                isEditing={isEditing}
                className="bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)]"
              />
              <SecondaryButton field={fields.SecondaryLink} isEditing={isEditing} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   Minimal — subtle background, inline text + link
   ──────────────────────────────────────────── */
export const Minimal = ({ fields, params, page }: CTABannerProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <CTABannerDefaultComponent />;

  return (
    <div className={cn('component cta-banner', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-10"
        style={{ backgroundColor: 'var(--brand-muted, #f5f5f5)' }}
      >
        {(hasText(fields.Title?.value) ||
          isEditing ||
          hasRichText(fields.Description?.value) ||
          fields.PrimaryLink?.value?.href ||
          fields.SecondaryLink?.value?.href) && (
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between sm:px-6">
            {(hasText(fields.Title?.value) ||
              isEditing ||
              hasRichText(fields.Description?.value)) && (
              <div className="flex-1">
                {(hasText(fields.Title?.value) || isEditing) && (
                  <Text
                    field={fields.Title}
                    tag="p"
                    className="text-lg font-semibold font-heading"
                    style={{ color: 'var(--brand-fg, #111111)' }}
                  />
                )}
                {(hasRichText(fields.Description?.value) || isEditing) && (
                  <ContentSdkRichText
                    field={fields.Description}
                    className="mt-1 text-sm font-body"
                    style={{ color: 'var(--brand-muted-foreground, #6b7280)' }}
                  />
                )}
              </div>
            )}
            <div className="flex shrink-0 items-center gap-3">
              <PrimaryButton
                field={fields.PrimaryLink}
                isEditing={isEditing}
                className="bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)]"
              />
              {(fields.SecondaryLink?.value?.href || isEditing) && (
                <ContentSdkLink
                  field={fields.SecondaryLink}
                  className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                  style={{ color: 'var(--brand-primary)' }}
                />
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

/* Var Group long thin arrow used after text links */
const LongArrow = () => (
  <svg
    width="28"
    height="10"
    viewBox="0 0 28 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    className="shrink-0 transition-transform group-hover:translate-x-1"
    aria-hidden="true"
  >
    <path d="M0 9h26L19 2" />
  </svg>
);

const ServiceBanner = ({
  fields,
  params,
  page,
  story = false,
}: CTABannerProps & { story?: boolean }): JSX.Element => {
  if (!fields) return <CTABannerDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  return (
    <section
      className={cn(
        'component cta-banner relative isolate px-6 md:px-16',
        story
          ? 'flex min-h-[600px] items-end bg-[var(--brand-dark)] pb-16 pt-56 text-white md:min-h-[660px] md:pb-20'
          : 'bg-[var(--brand-bg,#fff)] py-24 text-[var(--brand-fg,#141414)] md:py-28',
        params.styles,
      )}
      id={params.RenderingIdentifier}
    >
      {(fields.BackgroundImage?.value?.src || isEditing) && (
        <div
          className={cn(story ? 'absolute inset-0 -z-20 overflow-hidden' : 'mx-auto mb-6 max-w-xs')}
        >
          <SmartMedia
            field={fields.BackgroundImage}
            {...(story ? { fill: true, sizes: '100vw' } : {})}
            className="object-cover"
          />
        </div>
      )}
      {story && (
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
      )}
      <div className={cn('mx-auto w-full', story ? 'max-w-[1600px]' : 'max-w-[800px] text-center')}>
        {(hasText(fields.Title?.value) || isEditing) && (
          <Text
            field={fields.Title}
            tag="h2"
            className={cn(
              'font-normal leading-tight font-heading',
              story ? 'max-w-md text-2xl' : 'text-3xl md:text-[44px]',
            )}
          />
        )}
        {(hasRichText(fields.Description?.value) || isEditing) && (
          <ContentSdkRichText
            field={fields.Description}
            className={cn(
              'mt-5 text-lg leading-relaxed [&_p+p]:mt-4 [&_a]:underline',
              story ? 'max-w-md' : 'mx-auto max-w-xl',
            )}
          />
        )}
        <div className={cn('flex flex-wrap gap-6', !story && 'justify-center')}>
          {[fields.PrimaryLink, fields.SecondaryLink].map((link, index) =>
            link?.value?.href || isEditing ? (
              <span
                key={index}
                className={cn(
                  'group mt-10 inline-flex items-center gap-4 text-sm',
                  !story && 'text-[var(--brand-primary)]',
                )}
              >
                <ContentSdkLink
                  field={link}
                  className="underline-offset-4 hover:underline focus-visible:underline"
                />
                <LongArrow />
              </span>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
};

export const VarGroupServiceStory = (props: CTABannerProps): JSX.Element => (
  <ServiceBanner {...props} story />
);
export const VarGroupServiceContact = (props: CTABannerProps): JSX.Element => (
  <ServiceBanner {...props} />
);

/** Compact notices and help; no transactional or identity behaviour is implied. */
export const Intranet = ({ fields, params, page }: CTABannerProps): JSX.Element => {
  if (!fields) return <CTABannerDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  return (
    <section
      className={cn('component cta-banner bg-slate-50', params.styles)}
      id={intranetSectionId(params)}
    >
      <div className={intranetSection}>
        <div className="flex flex-col gap-5 border border-blue-100 bg-blue-50 p-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1">
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text field={fields.Title} tag="h2" className="text-lg font-semibold font-heading" />
            )}
            {(hasRichText(fields.Description?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Description}
                className="mt-2 text-sm leading-relaxed text-slate-700 [&_a]:underline"
              />
            )}
            {isEditing && (
              <SmartMedia field={fields.BackgroundImage} className="mt-3 max-h-24 w-auto" />
            )}
          </div>
          <div className="flex shrink-0 flex-wrap gap-4">
            {(fields.PrimaryLink?.value?.href || isEditing) && (
              <ContentSdkLink field={fields.PrimaryLink} className={intranetLink} />
            )}
            {(fields.SecondaryLink?.value?.href || isEditing) && (
              <ContentSdkLink field={fields.SecondaryLink} className={intranetLink} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────
   VarGroup variant — dark navy band with a full-bleed photo/video and a
   centred light statement. With a link it renders as a large quote band with
   a white arrow link; without links it renders as a statement band with extra
   bottom space that the following tile grid overlaps (as on vargroup.com).
   ──────────────────────────────────────────── */
export const VarGroup = ({ fields, params, page }: CTABannerProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <CTABannerDefaultComponent />;

  const hasLinks = !!(fields.PrimaryLink?.value?.href || fields.SecondaryLink?.value?.href);
  const statement = !hasLinks && !isEditing;
  const imageOnly =
    !!fields.BackgroundImage?.value?.src &&
    !hasText(fields.Title?.value) &&
    !hasRichText(fields.Description?.value) &&
    !hasLinks;

  return (
    <div className={cn('component cta-banner', styles)} id={RenderingIdentifier}>
      <section
        className={cn(
          'relative w-full overflow-hidden text-white',
          imageOnly && 'min-h-[520px] md:min-h-[580px]',
        )}
        style={{ backgroundColor: 'var(--brand-dark, #071324)' }}
      >
        {(fields.BackgroundImage?.value?.src || isEditing) && (
          <div className="absolute inset-0">
            <SmartMedia
              field={fields.BackgroundImage}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className={cn('absolute inset-0', statement ? 'bg-black/20' : 'bg-black/45')} />
        {(hasText(fields.Title?.value) ||
          isEditing ||
          hasRichText(fields.Description?.value) ||
          hasLinks) && (
          <div
            className={cn(
              'relative z-10 px-6',
              statement ? 'pb-56 pt-28 md:pb-64 md:pt-36' : 'py-28 md:py-32',
            )}
          >
            <div
              className={cn('mx-auto text-center', statement ? 'max-w-[860px]' : 'max-w-[1000px]')}
            >
              {(hasText(fields.Title?.value) || isEditing) && (
                <Text
                  field={fields.Title}
                  tag="h2"
                  className={cn(
                    'font-heading',
                    statement
                      ? 'text-3xl font-light leading-snug md:text-[36px]'
                      : 'text-4xl font-medium leading-[1.12] tracking-[-0.01em] md:text-[64px]',
                  )}
                />
              )}
              {(hasRichText(fields.Description?.value) || isEditing) && (
                <ContentSdkRichText
                  field={fields.Description}
                  className="mx-auto mt-6 max-w-2xl text-lg font-light opacity-90 font-body"
                />
              )}
              {(hasLinks || isEditing) && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-10">
                  {[fields.PrimaryLink, fields.SecondaryLink].map((link, i) =>
                    link?.value?.href || isEditing ? (
                      <span
                        key={i}
                        className="group inline-flex items-center gap-4 text-base font-semibold font-body"
                      >
                        <ContentSdkLink field={link} className="hover:opacity-80" />
                        <LongArrow />
                      </span>
                    ) : null,
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
