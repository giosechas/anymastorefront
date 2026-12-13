/**
 * The sequence products are shown in across the site: first all the glosses,
 * then all the lipsticks, then mascara and eyeliner. Matching is done on the
 * Shopify product type, loosely, so a renamed type ("Lipgloss", "Mascara")
 * still lands in the right group instead of falling to the end.
 */
const TYPE_SEQUENCE: Array<{match: RegExp; rank: number}> = [
  {match: /gloss/i, rank: 0},
  {match: /rossett|lipstick/i, rank: 1},
  {match: /mascara|eyeliner/i, rank: 2},
];

const UNKNOWN_RANK = TYPE_SEQUENCE.length;

export function productTypeRank(productType?: string | null): number {
  if (!productType) return UNKNOWN_RANK;
  return (
    TYPE_SEQUENCE.find((entry) => entry.match.test(productType))?.rank ??
    UNKNOWN_RANK
  );
}

/**
 * Groups products by type in the order above. Array#sort is stable, so inside
 * each group the order Shopify returned (the collection's own order) is kept.
 */
export function sortByProductType<T extends {productType?: string | null}>(
  products: readonly T[],
): T[] {
  return [...products].sort(
    (a, b) => productTypeRank(a.productType) - productTypeRank(b.productType),
  );
}
