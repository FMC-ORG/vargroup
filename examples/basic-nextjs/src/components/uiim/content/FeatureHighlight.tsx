import React, { JSX } from 'react';
import { hasRichText, hasText } from '@/lib/field-utils';
import {
  Field,
  ImageField,
  LinkField,
  NextImage as ContentSdkImage,
  Link as ContentSdkLink,
  RichText as ContentSdkRichText,
  Text,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { cn } from '@/lib/utils';
import { intranetSection, intranetSectionId, intranetLink } from '@/lib/intranet-presentation';
import { SmartMedia } from '@/components/uiim/media/SmartMedia';

interface FeatureHighlightFields {
  EyebrowText: Field<string>;
  Title: Field<string>;
  Description: Field<string>;
  FeatureImage: ImageField;
  PrimaryLink: LinkField;
}

type FeatureHighlightProps = ComponentProps & {
  fields: FeatureHighlightFields;
};

const FeatureHighlightDefaultComponent = (): JSX.Element => (
  <div className="component feature-highlight">
    <div className="component-content">
      <span className="is-empty-hint">FeatureHighlight</span>
    </div>
  </div>
);

const Eyebrow = ({ field, isEditing }: { field: Field<string>; isEditing?: boolean }) => {
  if (!hasText(field?.value) && !isEditing) return null;
  return (
    <Text
      field={field}
      tag="span"
      className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider"
      style={{ color: 'var(--brand-primary)' }}
    />
  );
};

const CtaButton = ({ field, isEditing }: { field: LinkField; isEditing?: boolean }) => {
  if (!field?.value?.href && !isEditing) return null;
  return (
    <ContentSdkLink
      field={field}
      className="mt-6 inline-flex items-center justify-center px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 rounded-[var(--brand-button-radius,0.375rem)]"
      style={{
        backgroundColor: 'var(--brand-primary)',
        color: 'var(--brand-primary-foreground)',
      }}
    />
  );
};

/* ────────────────────────────────────────────
   Default — image right, text left (alternates via CSS)
   ──────────────────────────────────────────── */
export const Default = ({ fields, params, page }: FeatureHighlightProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <FeatureHighlightDefaultComponent />;

  return (
    <div className={cn('component feature-highlight', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:px-6 even:[&]:direction-rtl even:[&>*]:direction-ltr">
          {(isEditing ||
            hasText(fields.EyebrowText?.value) ||
            hasText(fields.Title?.value) ||
            hasRichText(fields.Description?.value) ||
            fields.PrimaryLink?.value?.href) && (
            <div>
              <Eyebrow field={fields.EyebrowText} isEditing={isEditing} />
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
                  className="mt-4 text-base opacity-70 font-body"
                  style={{ color: 'var(--brand-fg, #111111)' }}
                />
              )}
              <CtaButton field={fields.PrimaryLink} isEditing={isEditing} />
            </div>
          )}
          <div className="relative h-full min-h-[400px] overflow-hidden rounded-[var(--brand-card-radius,0.75rem)]">
            {(fields.FeatureImage?.value?.src || isEditing) && (
              <SmartMedia
                field={fields.FeatureImage}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   Centered — centered text above, image below
   ──────────────────────────────────────────── */
export const Centered = ({ fields, params, page }: FeatureHighlightProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <FeatureHighlightDefaultComponent />;

  return (
    <div className={cn('component feature-highlight', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto max-w-4xl">
          {(isEditing ||
            hasText(fields.EyebrowText?.value) ||
            hasText(fields.Title?.value) ||
            hasRichText(fields.Description?.value) ||
            fields.PrimaryLink?.value?.href) && (
            <div className="text-center">
              <Eyebrow field={fields.EyebrowText} isEditing={isEditing} />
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
                  className="mx-auto mt-4 max-w-2xl text-base opacity-70 font-body"
                  style={{ color: 'var(--brand-fg, #111111)' }}
                />
              )}
              <CtaButton field={fields.PrimaryLink} isEditing={isEditing} />
            </div>
          )}
          {(fields.FeatureImage?.value?.src || isEditing) && (
            <div className="relative mt-10 aspect-video overflow-hidden rounded-[var(--brand-card-radius,0.75rem)]">
              <SmartMedia
                field={fields.FeatureImage}
                fill
                sizes="(min-width: 768px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   WithVideo — same as Default but with play button overlay
   ──────────────────────────────────────────── */
export const WithVideo = ({ fields, params, page }: FeatureHighlightProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <FeatureHighlightDefaultComponent />;

  return (
    <div className={cn('component feature-highlight', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-16 md:py-24"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:px-6">
          {(isEditing ||
            hasText(fields.EyebrowText?.value) ||
            hasText(fields.Title?.value) ||
            hasRichText(fields.Description?.value) ||
            fields.PrimaryLink?.value?.href) && (
            <div>
              <Eyebrow field={fields.EyebrowText} isEditing={isEditing} />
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
                  className="mt-4 text-base opacity-70 font-body"
                  style={{ color: 'var(--brand-fg, #111111)' }}
                />
              )}
              <CtaButton field={fields.PrimaryLink} isEditing={isEditing} />
            </div>
          )}
          <div className="relative aspect-video min-h-[300px] overflow-hidden rounded-[var(--brand-card-radius,0.75rem)]">
            {(fields.FeatureImage?.value?.src || isEditing) && (
              <SmartMedia
                field={fields.FeatureImage}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full opacity-90"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="var(--brand-primary-foreground, #fff)"
                >
                  <polygon points="6,3 20,12 6,21" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ────────────────────────────────────────────
   IconLeft — small image left, text right
   ──────────────────────────────────────────── */
export const IconLeft = ({ fields, params, page }: FeatureHighlightProps): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <FeatureHighlightDefaultComponent />;

  return (
    <div className={cn('component feature-highlight', styles)} id={RenderingIdentifier}>
      <section
        className="w-full px-4 py-12 md:py-16"
        style={{ backgroundColor: 'var(--brand-bg, #ffffff)' }}
      >
        <div className="mx-auto flex max-w-4xl items-start gap-6 md:px-6">
          {(fields.FeatureImage?.value?.src || isEditing) && (
            <div className="h-16 w-16 shrink-0 overflow-hidden">
              <ContentSdkImage
                field={fields.FeatureImage}
                className="h-full w-full object-contain"
              />
            </div>
          )}
          <div className="flex-1">
            <Eyebrow field={fields.EyebrowText} isEditing={isEditing} />
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text
                field={fields.Title}
                tag="h3"
                className="text-xl font-bold font-heading"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
            {(hasRichText(fields.Description?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Description}
                className="mt-2 text-sm opacity-70 font-body"
                style={{ color: 'var(--brand-fg, #111111)' }}
              />
            )}
            {(fields.PrimaryLink?.value?.href || isEditing) && (
              <ContentSdkLink
                field={fields.PrimaryLink}
                className="mt-3 inline-flex text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                style={{ color: 'var(--brand-primary)' }}
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

/* Var Group long thin arrow used after text links */
const LongArrow = ({ className }: { className?: string }) => (
  <svg
    width="28"
    height="10"
    viewBox="0 0 28 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    className={cn('shrink-0 transition-transform group-hover:translate-x-1', className)}
    aria-hidden="true"
  >
    <path d="M0 9h26L19 2" />
  </svg>
);

/* Full-bleed 50/50: photo half with a white overlay card (eyebrow as card
   heading + blue square arrow), solid brand-blue half with light title,
   description and a white arrow link. `reversed` puts the blue half left. */
const VarGroupSplit = ({
  fields,
  params,
  page,
  reversed,
}: FeatureHighlightProps & { reversed?: boolean }): JSX.Element => {
  const { styles, RenderingIdentifier } = params;
  const isEditing = page?.mode?.isEditing;
  if (!fields) return <FeatureHighlightDefaultComponent />;
  const href = fields.PrimaryLink?.value?.href;

  return (
    <div className={cn('component feature-highlight', styles)} id={RenderingIdentifier}>
      <section className="grid w-full md:min-h-[700px] md:grid-cols-2">
        <div className={cn('relative min-h-[420px] overflow-hidden', reversed && 'md:order-2')}>
          {(fields.FeatureImage?.value?.src || isEditing) && (
            <SmartMedia
              field={fields.FeatureImage}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          )}
          {(hasText(fields.EyebrowText?.value) || isEditing) && (
            <div
              className={cn(
                'absolute bottom-0 flex min-h-[124px] w-[calc(100%-5rem)] flex-col justify-between bg-[var(--brand-bg,#ffffff)] p-6 pr-16',
                reversed ? 'right-0 md:right-auto md:left-10' : 'left-10',
              )}
              style={{ color: 'var(--brand-fg, #141414)' }}
            >
              <Text
                field={fields.EyebrowText}
                tag="p"
                className="text-base font-normal font-heading"
              />
              {href && !isEditing && (
                <ContentSdkLink
                  field={fields.PrimaryLink}
                  aria-label={fields.PrimaryLink?.value?.text || 'Read more'}
                  className="absolute bottom-0 right-0 flex h-12 w-12 items-center justify-center bg-[var(--brand-primary)] text-[var(--brand-primary-foreground)] transition-opacity hover:opacity-90"
                >
                  <LongArrow className="w-5" />
                </ContentSdkLink>
              )}
            </div>
          )}
        </div>
        {(isEditing ||
          hasText(fields.Title?.value) ||
          hasRichText(fields.Description?.value) ||
          href) && (
          <div
            className={cn(
              'flex flex-col justify-center px-8 py-20 md:px-24',
              reversed && 'md:order-1',
            )}
            style={{
              backgroundColor: 'var(--brand-primary)',
              color: 'var(--brand-primary-foreground)',
            }}
          >
            <div className="max-w-[560px]">
              {(hasText(fields.Title?.value) || isEditing) && (
                <Text
                  field={fields.Title}
                  tag="h2"
                  className="text-3xl font-light leading-snug font-heading md:text-[36px]"
                />
              )}
              {(hasRichText(fields.Description?.value) || isEditing) && (
                <ContentSdkRichText
                  field={fields.Description}
                  className="mt-10 max-w-[420px] text-[15px] leading-relaxed font-body [&_p+p]:mt-4"
                />
              )}
              {(href || isEditing) && (
                <span className="group mt-10 inline-flex items-center gap-4 text-sm font-semibold font-body">
                  <ContentSdkLink field={fields.PrimaryLink} className="hover:opacity-80" />
                  <LongArrow />
                </span>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

/** Employee learning and people content, with an intentionally compact image. */
export const Intranet = ({ fields, params, page }: FeatureHighlightProps): JSX.Element => {
  if (!fields) return <FeatureHighlightDefaultComponent />;
  const isEditing = page?.mode?.isEditing;
  const showImage = !!fields.FeatureImage?.value?.src || isEditing;
  return (
    <section
      className={cn('component feature-highlight bg-slate-50', params.styles)}
      id={intranetSectionId(params)}
    >
      <div className={intranetSection}>
        <div
          className={cn(
            'grid overflow-hidden border border-slate-200 bg-white',
            showImage && 'md:grid-cols-[minmax(0,1fr)_16rem]',
          )}
        >
          <div className="p-6">
            <Eyebrow field={fields.EyebrowText} isEditing={isEditing} />
            {(hasText(fields.Title?.value) || isEditing) && (
              <Text field={fields.Title} tag="h2" className="text-2xl font-semibold font-heading" />
            )}
            {(hasRichText(fields.Description?.value) || isEditing) && (
              <ContentSdkRichText
                field={fields.Description}
                className="mt-3 text-sm leading-relaxed text-slate-600 [&_a]:underline"
              />
            )}
            {(fields.PrimaryLink?.value?.href || isEditing) && (
              <ContentSdkLink field={fields.PrimaryLink} className={cn(intranetLink, 'mt-3')} />
            )}
          </div>
          {showImage && (
            <ContentSdkImage
              field={fields.FeatureImage}
              className="h-52 w-full object-cover md:h-full md:max-h-72"
            />
          )}
        </div>
      </div>
    </section>
  );
};

/* ────────────────────────────────────────────
   VarGroup variant — photo left (overlay card), brand-blue panel right
   ──────────────────────────────────────────── */
export const VarGroup = (props: FeatureHighlightProps): JSX.Element => <VarGroupSplit {...props} />;

/* ────────────────────────────────────────────
   VarGroupReversed variant — brand-blue panel left, photo right
   ──────────────────────────────────────────── */
export const VarGroupReversed = (props: FeatureHighlightProps): JSX.Element => (
  <VarGroupSplit {...props} reversed />
);
