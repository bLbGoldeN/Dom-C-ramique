import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router";
import { SiteProvider, useSite } from "../context";
import { Arrow, BagIcon, CloseIcon, SmallSymbol } from "./Icons";
import { CONTACT_EMAIL } from "../shop";

const labels = {
  fr: {
    notice: "Livraison au Canada · Cueillette à l’atelier à Montréal",
    catalogue: "Boutique",
    portfolio: "Portfolio",
    about: "À propos",
    contact: "Contact",
    cart: "Panier",
    close: "Fermer",
    empty: "Votre panier est encore vide.",
    emptyBody: "Ajoutez une pièce de la boutique pour commencer votre commande.",
    browse: "Visiter la boutique",
    subtotal: "Sous-total",
    checkout: "Passer à la caisse",
    shipping: "Expédition au Canada ou cueillette gratuite à Montréal.",
    remove: "Retirer",
    footer: "Céramique contemporaine façonnée à Montréal.",
    explore: "Explorer",
    reach: "Nous joindre",
    email: "Courriel",
    commissions: "Commandes",
    legal: "Conditions · Livraison · Confidentialité",
  },
  en: {
    notice: "Shipping across Canada · Local studio pickup in Montréal",
    catalogue: "Shop",
    portfolio: "Portfolio",
    about: "About",
    contact: "Contact",
    cart: "Cart",
    close: "Close",
    empty: "Your cart is still empty.",
    emptyBody: "Add a piece from the shop to start your order.",
    browse: "Visit the shop",
    subtotal: "Subtotal",
    checkout: "Proceed to checkout",
    shipping: "Shipping within Canada or free pickup in Montréal.",
    remove: "Remove",
    footer: "Contemporary ceramics shaped in Montréal.",
    explore: "Explore",
    reach: "Get in touch",
    email: "Email",
    commissions: "Commissions",
    legal: "Terms · Shipping · Privacy",
  },
};

function LayoutContent() {
  const { language, setLanguage, cart, quantities, cartCount, removeFromCart, setQuantity, unitsAvailable, cartOpen, setCartOpen } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const t = labels[language];
  const isCheckout = location.pathname === "/checkout";

  useEffect(() => {
    document.documentElement.lang = language;
    document.body.style.overflow = menuOpen || cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [language, menuOpen, cartOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setCartOpen(false);
  }, [location.pathname, setCartOpen]);

  const brand = (
    <>
      <img src="/dom-logo.svg" alt="" width="600" height="600" className="size-9 shrink-0 bg-[#eee6c8] p-0.5" />
      <span className="wordmark h-9 justify-start gap-0.5 pt-px leading-[0.88]!">
        <strong className="text-[22px]!">DOM</strong>
        <span>Céramique</span>
      </span>
    </>
  );
  const chromeTexture = "bg-[#10120f]! bg-[repeating-linear-gradient(135deg,rgba(238,233,223,0.035)_0_1px,transparent_1px_10px)]!";

  return (
    <div className={`min-h-screen overflow-x-clip bg-ink text-linen [--header-height:68px] [&_.inner-page]:pt-[var(--header-height)]! ${isCheckout ? "checkout-mode" : ""}`}>
      <div className="announcement h-auto! min-h-6 px-3 py-0.5">
        <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-xs! leading-3 tracking-normal [&_svg]:size-3">
          <span className="inline-flex items-center gap-2">
            <span className="text-black"><SmallSymbol kind="maple" /></span>
            {t.notice.split(" · ")[0]}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-2">
            {t.notice.split(" · ")[1]}
            <span className="text-black"><SmallSymbol kind="lys" /></span>
          </span>
        </p>
      </div>
      <header className={`site-header inner-header h-[var(--header-height)]! ${chromeTexture} [&_button]:min-h-11 [&_button]:min-w-11 [&_.desktop-nav_a]:inline-flex [&_.desktop-nav_a]:min-h-11 [&_.desktop-nav_a]:items-center [&_.desktop-nav_a]:text-sm! [&_.desktop-nav_a]:tracking-[0.03em]! [&_.header-actions]:gap-3!`} style={{ position: "sticky", top: 0, marginBottom: "calc(-1 * var(--header-height))" }}>
        <Link
          aria-label={`DOM Céramique — ${language === "fr" ? "Accueil" : "Home"}`}
          aria-describedby="home-tooltip"
          className="group relative inline-flex min-h-11 w-fit items-center gap-3 text-linen no-underline focus-visible:ring-2"
          to="/"
        >
          {brand}
          <span id="home-tooltip" role="tooltip" className="pointer-events-none absolute top-full left-0 z-50 mt-2 hidden whitespace-nowrap border border-linen/25 bg-ink px-3 py-2 text-sm shadow-lg group-hover:block group-focus-visible:block">
            {language === "fr" ? "Accueil" : "Home"}
          </span>
        </Link>
        <nav aria-label="Navigation principale" className="desktop-nav gap-6!">
          <NavLink to="/catalogue">{t.catalogue}</NavLink>
          <NavLink to="/portfolio">{t.portfolio}</NavLink>
          <NavLink to="/a-propos">{t.about}</NavLink>
          <NavLink to="/contact">{t.contact}</NavLink>
        </nav>
        <div className="header-actions">
          <button
            aria-label={language === "fr" ? "Switch to English" : "Passer au français"}
            className="language-switch"
            onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
          >
            {language === "fr" ? "EN" : "FR"}
          </button>
          <button className="cart-button" aria-label={`${t.cart} (${cartCount})`} onClick={() => setCartOpen(true)}>
            <span data-cart-flight-target className="inline-flex" aria-hidden="true">
              <BagIcon />
            </span>
            <span className="cart-label">{t.cart}</span>
            <span className="cart-count" aria-live="polite" aria-atomic="true">{cartCount}</span>
          </button>
          <button aria-label="Menu" className="menu-button" onClick={() => setMenuOpen(true)}>
            <span />
            <span />
          </button>
        </div>
      </header>

      <Outlet />

      <footer className={`footer section-padding grid gap-x-10 gap-y-4 px-5! py-6! md:grid-cols-[1fr_2fr] md:px-14! ${chromeTexture}`}>
        <div>
          <Link className="inline-flex min-h-11 w-fit items-center gap-3 text-linen no-underline focus-visible:ring-2" to="/">
            {brand}
          </Link>
          <p className="mt-2 text-sm">{t.footer}</p>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:gap-12 [&_a]:flex [&_a]:min-h-11 [&_a]:items-center [&_a]:text-sm [&_a:hover]:underline [&_p]:text-sm [&_p]:font-medium">
          <div>
            <p>{t.explore}</p>
            <Link to="/catalogue">{t.catalogue}</Link>
            <Link to="/portfolio">{t.portfolio}</Link>
            <Link to="/a-propos">{t.about}</Link>
          </div>
          <div>
            <p>{t.reach}</p>
            <a href={`mailto:${CONTACT_EMAIL}`}>{t.email}</a>
            <Link to="/contact">{t.contact}</Link>
            <Link to="/contact">{t.commissions}</Link>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-linen/20 pt-4 text-sm md:col-span-2">
          <span>© 2026 DOM Céramique</span>
          <nav aria-label={language === "fr" ? "Informations pratiques" : "Shop information"} className="flex flex-wrap gap-x-4">
            {t.legal.split(" · ").map((label, index) => (
              <Link key={label} to={`/informations#${["conditions", "livraison", "confidentialite"][index]}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{label}</Link>
            ))}
          </nav>
          <span>FR / EN · Montréal, QC</span>
        </div>
      </footer>

      <div className={menuOpen ? "mobile-menu is-open" : "mobile-menu"} aria-hidden={!menuOpen}>
        <div className="drawer-top">
          <span className="wordmark">
            <strong>DOM</strong>
            <span className="mt-2">Céramique</span>
          </span>
          <button aria-label={t.close} onClick={() => setMenuOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <nav>
          {[
            [t.catalogue, "/catalogue", "01"],
            [t.portfolio, "/portfolio", "02"],
            [t.about, "/a-propos", "03"],
            [t.contact, "/contact", "04"],
          ].map(([label, href, number]) => (
            <Link key={href} to={href}>
              <span>{number}</span>
              {label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-bottom">
          <p>Montréal, Québec</p>
          <button onClick={() => setLanguage(language === "fr" ? "en" : "fr")}>
            {language === "fr" ? "English" : "Français"}
          </button>
        </div>
      </div>

      <div
        className={cartOpen ? "drawer-overlay is-open" : "drawer-overlay"}
        onClick={() => setCartOpen(false)}
      />
      <aside className={cartOpen ? "cart-drawer is-open" : "cart-drawer"} aria-hidden={!cartOpen}>
        <div className="drawer-top">
          <h2>{t.cart}</h2>
          <button aria-label={t.close} onClick={() => setCartOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <span className="empty-circle">
              <BagIcon />
            </span>
            <h3>{t.empty}</h3>
            <p>{t.emptyBody}</p>
            <Link className="button button-dark" to="/catalogue">
              {t.browse}
              <Arrow />
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img alt="" src={item.image} style={{ objectPosition: item.position }} />
                  <div>
                    <p>
                      {item.series} · {item.id}
                    </p>
                    <h3>{language === "fr" ? item.name : item.nameEn}</h3>
                    <span>{item.price} $ CAD{quantities[item.id] > 1 ? ` × ${quantities[item.id]}` : ""}</span>
                    {item.type === "batch" && (
                      <div className="cart-qty" role="group" aria-label={language === "fr" ? `Quantité : ${item.name}` : `Quantity: ${item.nameEn}`}>
                        <button type="button" aria-label={language === "fr" ? "Une pièce de moins" : "One fewer"} disabled={quantities[item.id] <= 1} onClick={() => setQuantity(item.id, quantities[item.id] - 1)}>−</button>
                        <output aria-live="polite">{quantities[item.id]}</output>
                        <button type="button" aria-label={language === "fr" ? "Une pièce de plus" : "One more"} disabled={quantities[item.id] >= Math.min(item.stock, unitsAvailable(item))} onClick={() => setQuantity(item.id, quantities[item.id] + 1)}>+</button>
                      </div>
                    )}
                    <button onClick={() => removeFromCart(item.id)}>{t.remove}</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div>
                <span>{t.subtotal}</span>
                <strong>{cart.reduce((sum, item) => sum + item.price * quantities[item.id], 0)} $ CAD</strong>
              </div>
              <p>{t.shipping}</p>
              <Link className="button button-dark" to="/checkout">
                {t.checkout}
                <Arrow />
              </Link>
            </div>
          </div>
        )}
      </aside>
      <ScrollRestoration />
    </div>
  );
}

export function RootLayout() {
  return (
    <SiteProvider>
      <LayoutContent />
    </SiteProvider>
  );
}
