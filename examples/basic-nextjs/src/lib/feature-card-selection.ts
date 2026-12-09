type CardCollection<T extends { id: string }> = {
  children?: { results?: T[] | null } | null;
  selectedServices?: { value?: string | null; targetItems?: (T | null)[] | null } | null;
};

const itemKey = (id: string): string => id.trim().replace(/[{}-]/g, '').toLowerCase();

/** A selected service is a reference, not a child-card copy. Preserve authored order
 * even if Edge returns targets in a different order, and never substitute legacy
 * cards when an explicit selection points to missing/unpublished items. */
export function getFeatureCards<T extends { id: string }>(
  datasource?: CardCollection<T> | null,
): T[] {
  const selection = datasource?.selectedServices;
  const ids = selection?.value?.split('|').map(itemKey).filter(Boolean) || [];
  const targets = (selection?.targetItems || []).filter(
    (item): item is T => !!item && typeof item.id === 'string',
  );
  if (!ids.length) return targets.length ? targets : datasource?.children?.results || [];

  const byId = new Map(targets.map((item) => [itemKey(item.id), item]));
  const seen = new Set<string>();
  return ids.flatMap((id) => {
    const item = byId.get(id);
    if (!item || seen.has(id)) return [];
    seen.add(id);
    return [item];
  });
}
