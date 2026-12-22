/**
 * Prices are public from 14/12/2026 (listino lancio). This flag only controls
 * whether amounts are shown — it does NOT open the cart.
 */
export const HIDE_PRICES = false;

/**
 * Pre-launch presentation: every CTA keeps the "Voglio essere la prima"
 * wording and opens the sign-up panel, and the pack has no checkout link,
 * even though prices are now visible. Keep this true until sales open.
 *
 * The hard lock is server-side in isPrelaunchMode(): /checkout and
 * /cart/:lines are blocked there regardless of this constant.
 */
export const PRELAUNCH_CTA = true;

/**
 * Discount code shown in the cart and carried in the reservation email link.
 *
 * Renamed from PRENOTA15 to NATALE15 on 22/12/2026. Three places have to
 * agree or the code silently fails at checkout: this constant, the Shopify
 * discount, and the link in the Klaviyo email. Change them in that order —
 * deploy first, delete the old Shopify code last — otherwise the cart shows
 * a code the checkout rejects.
 *
 * Emails already in people's inboxes keep the old code in their link, so the
 * old Shopify discount is worth leaving alive until those stop being opened.
 */
export const DISCOUNT_CODE = 'NATALE15';

/**
 * Composable trio pack: one fixed price, whatever three products are picked.
 * Below the sum of the three (24,90 + 27,90 + 29,90 = 82,70), so the pack
 * page shows the saving. The matching discount must exist in Shopify before
 * the cart opens, or the checkout would charge the full sum.
 */
export const PACK_TRIO_PRICE = 69.9;

/**
 * Shopify discount that makes the pack cost PACK_TRIO_PRICE at checkout.
 *
 * The pack takes one product from each of the three categories, and every
 * product in a category shares one price (gloss 24,90 · rossetto 29,90 ·
 * mascara 27,90), so the trio always sums to 82,70 and the gap to 69,90 is
 * always 12,80. The Shopify code is therefore a fixed 12,80 off the order,
 * with a minimum purchase of 82,70 so it cannot be used on a smaller cart.
 *
 * The pack link must carry it: without the code the checkout charges the
 * full 82,70 and the customer pays 12,80 more than the page promised.
 *
 * If any price changes, the 12,80 in Shopify has to change with it.
 */
export const PACK_DISCOUNT_CODE = 'PACKTRIO';

/**
 * Active payment methods, in display order.
 *
 * Every surface that lists payment methods (footer, cart, PDP, contatti)
 * reads from this array so they can never go out of sync.  Each key maps
 * to a translated label in translations.ts → payments.<key>.
 */
export const PAYMENT_METHODS = [
  'carta',
  'paypal',
  'applePay',
  'klarna',
] as const;

export type PaymentMethodKey = (typeof PAYMENT_METHODS)[number];

/**
 * PayPal's official mark, as uploaded to Shopify Files (Contenuto > File).
 *
 * It must be PayPal's own asset from their logo centre, never a redrawn one:
 * the footer's old hand-built SVG card logos are exactly what rendered as
 * unreadable grey blobs. Leave this empty and the footer names the payment
 * methods in words instead, which is correct but plainer.
 *
 * Any Shopify Files URL works without a CSP change — cdn.shopify.com is
 * already allowed in entry.server.tsx.
 */
export const PAYPAL_MARK_URL = '';

/**
 * Read from env var PRELAUNCH_MODE ("true"/"false").
 * Defaults to TRUE when unset so pre-launch is the safe default.
 */
export function isPrelaunchMode(env: Env): boolean {
  return (env.PRELAUNCH_MODE ?? 'true') !== 'false';
}
