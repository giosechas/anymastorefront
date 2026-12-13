import {Link, redirect, useLoaderData} from 'react-router';
import type {Route} from './+types/($locale).collections.$handle';
import {getPaginationVariables, Analytics} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';
import {ProductItem} from '~/components/ProductItem';
import type {ProductItemFragment} from 'storefrontapi.generated';
import {
  ANIME,
  findAnimaByCollectionHandle,
  isComingSoonProduct,
  isHiddenAnimaHandle,
} from '~/lib/animas';
import {getAnimaAnimalVideo} from '~/lib/animaVideo';
import {sortByProductType} from '~/lib/productOrder';
import {pickLocale} from '~/lib/locale';
import {useLocale, useT} from '~/lib/i18n';

export const meta: Route.MetaFunction = ({data, params}) => {
  const anima = data
    ? findAnimaByCollectionHandle(data.collection.handle)
    : undefined;
  const title = anima ? `Anyma ${anima.name}` : (data?.collection.title ?? '');
  const fullTitle = `Anyma Beauty | ${title}`;
  const description =
    anima && data?.collection.description
      ? data.collection.description.slice(0, 155)
      : undefined;
  const origin = 'https://anyma-beauty.com';
  const prefix = params.locale ? `/${params.locale}` : '';
  const canonical = data?.collection.handle
    ? `${origin}${prefix}/collections/${data.collection.handle}`
    : undefined;
  const ogImage = data?.collection.image?.url;

  const tags: ReturnType<Route.MetaFunction> = [{title: fullTitle}];
  if (anima?.comingSoon) {
    tags.push({name: 'robots', content: 'noindex, nofollow'});
  }
  if (description) {
    tags.push({name: 'description', content: description});
  }
  if (canonical) {
    tags.push({tagName: 'link', rel: 'canonical', href: canonical});
  }
  tags.push(
    {property: 'og:title', content: fullTitle},
    ...(description
      ? [{property: 'og:description', content: description}]
      : []),
    ...(canonical ? [{property: 'og:url', content: canonical}] : []),
    {property: 'og:type', content: 'website'},
    ...(ogImage ? [{property: 'og:image', content: ogImage}] : []),
    {property: 'og:site_name', content: 'Anyma Beauty'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: fullTitle},
    ...(description
      ? [{name: 'twitter:description', content: description}]
      : []),
    ...(ogImage ? [{name: 'twitter:image', content: ogImage}] : []),
  );
  return tags;
};

export async function loader(args: Route.LoaderArgs) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  return {...deferredData, ...criticalData};
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 */
async function loadCriticalData({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  const {storefront} = context;
  // High enough that every Anyma collection arrives in one page, so the
  // grid shows the whole range at once with no "load more" step.
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 250,
  });

  if (!handle) {
    throw redirect('/collections');
  }

  const [{collection}] = await Promise.all([
    storefront.query(COLLECTION_QUERY, {
      variables: {handle, ...paginationVariables},
      // Add other queries here, so that they are loaded in parallel
    }),
  ]);

  if (!collection) {
    throw new Response(`Collection ${handle} not found`, {
      status: 404,
    });
  }

  if (isHiddenAnimaHandle(handle)) {
    throw new Response(null, {status: 404});
  }

  // The API handle might be localized, so redirect to the localized handle
  redirectIfHandleIsLocalized(request, {handle, data: collection});

  return {
    collection: {
      ...collection,
      products: {
        ...collection.products,
        nodes: sortByProductType(collection.products.nodes),
      },
    },
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 */
function loadDeferredData({context}: Route.LoaderArgs) {
  return {};
}

export default function Collection() {
  const {collection} = useLoaderData<typeof loader>();
  const anima = findAnimaByCollectionHandle(collection.handle);
  const animalVideo = anima ? getAnimaAnimalVideo(anima.key) : undefined;
  const {code, href} = useLocale();
  const t = useT();

  return (
    <div className="bg-paper">
      <header className="mx-auto max-w-3xl px-6 pb-6 pt-16 text-center sm:pt-24">
        <h1 className="font-display text-4xl uppercase tracking-[0.03em] text-nero sm:text-5xl">
          {anima ? `Anyma ${anima.name}` : collection.title}
        </h1>
        {collection.description && (
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-nero/70">
            {collection.description}
          </p>
        )}

        {anima && (
          <div className="mt-6">
            <p className="mb-2 text-[10px] uppercase tracking-[0.15em] text-nero/50">
              {t('collection.cambiaLaTuaAnyma')}
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {ANIME.filter((a) => !a.comingSoon).map((a) => {
                const isCurrent = a.key === anima.key;
                return isCurrent ? (
                  <span
                    key={a.key}
                    aria-current="true"
                    className="rounded-full px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] text-paper"
                    style={{backgroundColor: a.color}}
                  >
                    {a.name}
                  </span>
                ) : (
                  <Link
                    key={a.key}
                    to={href(`/collections/${a.handle}`)}
                    className="rounded-full border px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] opacity-70 transition-opacity hover:opacity-100"
                    style={{borderColor: a.color, color: a.color}}
                  >
                    {a.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {anima && (
        <section className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 px-6 py-10 sm:grid-cols-2 sm:gap-12 sm:py-16">
          <div className={animalVideo ? '' : 'sm:col-span-2 sm:text-center'}>
            <p
              className={`mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-gold ${animalVideo ? '' : 'sm:justify-center'}`}
            >
              {t('collection.anymaLabel', anima.name)}
            </p>
            <h2 className="font-display text-2xl uppercase tracking-[0.02em] text-fuchsia sm:text-3xl">
              {pickLocale(anima.storyHeading, code)}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-nero/80 sm:mx-0">
              {pickLocale(anima.story, code)}
            </p>
          </div>
          {animalVideo && (
            <div className="aspect-[4/5] overflow-hidden rounded bg-nero/5">
              <video
                src={animalVideo.src}
                poster={animalVideo.poster}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </section>
      )}

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <PaginatedResourceSection<ProductItemFragment>
          connection={collection.products}
          resourcesClassName="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {({node: product, index}) =>
            isComingSoonProduct(product.tags) ? null : (
              <ProductItem
                key={product.id}
                product={product}
                loading={index < 8 ? 'eager' : undefined}
              />
            )
          }
        </PaginatedResourceSection>
      </div>

      <Analytics.CollectionView
        data={{
          collection: {
            id: collection.id,
            handle: collection.handle,
          },
        }}
      />
    </div>
  );
}

const PRODUCT_ITEM_FRAGMENT = `#graphql
  fragment MoneyProductItem on MoneyV2 {
    amount
    currencyCode
  }
  fragment ProductItem on Product {
    id
    handle
    title
    productType
    tags
    featuredImage {
      id
      altText
      url
      width
      height
    }
    priceRange {
      minVariantPrice {
        ...MoneyProductItem
      }
      maxVariantPrice {
        ...MoneyProductItem
      }
    }
    variants(first: 1) {
      nodes {
        id
        availableForSale
      }
    }
  }
` as const;

// NOTE: https://shopify.dev/docs/api/storefront/2022-04/objects/collection
const COLLECTION_QUERY = `#graphql
  ${PRODUCT_ITEM_FRAGMENT}
  query Collection(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image {
        url
      }
      products(
        first: $first,
        last: $last,
        before: $startCursor,
        after: $endCursor
      ) {
        nodes {
          ...ProductItem
        }
        pageInfo {
          hasPreviousPage
          hasNextPage
          endCursor
          startCursor
        }
      }
    }
  }
` as const;
