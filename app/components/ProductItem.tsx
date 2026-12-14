import {useEffect, useState} from 'react';
import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import type {
  ProductItemFragment,
  CollectionItemFragment,
  RecommendedProductFragment,
} from 'storefrontapi.generated';
import {useVariantUrl} from '~/lib/variants';
import {AddToCartButton} from '~/components/AddToCartButton';
import {useAside} from '~/components/Aside';
import {WishlistHeart} from '~/components/WishlistHeart';
import {NotifyBell} from '~/components/NotifyBell';
import {findAnimaByTag} from '~/lib/animas';
import {getMascaraModelPhoto} from '~/lib/mascaraModelPhoto';
import {getLipstickModelPhotos} from '~/lib/lipstickModelPhoto';
import {getGlossModelPhotos} from '~/lib/glossModelPhoto';
import {getColorTag, getCatalogTitle} from '~/lib/productCopy';
import {useLocale, useT, useDict} from '~/lib/i18n';
import {HIDE_PRICES, PRELAUNCH_CTA} from '~/lib/config';

const IMAGE_ROTATE_MS = 3000;

/** Where the brushed eye actually sits in each mascaraModelPhoto — these
 * are per-anima crops, not a single reusable composition, so the hover
 * zoom origin has to be looked up per anima instead of guessed once. */
const MASCARA_EYE_ORIGIN: Record<string, string> = {
  leopard: '78% -5%',
  panther: '62% -8%',
  candyRosa: '70% -5%',
  candyTiffany: '60% -5%',
  street: '65% -5%',
  urban: '45% -5%',
};

export function ProductItem({
  product,
  loading,
  labelTick,
  cardIndex,
  isActive,
}: {
  product:
    CollectionItemFragment | ProductItemFragment | RecommendedProductFragment;
  loading?: 'eager' | 'lazy';
  labelTick?: number;
  cardIndex?: number;
  isActive?: boolean;
}) {
  const variantUrl = useVariantUrl(product.handle);
  const {open} = useAside();
  const {code} = useLocale();
  const t = useT();
  const dict = useDict();
  const rotatingLabels = dict.hero.rotatingCta;
  // Only the product's open/closed shots for now — skip swatch smears,
  // video thumbnails, etc. until more categorized photography exists.
  const gallery = 'images' in product ? product.images.nodes.slice(0, 2) : [];
  const images = gallery.length > 1 ? gallery : [product.featuredImage];
  const [activeIndex, setActiveIndex] = useState(0);
  const [initialDelay] = useState(() => Math.random() * IMAGE_ROTATE_MS);
  const image = images[activeIndex] ?? product.featuredImage;
  const rawVariant = product.variants?.nodes?.[0];
  const variant = rawVariant
    ? {
        ...rawVariant,
        product: {
          handle: product.handle,
          title: product.title,
          ...('tags' in product ? {tags: product.tags} : {}),
          ...('productType' in product
            ? {productType: product.productType}
            : {}),
        },
      }
    : undefined;
  const anima = 'tags' in product ? findAnimaByTag(product.tags) : undefined;
  const mascaraModelPhoto =
    'productType' in product
      ? getMascaraModelPhoto(product.productType, anima?.handle)
      : undefined;
  const colorTag = 'tags' in product ? getColorTag(product.tags) : undefined;
  const productType =
    'productType' in product ? product.productType : undefined;
  const displayTitle = !productType
    ? product.title
    : getCatalogTitle(productType, colorTag, anima?.name, code);
  const lipstickModelPhotos =
    'productType' in product
      ? getLipstickModelPhotos(product.productType, colorTag)
      : [];
  const glossModelPhotos =
    'productType' in product
      ? getGlossModelPhotos(product.productType, colorTag)
      : [];
  const colorModelPhotos = lipstickModelPhotos.length
    ? lipstickModelPhotos
    : glossModelPhotos;
  const [colorPhotoIndex, setColorPhotoIndex] = useState(0);
  function pickNextColorPhoto() {
    if (colorModelPhotos.length < 2) return;
    setColorPhotoIndex((prev) => {
      let next = prev;
      while (next === prev) {
        next = Math.floor(Math.random() * colorModelPhotos.length);
      }
      return next;
    });
  }
  const modelPhoto = mascaraModelPhoto ?? colorModelPhotos[colorPhotoIndex];

  useEffect(() => {
    if (images.length < 2) return;
    let intervalId: ReturnType<typeof setInterval>;
    const nextRandomIndex = (current: number) => {
      if (images.length < 3) return (current + 1) % images.length;
      let next = current;
      while (next === current) next = Math.floor(Math.random() * images.length);
      return next;
    };
    const timeoutId = setTimeout(() => {
      setActiveIndex((i) => nextRandomIndex(i));
      intervalId = setInterval(() => {
        setActiveIndex((i) => nextRandomIndex(i));
      }, IMAGE_ROTATE_MS);
    }, initialDelay);
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length, initialDelay]);

  const activeLabel =
    labelTick != null && cardIndex != null
      ? rotatingLabels[(cardIndex + labelTick) % rotatingLabels.length]
      : rotatingLabels[0];

  return (
    <div
      className={`group relative ${isActive ? 'is-active' : ''}`}
      onMouseEnter={
        colorModelPhotos.length > 1 ? pickNextColorPhoto : undefined
      }
    >
      <Link
        className="block"
        key={product.id}
        prefetch="intent"
        to={variantUrl}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-white">
          {image && (
            <Image
              alt={image.altText || displayTitle}
              data={image}
              loading={loading}
              sizes="(min-width: 45em) 400px, 100vw"
              className="relative z-[1] h-full w-full object-cover transition-[opacity,transform] duration-500"
            />
          )}
          {modelPhoto && (
            <img
              src={modelPhoto.url}
              alt={modelPhoto.altText}
              style={{
                transformOrigin: mascaraModelPhoto
                  ? (MASCARA_EYE_ORIGIN[anima?.key ?? ''] ?? '50% 28%')
                  : '50% 68%',
                transition:
                  'opacity 250ms ease, transform 500ms cubic-bezier(0.16,1,0.3,1) 250ms',
              }}
              className={`absolute inset-0 z-[2] h-full w-full scale-100 object-cover opacity-0 group-hover:opacity-100 ${
                mascaraModelPhoto
                  ? 'group-hover:scale-[1.9]'
                  : 'group-hover:scale-[1.15]'
              }`}
            />
          )}
          <div className="absolute right-2 top-2 z-10 flex flex-col gap-2">
            <WishlistHeart
              className="shadow-sm"
              item={{
                id: product.id,
                handle: product.handle,
                title: displayTitle,
                image: image
                  ? {url: image.url, altText: image.altText}
                  : undefined,
                price: product.priceRange.minVariantPrice,
              }}
            />
            {variant?.availableForSale || PRELAUNCH_CTA ? (
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <AddToCartButton
                  onClick={() => open('cart')}
                  lines={[
                    {
                      merchandiseId: variant.id,
                      quantity: 1,
                      selectedVariant: variant,
                    },
                  ]}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 shadow-sm backdrop-blur-sm transition-transform hover:scale-110"
                >
                  <CartAddIcon />
                </AddToCartButton>
              </div>
            ) : (
              variant && !PRELAUNCH_CTA && <NotifyBell productId={product.id} />
            )}
          </div>
        </div>
        <h4 className="mt-3 text-[10px] uppercase tracking-[0.05em] text-nero/70 no-underline transition-all duration-300 group-hover:text-nero group-[.is-active]:text-nero">
          {displayTitle}
        </h4>
      </Link>
      {!HIDE_PRICES && (
        <small className="mt-1 block text-[10px] text-nero/60 no-underline">
          <Money data={product.priceRange.minVariantPrice} />
        </small>
      )}
      {PRELAUNCH_CTA ? (
        labelTick != null && cardIndex != null && variant ? (
          <AddToCartButton
            onClick={() => open('cart')}
            lines={[
              {
                merchandiseId: variant.id,
                quantity: 1,
                selectedVariant: variant,
              },
            ]}
            className="mt-2 flex h-9 w-full items-center justify-center border border-fuchsia bg-fuchsia text-[10px] uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-nero active:border-gold active:bg-gold active:text-nero group-[.is-active]:border-gold group-[.is-active]:bg-gold group-[.is-active]:text-nero"
          >
            <span className="inline-grid">
              {rotatingLabels.map((label, i) => (
                <span
                  key={i}
                  aria-hidden={
                    i !== (cardIndex + labelTick) % rotatingLabels.length
                  }
                  className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                    i === (cardIndex + labelTick) % rotatingLabels.length
                      ? 'opacity-100'
                      : 'opacity-0'
                  }`}
                >
                  {label}
                </span>
              ))}
            </span>
          </AddToCartButton>
        ) : (
          variant && (
            <AddToCartButton
              onClick={() => open('cart')}
              lines={[
                {
                  merchandiseId: variant.id,
                  quantity: 1,
                  selectedVariant: variant,
                },
              ]}
              className="mt-2 flex h-9 w-full items-center justify-center border border-fuchsia bg-fuchsia text-[10px] uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-nero active:border-gold active:bg-gold active:text-nero"
            >
              {t('product.soldOut')}
            </AddToCartButton>
          )
        )
      ) : null}

      {variant && (
        <div className="pointer-events-none absolute inset-0 bottom-[4.75rem] flex items-center justify-center bg-nero/0 opacity-0 transition-all duration-200 group-hover:bg-nero/40 group-hover:opacity-100">
          <div className="pointer-events-auto">
            <AddToCartButton
              disabled={!variant.availableForSale && !PRELAUNCH_CTA}
              onClick={() => open('cart')}
              lines={[
                {
                  merchandiseId: variant.id,
                  quantity: 1,
                  selectedVariant: variant,
                },
              ]}
              className="border border-paper bg-paper/0 px-5 py-2 text-[11px] uppercase tracking-[0.15em] text-paper transition-colors hover:bg-paper hover:text-nero disabled:cursor-not-allowed disabled:opacity-50"
            >
              {variant.availableForSale
                ? PRELAUNCH_CTA
                  ? t('product.soldOut')
                  : t('product.addToCart')
                : t('product.soldOut')}
            </AddToCartButton>
          </div>
        </div>
      )}
    </div>
  );
}

function CartAddIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="var(--nero)"
      strokeWidth={1.5}
    >
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}
