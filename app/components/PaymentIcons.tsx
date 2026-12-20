import {PAYPAL_MARK_URL} from '~/lib/config';
import {useT} from '~/lib/i18n';

/**
 * The payment methods the checkout can actually take.
 *
 * This used to be a row of hand-drawn card logos (Visa, Mastercard, Amex,
 * Apple Pay, Google Pay). They rendered as unreadable grey blobs, but the
 * real problem was that they promised five methods the checkout refuses:
 * someone who trusts the row and reaches checkout finds nothing to pay with.
 *
 * PayPal's mark is shown when PAYPAL_MARK_URL points at the official asset
 * uploaded to Shopify Files; the other two methods are named in words, since
 * a bank transfer and collection in store have no logo. Add card marks back —
 * using each network's official asset, never a redrawn path — once Shopify
 * Payments is approved.
 */
export function PaymentIcons({className = ''}: {className?: string}) {
  const t = useT();
  const words = [t('payments.bonifico'), t('payments.ritiro')];

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] tracking-[0.08em] text-paper/50 ${className}`}
    >
      <span className="uppercase tracking-[0.18em] text-paper/40">
        {t('payments.etichetta')}
      </span>

      {PAYPAL_MARK_URL ? (
        <img
          src={PAYPAL_MARK_URL}
          alt={t('payments.paypal')}
          loading="lazy"
          className="h-5 w-auto opacity-80"
        />
      ) : (
        <span>{t('payments.paypal')}</span>
      )}

      {words.map((word) => (
        <span key={word} className="flex items-center gap-3">
          <span aria-hidden="true">·</span>
          {word}
        </span>
      ))}
    </div>
  );
}
