import {Suspense, useState} from 'react';
import {Await, Link, NavLink} from 'react-router';
import type {FooterQuery, HeaderQuery} from 'storefrontapi.generated';
import wordmarkBlack from '~/assets/anyma-logo-wordmark.png';
import {LEGAL_POLICIES, SELLER_LINE} from '~/lib/legalContent';
import {openCookiePreferences} from '~/components/CookieBanner';
import {useLocale, useT} from '~/lib/i18n';
import {
  TrackOrderMenuItem,
  ReturnOrderMenuItem,
} from '~/components/FooterSupportPopovers';
import {PaymentIcons} from './PaymentIcons';

const SOCIAL_LINKS = [
  {name: 'Instagram', url: 'https://www.instagram.com/anyma_beauty/'},
  {name: 'TikTok', url: 'https://www.tiktok.com/@anyma.beauty'},
  {name: 'YouTube', url: 'https://www.youtube.com/@anymabeauty'},
  {name: 'Facebook', url: 'https://www.facebook.com/share/1Cg45D3Q3J/?mibextid=wwXIfr'},
];

interface FooterProps {
  footer: Promise<FooterQuery | null>;
  header: HeaderQuery;
  publicStoreDomain: string;
}

export function Footer({
  footer: footerPromise,
  header,
  publicStoreDomain,
}: FooterProps) {
  const {href} = useLocale();
  const t = useT();
  return (
    <Suspense>
      <Await resolve={footerPromise}>
        {(footer) => (
          <footer className="footer">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 bg-paper px-6 py-8 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                <Link
                  to={href('/about')}
                  className="text-xs uppercase tracking-[0.15em] text-nero/60 transition-colors hover:text-nero"
                >
                  {t('footer.laNostraStoria')}
                </Link>
                <FooterDot />
                <Link
                  to="/legale/privacy-policy"
                  className="text-xs uppercase tracking-[0.15em] text-nero/60 transition-colors hover:text-nero"
                >
                  {t('footer.privacyPolicy')}
                </Link>
                <FooterDot />
                <Link
                  to="/legale/contatti"
                  className="text-xs uppercase tracking-[0.15em] text-nero/60 transition-colors hover:text-nero"
                >
                  {t('footer.contatti')}
                </Link>
                <FooterDot />
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="text-xs uppercase tracking-[0.15em] text-nero/60 transition-colors hover:text-nero"
                >
                  {t('footer.preferenzeCookie')}
                </button>
                {footer?.menu && header.shop.primaryDomain?.url && (
                  <>
                    <FooterDot />
                    <FooterMenu
                      menu={footer.menu}
                      primaryDomainUrl={header.shop.primaryDomain.url}
                      publicStoreDomain={publicStoreDomain}
                    />
                  </>
                )}
              </div>
              <PaymentIcons className="justify-center" />
            </div>

            {/* Bottom bar — wordmark + year, socials, legal dropdown. */}
            <div className="border-t border-paper/10 bg-nero">
              <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row">
                <div className="flex items-center gap-2">
                  <img
                    src={wordmarkBlack}
                    alt="Anyma Beauty"
                    className="h-4 w-auto opacity-70 invert"
                  />
                  <span className="text-[10px] text-paper/40">
                    {new Date().getFullYear()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="text-fuchsia transition-colors hover:text-fuchsia/70"
                    >
                      <SocialIcon name={social.name} />
                    </a>
                  ))}
                </div>
                <LegalMenu />
              </div>
              {/* Art. 2250 c.c. — company data visible on every page. */}
              <div className="mx-auto max-w-6xl px-6 pb-4">
                <p className="text-center text-[10px] leading-relaxed text-paper/40 sm:text-left">
                  {SELLER_LINE}
                </p>
              </div>
            </div>
          </footer>
        )}
      </Await>
    </Suspense>
  );
}

function SocialIcon({name}: {name: string}) {
  const size = 16;
  switch (name) {
    case 'Instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.5 3c.4 2 1.8 3.6 4 4v3c-1.5 0-2.9-.4-4-1.2v6.4a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3.1a2.6 2.6 0 1 0 1.8 2.5V3h3z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="2.5" y="5.5" width="19" height="13" rx="3" />
          <path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M13.8 21.5V13h2.2l.4-2.6h-2.6V8.7c0-.8.3-1.3 1.4-1.3h1.3V5.1c-.6-.1-1.4-.2-2.2-.2-2.4 0-3.7 1.4-3.7 3.9v1.6H8.5V13h2.1v8.4" />
        </svg>
      );
    default:
      return null;
  }
}

function FooterMenu({
  menu,
  primaryDomainUrl,
  publicStoreDomain,
}: {
  menu: FooterQuery['menu'];
  primaryDomainUrl: FooterProps['header']['shop']['primaryDomain']['url'];
  publicStoreDomain: string;
}) {
  const {href} = useLocale();
  return (
    <nav className="footer-menu" role="navigation">
      {(menu || FALLBACK_FOOTER_MENU).items.map((item) => {
        if (!item.url) return null;
        // if the url is internal, we strip the domain
        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        const isExternal = !url.startsWith('/');
        return isExternal ? (
          <a href={url} key={item.id} rel="noopener noreferrer" target="_blank">
            {item.title}
          </a>
        ) : (
          <NavLink
            end
            key={item.id}
            prefetch="intent"
            style={activeLinkStyle}
            to={href(url)}
          >
            {item.title}
          </NavLink>
        );
      })}
    </nav>
  );
}

const FALLBACK_FOOTER_MENU = {
  id: 'gid://shopify/Menu/199655620664',
  items: [
    {
      id: 'gid://shopify/MenuItem/461633060920',
      resourceId: 'gid://shopify/ShopPolicy/23358046264',
      tags: [],
      title: 'Privacy Policy',
      type: 'SHOP_POLICY',
      url: '/legale/privacy-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633093688',
      resourceId: 'gid://shopify/ShopPolicy/23358013496',
      tags: [],
      title: 'Refund Policy',
      type: 'SHOP_POLICY',
      url: '/policies/refund-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633126456',
      resourceId: 'gid://shopify/ShopPolicy/23358111800',
      tags: [],
      title: 'Shipping Policy',
      type: 'SHOP_POLICY',
      url: '/policies/shipping-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633159224',
      resourceId: 'gid://shopify/ShopPolicy/23358079032',
      tags: [],
      title: 'Terms of Service',
      type: 'SHOP_POLICY',
      url: '/policies/terms-of-service',
      items: [],
    },
  ],
};

function activeLinkStyle({
  isActive,
  isPending,
}: {
  isActive: boolean;
  isPending: boolean;
}) {
  return {
    fontWeight: isActive ? 'bold' : undefined,
    color: isPending ? 'grey' : 'white',
  };
}

function FooterDot() {
  return (
    <span aria-hidden="true" className="text-nero/30">
      ·
    </span>
  );
}

function LegalMenu() {
  const [open, setOpen] = useState(false);
  const t = useT();

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-paper/60 transition-colors hover:text-paper"
      >
        {t('footer.areaLegale')}
        <span
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>
      {open && (
        <div className="absolute bottom-full right-0 z-20 mb-3 w-max max-w-xs rounded bg-nero/95 px-5 py-4 shadow-lg backdrop-blur-sm">
          <ul className="flex flex-col gap-2.5">
            {LEGAL_POLICIES.map((policy) => (
              <li key={policy.slug}>
                <Link
                  to={`/legale/${policy.slug}`}
                  className="text-xs uppercase tracking-[0.05em] text-paper/70 transition-colors hover:text-fuchsia"
                >
                  {policy.title}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openCookiePreferences();
                }}
                className="text-left text-xs uppercase tracking-[0.05em] text-paper/70 transition-colors hover:text-fuchsia"
              >
                {t('footer.preferenzeCookie')}
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
