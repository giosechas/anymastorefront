import {Link, redirect} from 'react-router';
import type {Route} from './+types/($locale).legale.$slug';
import {
  getLegalPolicy,
  LEGAL_POLICIES,
  LEGAL_REDIRECTS,
} from '~/lib/legalContent';
import {getLocaleFromParam} from '~/lib/locale';
import {useLocale} from '~/lib/i18n';

const REDIRECTS: Record<string, string> = {
  privacy: 'privacy-policy',
  ...LEGAL_REDIRECTS,
};

const LOCALE_NOTICE: Record<string, string> = {
  EN: 'This document is available in Italian only, as required by Italian law. The Italian version is the only legally binding text.',
  ES: 'Este documento está disponible solo en italiano, como exige la ley italiana. La versión en italiano es el único texto jurídicamente vinculante.',
};

export const meta: Route.MetaFunction = ({data}) => {
  return [{title: `Anyma Beauty | ${data?.policy.title ?? 'Area Legale'}`}];
};

export async function loader({params}: Route.LoaderArgs) {
  const slug = params.slug ?? '';
  const locale = getLocaleFromParam(params.locale);
  const prefix = locale !== 'IT' ? `/${params.locale}` : '';
  if (REDIRECTS[slug]) {
    throw redirect(`${prefix}/legale/${REDIRECTS[slug]}`, 301);
  }
  const policy = getLegalPolicy(slug);
  if (!policy) {
    throw new Response('Documento non trovato', {status: 404});
  }
  return {policy};
}

export default function LegalPolicyPage({loaderData}: Route.ComponentProps) {
  const {policy} = loaderData;
  const {code, href} = useLocale();
  const notice = LOCALE_NOTICE[code];

  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      {notice && (
        <p className="mb-6 rounded border border-gold/30 bg-gold/5 px-4 py-3 text-sm leading-relaxed text-nero/70">
          {notice}
        </p>
      )}
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold">
        Area Legale
      </p>
      <h1 className="font-display text-3xl uppercase tracking-[0.03em] text-nero sm:text-4xl">
        {policy.title}
      </h1>
      <p className="mt-3 text-xs text-nero/50">
        Ultimo aggiornamento: {policy.lastUpdated}
      </p>

      <div className="mt-10 space-y-8">
        {policy.sections.map((section) => (
          <div key={section.heading}>
            <h2 className="font-display text-base uppercase tracking-[0.05em] text-nero">
              {section.heading}
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-nero/80">
              {section.body}
            </p>
            {section.tables?.map((table) => (
              <div
                key={table.caption ?? table.headers.join('|')}
                className="mt-5 overflow-x-auto"
              >
                {table.caption ? (
                  <p className="mb-2 text-xs uppercase tracking-[0.15em] text-nero/50">
                    {table.caption}
                  </p>
                ) : null}
                <table className="w-full border-collapse text-left text-xs leading-relaxed text-nero/80">
                  <thead>
                    <tr>
                      {table.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="border border-nero/20 px-2 py-1.5 font-display text-[11px] uppercase tracking-[0.08em] text-nero"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row.join('|')}>
                        {row.map((cell, index) => (
                          <td
                            key={`${row[0]}-${index}`}
                            className="border border-nero/20 px-2 py-1.5 align-top"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-nero/10 pt-8">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-nero/50">
          Altri documenti
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {LEGAL_POLICIES.filter((p) => p.slug !== policy.slug).map((p) => (
            <li key={p.slug}>
              <Link
                to={href(`/legale/${p.slug}`)}
                className="text-nero/70 underline underline-offset-2 hover:text-gold"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
