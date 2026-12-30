import {Link} from 'react-router';
import type {Testimonial} from '~/lib/testimonials';
import {useLocale, useT} from '~/lib/i18n';

/**
 * Creator and customer testimonials.
 *
 * Deliberately not a review block: no stars, no average, and nothing in the
 * page's structured data. The people writing here mostly received the
 * product rather than buying it, so an aggregate rating would read as a
 * customer score and would be misleading — and it would feed star ratings
 * into search results on the back of gifted opinions.
 *
 * Every card carries how the writer got the product. That label is what
 * makes a testimonial publishable at all under the Omnibus rules, so a
 * testimonial without one never reaches this component (getTestimonials
 * drops it).
 *
 * `variant="product"` is for a product page, where a button back to the
 * product the reader is already on would be noise.
 */
export function TestimonialsSection({
  testimonials,
  variant = 'home',
}: {
  testimonials: Testimonial[];
  variant?: 'home' | 'product';
}) {
  const t = useT();
  const {href} = useLocale();

  if (!testimonials.length) return null;

  const onProductPage = variant === 'product';

  return (
    <section className="border-t border-nero/10 px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold">
          {t('testimonianze.eyebrow')}
        </p>
        <h2 className="font-display text-2xl uppercase tracking-[0.03em] text-nero sm:text-4xl">
          {onProductPage
            ? t('testimonianze.titoloProdotto')
            : t('testimonianze.titolo')}
        </h2>
        {!onProductPage && (
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-nero/70">
            {t('testimonianze.intro')}
          </p>
        )}

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col border border-nero/10 bg-white"
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.nome}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              )}
              <div className="flex flex-grow flex-col gap-4 p-6">
                <span className="self-start bg-nero/10 px-2 py-1 text-[9.5px] uppercase tracking-[0.14em] text-nero">
                  {item.relazione}
                </span>
                <p className="flex-grow font-display text-lg leading-relaxed text-nero">
                  «{item.testo}»
                </p>
                <div className="flex flex-col gap-1 border-t border-nero/10 pt-4">
                  <span className="text-[13px] font-medium text-nero">
                    {item.nome}
                  </span>
                  {item.handle && (
                    <span className="text-xs text-nero/55">{item.handle}</span>
                  )}
                </div>
                {!onProductPage && item.productHandle && (
                  <Link
                    to={href(`/products/${item.productHandle}`)}
                    prefetch="intent"
                    className="flex items-center justify-between gap-3 border border-nero px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-nero transition-colors hover:bg-nero hover:text-paper"
                  >
                    {t('testimonianze.acquista', item.productTitle)}
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-nero/55">
          {t('testimonianze.nota')}
        </p>
      </div>
    </section>
  );
}
