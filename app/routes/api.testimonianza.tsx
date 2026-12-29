import {data} from 'react-router';
import {checkRateLimit} from '~/lib/rateLimit';
import {sendTestimonial} from '~/lib/testimonials';

/**
 * Receives a creator's testimonial from /racconta.
 *
 * It lands in Klaviyo as a "Testimonial Submitted" event, not in Shopify:
 * writing a metaobject needs an Admin API token the store does not have yet.
 * The team reads the event and copies the text into a Testimonianza entry,
 * which is where the site reads from. When the token exists, only
 * sendTestimonial changes — the form and this route stay as they are.
 *
 * Nothing reaches the site automatically either way: every entry is created
 * as a draft and someone has to approve it.
 */
export async function action({
  request,
  context,
}: {
  request: Request;
  context: {env: Env};
}) {
  if (request.method !== 'POST') {
    return data({success: false, error: 'method'}, {status: 405});
  }

  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';

  const {allowed, retryAfter} = checkRateLimit(ip);
  if (!allowed) {
    return data(
      {success: false, error: 'rate_limit'},
      {status: 429, headers: {'Retry-After': String(retryAfter)}},
    );
  }

  let body: {
    name?: string;
    handle?: string;
    email?: string;
    product?: string;
    relation?: string;
    text?: string;
    consent?: boolean;
    consentText?: string;
    honeypot?: string;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return data({success: false, error: 'bad_request'}, {status: 400});
  }

  // Silent success: a bot filled the hidden field, so nothing is stored.
  if (body.honeypot) {
    return data({success: true});
  }

  // The consent is the written permission to publish her name, photo and
  // words, so there is nothing publishable without it.
  if (!body.consent) {
    return data({success: false, error: 'consent_required'}, {status: 400});
  }

  const name = body.name?.trim();
  const text = body.text?.trim();
  const email = body.email?.trim();

  if (!name || !text || text.length < 20) {
    return data({success: false, error: 'bad_request'}, {status: 400});
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return data({success: false, error: 'bad_request'}, {status: 400});
  }

  const apiKey = context.env.KLAVIYO_PRIVATE_API_KEY;
  if (!apiKey) {
    console.error('[testimonianza] KLAVIYO_PRIVATE_API_KEY not configured');
    return data({success: false, error: 'retry'}, {status: 500});
  }

  try {
    await sendTestimonial(apiKey, {
      name,
      handle: body.handle?.trim() ?? '',
      email,
      product: body.product?.trim() ?? '',
      relation: body.relation?.trim() ?? '',
      text,
      consentText: body.consentText?.trim() ?? '',
      consentAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[testimonianza] Klaviyo send failed', {
      error: err instanceof Error ? err.message : err,
    });
    return data({success: false, error: 'retry'}, {status: 500});
  }

  return data({success: true});
}
