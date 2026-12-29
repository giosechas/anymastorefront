/**
 * Creator testimonials: where a submission from /racconta goes.
 *
 * Today it goes to Klaviyo as a "Testimonial Submitted" event. The site
 * itself reads published testimonials from the Shopify metaobject
 * "testimonianza" (see getTestimonials), which someone fills in by hand from
 * these events. Writing that metaobject straight from here needs an Admin
 * API token with write_metaobjects, which the store does not have yet; when
 * it does, only this file changes.
 *
 * Server-side only: called from the api.testimonianza action.
 */

import type {Storefront} from '@shopify/hydrogen';

export interface TestimonialSubmission {
  name: string;
  handle: string;
  email: string;
  product: string;
  /** How she got it, as she stated it. The published label is set by the
   * team in Shopify after checking, not taken from here. */
  relation: string;
  text: string;
  /** The exact wording she agreed to, kept as the record of consent. */
  consentText: string;
  consentAt: string;
}

export async function sendTestimonial(
  apiKey: string,
  submission: TestimonialSubmission,
): Promise<void> {
  const res = await fetch('https://a.klaviyo.com/api/events/', {
    method: 'POST',
    headers: {
      Authorization: `Klaviyo-API-Key ${apiKey}`,
      'Content-Type': 'application/vnd.api+json',
      accept: 'application/vnd.api+json',
      revision: '2024-10-15',
    },
    body: JSON.stringify({
      data: {
        type: 'event',
        attributes: {
          metric: {
            data: {
              type: 'metric',
              attributes: {name: 'Testimonial Submitted'},
            },
          },
          profile: {
            data: {
              type: 'profile',
              attributes: {
                email: submission.email,
                first_name: submission.name,
              },
            },
          },
          properties: {
            nome: submission.name,
            handle_social: submission.handle,
            prodotto: submission.product,
            relazione_dichiarata: submission.relation,
            testo: submission.text,
            consenso_testo: submission.consentText,
            consenso_data: submission.consentAt,
            source: 'racconta_form',
          },
        },
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Klaviyo sendTestimonial failed: ${res.status}`);
  }
}

export interface Testimonial {
  id: string;
  nome: string;
  handle: string;
  testo: string;
  /** The disclosure label. A testimonial without one is never shown. */
  relazione: string;
  imageUrl: string;
  productHandle: string;
  productTitle: string;
}

/**
 * Published testimonials, from the Shopify metaobject.
 *
 * Only entries with a disclosure label come back: showing a gifted
 * testimonial without saying so is a misleading practice under the Omnibus
 * rules, so the label is what makes an entry publishable, not a decoration.
 */
export async function getTestimonials(
  storefront: Storefront,
  productHandle?: string,
): Promise<Testimonial[]> {
  try {
    const {metaobjects} = await storefront.query(TESTIMONIALS_QUERY);
    if (!metaobjects?.nodes?.length) return [];

    const all: Testimonial[] = [];

    for (const node of metaobjects.nodes) {
      const fields = node.fields as Array<{
        key: string;
        value: string | null;
        reference?: {
          image?: {url?: string | null} | null;
          handle?: string | null;
          title?: string | null;
        } | null;
      }>;

      const get = (key: string) => fields.find((f) => f.key === key);
      const nome = get('nome')?.value ?? '';
      const testo = get('testo')?.value ?? '';
      const relazione = get('relazione')?.value ?? '';
      const product = get('prodotto')?.reference;

      if (!nome || !testo || !relazione) continue;

      all.push({
        id: node.id,
        nome,
        handle: get('handle_social')?.value ?? '',
        testo,
        relazione,
        imageUrl: get('foto')?.reference?.image?.url ?? '',
        productHandle: product?.handle ?? '',
        productTitle: product?.title ?? '',
      });
    }

    if (productHandle) {
      return all.filter((t) => t.productHandle === productHandle);
    }
    return all;
  } catch (err) {
    console.error('[testimonials] metaobject query failed', err);
    return [];
  }
}

const TESTIMONIALS_QUERY = `#graphql
  query Testimonials($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    metaobjects(type: "testimonianza", first: 30) {
      nodes {
        id
        fields {
          key
          value
          reference {
            ... on MediaImage {
              image {
                url
              }
            }
            ... on Product {
              handle
              title
            }
          }
        }
      }
    }
  }
` as const;
