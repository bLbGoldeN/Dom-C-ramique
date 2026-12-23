import { FormEvent, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Arrow, BagIcon } from "../components/Icons";
import { useSite } from "../context";
import { TinyAccents } from "../components/TinyAccents";
import { SHIPPING } from "../shop";

export function CheckoutPage() {
  const { language, cart, quantities, clientId, unavailableReason, refreshAvailability } = useSite();
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [params] = useSearchParams();
  const fr = language === "fr";
  const subtotal = cart.reduce((sum, item) => sum + item.price * quantities[item.id], 0);
  const blocked = cart.filter((item) => unavailableReason(item));
  const fromPrice = Math.min(...Object.values(SHIPPING.ratesCents)) / 100;

  useEffect(() => {
    document.title = fr ? "Paiement — DOM Céramique" : "Checkout — DOM Céramique";
  }, [fr]);

  useEffect(() => {
    void refreshAvailability();
  }, [refreshAvailability]);

  // Si le visiteur revient en arrière depuis Stripe, le bouton doit redevenir actif.
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const pay = async (event: FormEvent) => {
    event.preventDefault();
    if (busy || blocked.length > 0) return;
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({ id: item.id, qty: quantities[item.id] })),
          fulfillment,
          language,
          clientId,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { url?: string };
      if (response.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      if (response.status === 409) {
        await refreshAvailability();
        setError(fr
          ? "Une pièce de votre panier n’est plus disponible. Retirez-la pour continuer."
          : "A piece in your cart is no longer available. Remove it to continue.");
      } else {
        setError(fr
          ? "Le paiement n’a pas pu démarrer. Réessayez dans un instant ou écrivez-nous."
          : "Payment couldn’t start. Try again in a moment or write to us.");
      }
    } catch {
      setError(fr ? "Connexion impossible. Vérifiez votre réseau et réessayez." : "Couldn’t connect. Check your network and try again.");
    }
    setBusy(false);
  };

  if (cart.length === 0) {
    return (
      <main className="checkout-page empty-checkout">
        <div><TinyAccents /></div>
        <span className="empty-circle">
          <BagIcon />
        </span>
        <h1>{fr ? "Votre panier est vide." : "Your cart is empty."}</h1>
        <p>
          {fr
            ? "Découvrez les pièces actuellement disponibles à l’atelier."
            : "Explore the pieces currently available from the studio."}
        </p>
        <Link className="button button-light" to="/catalogue">
          {fr ? "Visiter la boutique" : "Visit the shop"}
          <Arrow />
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <Link className="wordmark" to="/">
          <strong>DOM</strong>
          <span className="mt-2">Céramique</span>
        </Link>
        <p>{fr ? "Paiement sécurisé par Stripe" : "Secure payment by Stripe"}</p>
      </header>
      <div className="checkout-layout">
        <div className="checkout-form-column">
          <TinyAccents />
          <Link className="back-link" to="/catalogue">
            ← {fr ? "Continuer mes achats" : "Continue shopping"}
          </Link>

          <form className="checkout-form" onSubmit={pay}>
            <p className="eyebrow">{fr ? "Mode de réception" : "Fulfillment method"}</p>
            <h1>
              {fr
                ? "Comment souhaitez-vous recevoir votre pièce?"
                : "How would you like to receive your piece?"}
            </h1>
            {params.get("annule") && !error && (
              <p className="text-sm leading-7" role="status">
                {fr ? "Le paiement a été annulé. Votre panier est conservé." : "Payment was cancelled. Your cart has been kept."}
              </p>
            )}
            <div className="fulfillment-options">
              <label className={fulfillment === "delivery" ? "selected" : ""}>
                <input
                  checked={fulfillment === "delivery"}
                  name="fulfillment"
                  onChange={() => setFulfillment("delivery")}
                  type="radio"
                />
                <span>
                  <strong>{fr ? "Livraison au Canada" : "Shipping within Canada"}</strong>
                  <small>
                    {fr
                      ? `À partir de ${fromPrice} $ · ${SHIPPING.minBusinessDays} à ${SHIPPING.maxBusinessDays} jours ouvrables`
                      : `From $${fromPrice} · ${SHIPPING.minBusinessDays}–${SHIPPING.maxBusinessDays} business days`}
                  </small>
                </span>
              </label>
              <label className={fulfillment === "pickup" ? "selected" : ""}>
                <input
                  checked={fulfillment === "pickup"}
                  name="fulfillment"
                  onChange={() => setFulfillment("pickup")}
                  type="radio"
                />
                <span>
                  <strong>{fr ? "Cueillette à l’atelier" : "Studio pickup"}</strong>
                  <small>
                    {fr
                      ? "Gratuite · Sur rendez-vous à Montréal"
                      : "Free · By appointment in Montréal"}
                  </small>
                </span>
              </label>
            </div>
            <div className="pickup-info">
              <p>
                {fulfillment === "delivery"
                  ? fr
                    ? "Vous saisirez votre adresse de livraison sur la page de paiement. Le tarif exact y sera affiché."
                    : "You’ll enter your shipping address on the payment page, where the exact rate is shown."
                  : fr
                    ? "L’adresse de l’atelier et l’heure de cueillette vous seront communiquées par courriel après le paiement."
                    : "The studio address and pickup time will be sent to you by email after payment."}
              </p>
            </div>
            {blocked.length > 0 && (
              <p className="text-sm leading-7" role="alert">
                {fr ? "Pièce non disponible dans votre panier : " : "Unavailable piece in your cart: "}
                {blocked.map((item) => (fr ? item.name : item.nameEn)).join(", ")}.{" "}
                {fr ? "Retirez-la pour continuer." : "Remove it to continue."}
              </p>
            )}
            {error && (
              <p className="text-sm leading-7" role="alert">{error}</p>
            )}
            <div className="form-actions">
              <button className="button button-dark" type="submit" disabled={busy || blocked.length > 0}>
                {busy ? (fr ? "Redirection…" : "Redirecting…") : fr ? "Payer avec Stripe" : "Pay with Stripe"}
                <Arrow />
              </button>
            </div>
            <p className="text-sm leading-7">
              {fr
                ? "Vous serez redirigé vers la page de paiement sécurisée de Stripe. Courriel, adresse et carte y sont saisis ; l’atelier ne voit jamais votre numéro de carte."
                : "You’ll be redirected to Stripe’s secure payment page. Email, address and card are entered there; the studio never sees your card number."}
            </p>
          </form>
        </div>

        <aside className="order-summary">
          <p className="eyebrow">{fr ? "Votre commande" : "Your order"}</p>
          <div className="summary-items">
            {cart.map((item) => (
              <div className="summary-item" key={item.id}>
                <img alt="" src={item.image} style={{ objectPosition: item.position }} />
                <div>
                  <p>{item.id}</p>
                  <h2>{fr ? item.name : item.nameEn}</h2>
                  <span>
                    {(item.price * quantities[item.id]).toFixed(2)} $
                    {quantities[item.id] > 1 ? ` (${quantities[item.id]} × ${item.price.toFixed(2)} $)` : ""}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <dl className="summary-totals">
            <div>
              <dt>{fr ? "Sous-total" : "Subtotal"}</dt>
              <dd>{subtotal.toFixed(2)} $ CAD</dd>
            </div>
            <div>
              <dt>{fr ? "Livraison" : "Shipping"}</dt>
              <dd>{fulfillment === "pickup" ? (fr ? "Gratuite" : "Free") : fr ? "Calculée au paiement" : "Calculated at payment"}</dd>
            </div>
          </dl>
          <p className="summary-note">
            {fr
              ? "Le total final, avec la livraison et les taxes applicables s’il y a lieu, s’affiche sur la page de paiement."
              : "The final total, including shipping and any applicable taxes, is shown on the payment page."}
          </p>
        </aside>
      </div>
    </main>
  );
}
