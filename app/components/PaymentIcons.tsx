import {PAYPAL_MARK_URL, PAYMENT_METHODS} from '~/lib/config';
import {useT} from '~/lib/i18n';

/**
 * Shows the active payment methods, driven entirely by the
 * PAYMENT_METHODS constant in config.ts so every surface stays in sync.
 */
export function PaymentIcons({className = ''}: {className?: string}) {
  const t = useT();

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[11px] tracking-[0.08em] text-paper/50 ${className}`}
    >
      <span className="uppercase tracking-[0.18em] text-paper/40">
        {t('payments.etichetta')}
      </span>

      {PAYMENT_METHODS.map((key, i) => {
        const label = t(`payments.${key}`);
        const showPaypalMark = key === 'paypal' && PAYPAL_MARK_URL;

        return (
          <span key={key} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true">·</span>}
            {showPaypalMark ? (
              <img
                src={PAYPAL_MARK_URL}
                alt={label}
                loading="lazy"
                className="h-5 w-auto opacity-80"
              />
            ) : (
              label
            )}
          </span>
        );
      })}
    </div>
  );
}
