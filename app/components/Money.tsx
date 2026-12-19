import {useLocale} from '~/lib/i18n';

/**
 * Drop-in replacement for Hydrogen's <Money>. Hydrogen's version reads the
 * locale from a Shopify context this storefront doesn't provide, so it fell
 * back to en-US and printed "€24.90". This formats with the locale the site
 * is actually on, so Italian gets "24,90 €".
 */
const INTL_LOCALE: Record<string, string> = {
  IT: 'it-IT',
  EN: 'en-GB',
  ES: 'es-ES',
};

type MoneyData = {
  amount?: string | null;
  currencyCode?: string | null;
};

export function Money({
  data,
  className,
  as: Tag = 'span',
}: {
  data: MoneyData;
  className?: string;
  as?: 'span' | 'div' | 'p';
}) {
  const {code} = useLocale();
  const amount = Number.parseFloat(data?.amount ?? '0');
  const currency = data?.currencyCode || 'EUR';

  if (Number.isNaN(amount)) return null;

  const formatted = new Intl.NumberFormat(INTL_LOCALE[code] ?? 'it-IT', {
    style: 'currency',
    currency,
  }).format(amount);

  return <Tag className={className}>{formatted}</Tag>;
}
