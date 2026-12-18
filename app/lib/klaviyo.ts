function headers(apiKey: string) {
  return {
    Authorization: `Klaviyo-API-Key ${apiKey}`,
    'Content-Type': 'application/vnd.api+json',
    revision: '2024-10-15',
  };
}

async function upsertProfile(
  apiKey: string,
  email: string,
  name?: string,
): Promise<string> {
  const res = await fetch('https://a.klaviyo.com/api/profiles/', {
    method: 'POST',
    headers: headers(apiKey),
    body: JSON.stringify({
      data: {
        type: 'profile',
        attributes: {
          email,
          ...(name ? {first_name: name} : {}),
          properties: {
            preorder_source: 'website',
            preorder_date: new Date().toISOString(),
          },
        },
      },
    }),
  });

  if (res.status === 409) {
    const error = (await res.json()) as {
      errors?: Array<{meta?: {duplicate_profile_id?: string}}>;
    };
    const existingId = error.errors?.[0]?.meta?.duplicate_profile_id;
    if (existingId) return existingId;
    throw new Error('Klaviyo 409 without duplicate profile ID');
  }

  if (!res.ok) {
    throw new Error(`Klaviyo upsertProfile failed: ${res.status}`);
  }

  const data = (await res.json()) as {data: {id: string}};
  return data.data.id;
}

async function subscribeToList(
  apiKey: string,
  listId: string,
  email: string,
): Promise<void> {
  const res = await fetch(
    'https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/',
    {
      method: 'POST',
      headers: headers(apiKey),
      body: JSON.stringify({
        data: {
          type: 'profile-subscription-bulk-create-job',
          attributes: {
            custom_source: 'website_prelaunch',
            profiles: {
              data: [
                {
                  type: 'profile',
                  attributes: {
                    email,
                    subscriptions: {
                      email: {
                        marketing: {
                          consent: 'SUBSCRIBED',
                        },
                      },
                    },
                  },
                },
              ],
            },
          },
          relationships: {
            list: {
              data: {type: 'list', id: listId},
            },
          },
        },
      }),
    },
  );
  if (!res.ok) {
    throw new Error(`Klaviyo subscribeToList failed: ${res.status}`);
  }
}

export interface CartItem {
  /** Numeric Shopify variant id, for the /cart/<id>:<qty> permalink. */
  variantId: string;
  title: string;
  variantTitle: string;
  quantity: number;
  productHandle: string;
  color?: string;
  anima?: string;
  image: string;
  url: string;
}

/**
 * Shopify cart permalink. In pre-launch /cart/<id>:<qty> rebuilds her cart and
 * shows it; once PRELAUNCH_MODE is off the same link goes straight to payment,
 * so one link works before and after sales open. Append ?discount=CODE to carry
 * a code.
 */
export function buildCartPermalink(origin: string, items: CartItem[]): string {
  const lines = items
    .filter((i) => i.variantId)
    .map((i) => `${i.variantId}:${Math.max(1, i.quantity)}`)
    .join(',');
  return lines ? `${origin}/cart/${lines}` : `${origin}/cart`;
}

async function createPreorderEvent(
  apiKey: string,
  email: string,
  items: CartItem[],
  cartUrl: string,
): Promise<void> {
  const res = await fetch('https://a.klaviyo.com/api/events/', {
    method: 'POST',
    headers: headers(apiKey),
    body: JSON.stringify({
      data: {
        type: 'event',
        attributes: {
          metric: {
            data: {
              type: 'metric',
              attributes: {name: 'Pre-order Requested'},
            },
          },
          profile: {
            data: {
              type: 'profile',
              attributes: {email},
            },
          },
          properties: {
            items: items.map((i) => ({
              variant_id: i.variantId,
              title: i.title,
              variant: i.variantTitle,
              quantity: i.quantity,
              handle: i.productHandle,
              color: i.color,
              anima: i.anima,
              image: i.image,
              url: i.url,
            })),
            item_count: items.reduce((sum, i) => sum + i.quantity, 0),
            cart_url: cartUrl,
            source: 'prelaunch_website',
          },
        },
      },
    }),
  });
  if (!res.ok) {
    throw new Error(`Klaviyo createPreorderEvent failed: ${res.status}`);
  }
}

export async function processPreorder(
  apiKey: string,
  listId: string,
  email: string,
  name: string | undefined,
  marketingConsent: boolean,
  items: CartItem[],
  origin: string,
): Promise<void> {
  await upsertProfile(apiKey, email, name);

  if (marketingConsent) {
    await subscribeToList(apiKey, listId, email);
  }

  await createPreorderEvent(
    apiKey,
    email,
    items,
    buildCartPermalink(origin, items),
  );
}
