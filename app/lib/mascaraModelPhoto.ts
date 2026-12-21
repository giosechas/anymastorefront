const MODEL_PHOTO_SLUG: Record<string, string> = {
  'anima-leopard': 'leopard',
  'anima-panther': 'panther',
  'anima-candy-rosa': 'candy-rosa',
  'anima-candy-tiffany': 'candy-tiffany',
  'anima-street': 'street',
  'anima-urban': 'urban',
};

/** Only mascara/eyeliner products get a "model applying it" gallery photo. */
export function getMascaraModelPhoto(
  productType: string,
  animaHandle: string | undefined,
): {url: string; altText: string} | undefined {
  if (productType !== 'Mascara/Eyeliner') return undefined;
  const slug = animaHandle && MODEL_PHOTO_SLUG[animaHandle];
  if (!slug) return undefined;

  return {
    url: `/images/mascara-model/${slug}.jpg`,
    altText: 'Modella applica il mascara Anyma',
  };
}

/** Pervinca (LILLA) mascara has its own "model applying it" photos — eye
 * close-ups already framed for the card, so they must NOT get the zoom the
 * black mascara photos need. Street only has the Giada shot; Candy Rosa and
 * Leopard share Anna, Laura and Giada. */
const PERVINCA_PHOTOS: Record<string, string[]> = {
  'anima-street': ['giada-street'],
  'anima-candy-rosa': ['anna', 'laura', 'giada'],
  'anima-leopard': ['anna', 'laura', 'giada'],
};

export function getPervincaModelPhotos(
  productType: string,
  animaHandle: string | undefined,
  colorTag: string | undefined,
): {url: string; altText: string}[] {
  if (productType !== 'Mascara/Eyeliner' || colorTag !== 'LILLA') return [];
  const files = (animaHandle && PERVINCA_PHOTOS[animaHandle]) || [];
  return files.map((f) => ({
    url: `/images/mascara-model/pervinca/${f}.jpg`,
    altText: 'Modella applica il mascara Anyma',
  }));
}
