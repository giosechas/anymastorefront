import * as React from 'react';
import {Pagination} from '@shopify/hydrogen';
import {useT} from '~/lib/i18n';

/** Matches the site's secondary buttons: outlined nero, fuchsia on hover. */
const PAGINATION_LINK_CLASS =
  'mx-auto mt-10 flex h-11 w-full max-w-[260px] items-center justify-center gap-2 border border-nero bg-transparent text-[11px] uppercase tracking-[0.18em] text-nero transition-colors duration-200 hover:border-fuchsia hover:bg-fuchsia hover:text-white';

/**
 * <PaginatedResourceSection> encapsulates the previous and next pagination behaviors throughout your application.
 */
export function PaginatedResourceSection<NodesType>({
  connection,
  children,
  ariaLabel,
  resourcesClassName,
}: {
  connection: React.ComponentProps<typeof Pagination<NodesType>>['connection'];
  children: React.FunctionComponent<{node: NodesType; index: number}>;
  ariaLabel?: string;
  resourcesClassName?: string;
}) {
  const t = useT();

  return (
    <Pagination connection={connection}>
      {({nodes, isLoading, PreviousLink, NextLink}) => {
        const resourcesMarkup = nodes.map((node, index) =>
          children({node, index}),
        );

        return (
          <div>
            <PreviousLink className={PAGINATION_LINK_CLASS}>
              {isLoading ? (
                t('collection.caricamento')
              ) : (
                <>
                  <span aria-hidden="true">↑</span>
                  {t('collection.caricaPrecedenti')}
                </>
              )}
            </PreviousLink>
            {resourcesClassName ? (
              <div
                aria-label={ariaLabel}
                className={resourcesClassName}
                role={ariaLabel ? 'region' : undefined}
              >
                {resourcesMarkup}
              </div>
            ) : (
              resourcesMarkup
            )}
            <NextLink className={PAGINATION_LINK_CLASS}>
              {isLoading ? (
                t('collection.caricamento')
              ) : (
                <>
                  {t('collection.caricaAltri')}
                  <span aria-hidden="true">↓</span>
                </>
              )}
            </NextLink>
          </div>
        );
      }}
    </Pagination>
  );
}
