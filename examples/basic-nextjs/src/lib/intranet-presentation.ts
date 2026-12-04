import type { ComponentProps } from 'lib/component-props';

/** Stable anchors for the existing Intranet instances; author IDs take precedence. */
export function intranetSectionId(params: ComponentProps['params']) {
  return (
    params.RenderingIdentifier ||
    (params.DynamicPlaceholderId ? `intranet-${params.DynamicPlaceholderId}` : undefined)
  );
}

export const intranetSection =
  'mx-auto w-full max-w-7xl px-4 py-5 font-body text-slate-900 sm:px-6 lg:px-8';
export const intranetLink =
  'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4';
