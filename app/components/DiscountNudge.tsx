import {useRef, useState} from 'react';
import type {CartLayout} from '~/components/CartMain';
import {DISCOUNT_CODE} from '~/lib/config';
import {useT} from '~/lib/i18n';

type CopyStatus = 'idle' | 'copied' | 'manual';

/**
 * Shows the launch discount code in the cart and copies it on tap, for anyone
 * who arrives without the email link (which already carries the code). Hidden
 * once the code is applied, so it never nags someone who already has it.
 *
 * In the drawer it is one compact row. The tall version cost about 110px of a
 * phone screen, and that space belongs to the products: with the totals, the
 * code fields and the trust lines under it, the items were squeezed out of
 * view and the cart opened showing nothing but offers.
 */
export function DiscountNudge({
  discountCodes,
  layout = 'page',
}: {
  discountCodes?: {code: string; applicable?: boolean}[] | null;
  layout?: CartLayout;
}) {
  const t = useT();
  const [status, setStatus] = useState<CopyStatus>('idle');
  const codeRef = useRef<HTMLSpanElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);

  const alreadyApplied = (discountCodes ?? []).some(
    (d) => d?.code?.toUpperCase() === DISCOUNT_CODE,
  );
  if (alreadyApplied) return null;

  function confirm(next: CopyStatus) {
    setStatus(next);
    window.clearTimeout(resetTimer.current);
    // "Copiato" is transient feedback; the manual hint stays until they leave.
    if (next === 'copied') {
      resetTimer.current = window.setTimeout(() => setStatus('idle'), 2500);
    }
  }

  /**
   * Never claims success it has not seen. The browser can refuse a clipboard
   * write (no permission, document not focused, insecure context), and a
   * button that says "Copiato" without copying is worse than no button: the
   * person pastes nothing and does not know why. So the synchronous attempt
   * is trusted only on a true return, the async one only when its promise
   * resolves, and if neither confirms, the code is selected on screen and the
   * wording switches to press-and-hold, which always works on a phone.
   */
  function copy() {
    let copiedSynchronously = false;

    try {
      const area = document.createElement('textarea');
      area.value = DISCOUNT_CODE;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, DISCOUNT_CODE.length);
      copiedSynchronously = document.execCommand('copy');
      document.body.removeChild(area);
    } catch {
      /* fall through to the async API */
    }

    if (copiedSynchronously) {
      confirm('copied');
      return;
    }

    try {
      const pending = navigator.clipboard?.writeText(DISCOUNT_CODE);
      if (pending) {
        pending
          .then(() => confirm('copied'))
          .catch(() => selectForManualCopy());
        return;
      }
    } catch {
      /* nothing else to try */
    }

    selectForManualCopy();
  }

  function selectForManualCopy() {
    const node = codeRef.current;
    if (node) {
      try {
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      } catch {
        /* selection is a convenience, not a requirement */
      }
    }
    confirm('manual');
  }

  const code =
    status === 'copied' ? (
      t('cart.scontoCopiato')
    ) : (
      <span ref={codeRef}>{DISCOUNT_CODE}</span>
    );

  if (layout === 'aside') {
    return (
      <div className="mt-2 flex items-center justify-between gap-3 border border-dashed border-fuchsia/60 bg-fuchsia/5 px-3 py-2">
        <span
          className="text-[11px] leading-tight text-nero/70"
          aria-live="polite"
        >
          {status === 'manual'
            ? t('cart.scontoManualeBreve')
            : t('cart.scontoTitolo')}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={t('cart.scontoCopiaAria')}
          className="shrink-0 border border-fuchsia bg-fuchsia px-3 py-1.5 font-display text-xs uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-nero"
        >
          {code}
        </button>
      </div>
    );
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
        {code}
      </button>
      <p
        className="mt-2 text-[11px] leading-relaxed text-nero/60"
        aria-live="polite"
      >
        {status === 'manual'
          ? t('cart.scontoManuale')
          : t('cart.scontoIstruzione')}
      </p>
    </div>
  );
}
