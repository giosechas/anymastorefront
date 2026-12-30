import {useState} from 'react';
import {useLoaderData} from 'react-router';
import type {Route} from './+types/($locale).racconta';
import {getLocaleFromParam} from '~/lib/locale';
import {useT} from '~/lib/i18n';
import {TRANSLATIONS} from '~/lib/translations';

export const meta: Route.MetaFunction = ({params}) => {
  const code = getLocaleFromParam(params.locale);
  return [
    {title: TRANSLATIONS[code].racconta.metaTitle},
    // The page is for creators we write to directly, not for search.
    {name: 'robots', content: 'noindex'},
  ];
};

export async function loader({context}: Route.LoaderArgs) {
  const {products} = await context.storefront.query(RACCONTA_PRODUCTS_QUERY);
  return {
    products: (products?.nodes ?? []).map((p) => ({
      handle: p.handle,
      title: p.title,
    })),
  };
}

export default function Racconta() {
  const t = useT();
  const {products} = useLoaderData<typeof loader>();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    setError(null);
    setSending(true);

    try {
      const res = await fetch('/api/testimonianza', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: String(fd.get('name') ?? ''),
          handle: String(fd.get('handle') ?? ''),
          email: String(fd.get('email') ?? ''),
          product: String(fd.get('product') ?? ''),
          relation: String(fd.get('relation') ?? ''),
          text: String(fd.get('text') ?? ''),
          consent: fd.get('consent') === 'on',
          // Stored with the submission, so the record says what she agreed to.
          consentText: t('racconta.consenso'),
          honeypot: String(fd.get('website') ?? ''),
        }),
      });
      const json = (await res.json()) as {success?: boolean; error?: string};
      if (json.success) {
        setSent(true);
      } else {
        setError(
          json.error === 'consent_required'
            ? t('racconta.erroreConsenso')
            : t('racconta.errore'),
        );
      }
    } catch {
      setError(t('racconta.errore'));
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold">
          {t('racconta.eyebrow')}
        </p>
        <h1 className="font-display text-3xl uppercase tracking-[0.03em] text-nero">
          {t('racconta.grazieTitolo')}
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-nero/70">
          {t('racconta.grazieBody')}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-14 sm:py-20">
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold">
        {t('racconta.eyebrow')}
      </p>
      <h1 className="font-display text-3xl uppercase tracking-[0.03em] text-nero sm:text-4xl">
        {t('racconta.titolo')}
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-nero/70">
        {t('racconta.intro')}
      </p>

      <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label={t('racconta.nome')} htmlFor="name">
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={80}
              placeholder={t('racconta.nomePlaceholder')}
              className={INPUT}
            />
          </Field>
          <Field label={t('racconta.profilo')} htmlFor="handle">
            <input
              id="handle"
              name="handle"
              type="text"
              maxLength={80}
              placeholder="@iltuoprofilo"
              className={INPUT}
            />
          </Field>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label={t('racconta.email')} htmlFor="email">
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder={t('racconta.emailPlaceholder')}
              className={INPUT}
            />
          </Field>
          <Field label={t('racconta.prodotto')} htmlFor="product">
            <select id="product" name="product" required className={INPUT}>
              <option value="">{t('racconta.prodottoPlaceholder')}</option>
              {products.map((p) => (
                <option key={p.handle} value={p.title}>
                  {p.title}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label={t('racconta.relazione')} htmlFor="relation">
          <select id="relation" name="relation" required className={INPUT}>
            <option value="">{t('racconta.relazionePlaceholder')}</option>
            <option value="comprato">{t('racconta.relazioneComprato')}</option>
            <option value="collaborazione">
              {t('racconta.relazioneCollab')}
            </option>
          </select>
        </Field>

        <Field label={t('racconta.parole')} htmlFor="text">
          <textarea
            id="text"
            name="text"
            required
            rows={6}
            minLength={20}
            maxLength={1200}
            placeholder={t('racconta.parolePlaceholder')}
            className={`${INPUT} resize-y`}
          />
        </Field>

        {/* Bots fill every field they find; people never see this one. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="flex items-start gap-3 border-l-2 border-gold bg-white px-4 py-4">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 flex-shrink-0 accent-nero"
          />
          <label
            htmlFor="consent"
            className="text-xs leading-relaxed text-nero/80"
          >
            {t('racconta.consenso')}
          </label>
        </div>

        {error && (
          <p role="alert" className="text-xs leading-relaxed text-nero">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="self-start border border-nero px-8 py-3 text-xs uppercase tracking-[0.2em] text-nero transition-colors hover:bg-nero hover:text-paper disabled:opacity-50"
        >
          {sending ? t('racconta.invio') : t('racconta.invia')}
        </button>

        <p className="text-xs leading-relaxed text-nero/55">
          {t('racconta.nota')}
        </p>
      </form>
    </div>
  );
}

const INPUT =
  'w-full border border-nero/25 bg-white px-3 py-3 text-sm text-nero placeholder:text-nero/40 focus:border-nero focus:outline-none';

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-[11px] uppercase tracking-[0.16em] text-nero/60"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

const RACCONTA_PRODUCTS_QUERY = `#graphql
  query RaccontaProducts($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 60, sortKey: TITLE) {
      nodes {
        handle
        title
      }
    }
  }
` as const;
