import { getFeatureCards } from '@/lib/feature-card-selection';

const first = {
  id: 'aabb-ccdd',
  cardTitle: { jsonValue: { value: 'First', editable: '<span>First</span>' } },
};
const second = { id: '1122-3344', cardTitle: { jsonValue: { value: 'Second' } } };
const legacy = { id: 'legacy', cardTitle: { jsonValue: { value: 'Legacy' } } };

test('legacy lists retain the same objects and order', () => {
  const results = [first, second];
  expect(getFeatureCards({ children: { results } })).toBe(results);
});

test.each([undefined, null, { value: '', targetItems: [] }])(
  'no selection preserves legacy children (%p)',
  (selectedServices) => {
    expect(getFeatureCards({ selectedServices, children: { results: [legacy] } })).toEqual([
      legacy,
    ]);
  },
);

test('uses authored reference order, normalizes GUID syntax and preserves SDK editable metadata', () => {
  const cards = getFeatureCards({
    children: { results: [legacy] },
    selectedServices: { value: '{11223344}|{AABB-CCDD}', targetItems: [first, second] },
  });
  expect(cards).toEqual([second, first]);
  expect(cards[1]).toBe(first);
  expect(cards[1].cardTitle.jsonValue).toBe(first.cardTitle.jsonValue);
});

test('deduplicates references and excludes unrelated or missing targets', () => {
  expect(
    getFeatureCards({
      selectedServices: { value: 'missing|AABBCCDD|aabb-ccdd', targetItems: [null, first, second] },
    }),
  ).toEqual([first]);
});

test('an unresolved explicit selection must not fall back to unrelated legacy cards', () => {
  expect(
    getFeatureCards({
      children: { results: [legacy] },
      selectedServices: { value: '{missing}', targetItems: [] },
    }),
  ).toEqual([]);
});

test('handles absent datasource, targets and children', () => {
  expect(getFeatureCards()).toEqual([]);
  expect(getFeatureCards(null)).toEqual([]);
  expect(getFeatureCards({ selectedServices: { value: '{missing}', targetItems: null } })).toEqual(
    [],
  );
  expect(getFeatureCards({ children: null })).toEqual([]);
});

test('accepts targets from rendering fixtures without raw IDs', () => {
  expect(getFeatureCards({ selectedServices: { targetItems: [first, second] } })).toEqual([
    first,
    second,
  ]);
});
