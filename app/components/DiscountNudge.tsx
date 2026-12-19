import {useState} from 'react';
import {DISCOUNT_CODE} from '~/lib/config';
import {useT} from '~/lib/i18n';

/**
 * Shows the launch discount code in the cart and copies it on tap, for anyone
 * who arrives without the email link (which already carries the code). Hidden
 * once the code is applied, so it never nags someone who already has it.
 */
export function DiscountNudge({
  discountCodes,
}: {
  discountCodes?: {code: string; applicable?: boolean}[] | null;
}) {
  const t = useT();
  const [copied, setCopied] = useState(false);

  const alreadyApplied = (discountCodes ?? []).some(
    (d) => d?.code?.toUpperCase() === DISCOUNT_CODE,
  );
  if (alreadyApplied) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(DISCOUNT_CODE);
    } catch {
      // Safari in a non-secure context, or permission denied: select it so
      // the person can copy by hand rather than being left with nothing.
      const area = document.createElement('textarea');
      area.value = DISCOUNT_CODE;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } catch {
        /* nothing else to try */
      }
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="mt-3 border border-dashed border-fuchsia/60 bg-fuchsia/5 px-3 py-3 text-center">
      <p className="font-display text-[11px] uppercase tracking-[0.18em] text-nero">
        {t('cart.scontoTitolo')}
      </p>
      <button
        type="button"
        onClick={copy}
        aria-label={t('cart.scontoCopiaAria')}
        className="mt-2 w-full border border-fuchsia bg-fuchsia px-3 py-2 font-display text-sm uppercase tracking-[0.22em] text-white transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-nero"
      >
        {copied ? t('cart.scontoCopiato') : DISCOUNT_CODE}
      </button>
      <p className="mt-2 text-[11px] leading-relaxed text-nero/60">
        {t('cart.scontoIstruzione')}
      </p>
    </div>
  );
}
