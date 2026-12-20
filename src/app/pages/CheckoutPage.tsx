import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router";
import { Arrow, BagIcon } from "../components/Icons";
import { useSite } from "../context";
import { TinyAccents } from "../components/TinyAccents";

export function CheckoutPage() {
  const { language, cart } = useSite();
  const [step, setStep] = useState(1);
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [complete, setComplete] = useState(false);
  const fr = language === "fr";
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const shipping = fulfillment === "delivery" ? 18 : 0;
  const taxes = Math.round((subtotal + shipping) * 0.14975 * 100) / 100;

  useEffect(() => {
    document.title = fr ? "Paiement — DOM Céramique" : "Checkout — DOM Céramique";
  }, [fr]);

  const next = (event: FormEvent) => {
    event.preventDefault();
    setStep((current) => Math.min(3, current + 1));
  };

  if (cart.length === 0 && !complete) {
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

  if (complete) {
    return (
      <main className="checkout-page checkout-complete">
        <div><TinyAccents /></div>
        <p className="eyebrow">{fr ? "Commande simulée" : "Simulated order"}</p>
        <h1>{fr ? "Simulation terminée." : "Simulation complete."}</h1>
        <p>
          {fr
            ? "Aucun paiement n’a été effectué et aucune pièce n’a été réservée."
            : "No payment was made and no pieces were reserved."}
        </p>
        <Link className="button button-light" to="/">
          {fr ? "Retour à l’accueil" : "Return home"}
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
        <p>{fr ? "Paiement simulé" : "Simulated checkout"}</p>
      </header>
      <div className="checkout-layout">
        <div className="checkout-form-column">
          <TinyAccents />
          <Link className="back-link" to="/catalogue">
            ← {fr ? "Continuer mes achats" : "Continue shopping"}
          </Link>
          <div
            className="checkout-steps"
            aria-label={fr ? "Progression du paiement" : "Checkout progress"}
          >
            {[
              fr ? "Coordonnées" : "Contact",
              fr ? "Réception" : "Fulfillment",
              fr ? "Paiement" : "Payment",
            ].map((label, index) => (
              <div className={step >= index + 1 ? "active" : ""} key={label}>
                <span>{index + 1}</span>
                <p>{label}</p>
              </div>
            ))}
          </div>

          {step === 1 && (
            <form className="checkout-form" onSubmit={next}>
              <p className="eyebrow">01 · {fr ? "Coordonnées" : "Contact"}</p>
              <h1>{fr ? "Où peut-on vous joindre?" : "How can we reach you?"}</h1>
              <label>
                {fr ? "Adresse courriel" : "Email address"}
                <input required type="email" placeholder="dominique@exemple.ca" />
              </label>
              <div className="field-row">
                <label>
                  {fr ? "Prénom" : "First name"}
                  <input required />
                </label>
                <label>
                  {fr ? "Nom" : "Last name"}
                  <input required />
                </label>
              </div>
              <label className="check-label">
                <input type="checkbox" />{" "}
                {fr ? "M’aviser des prochaines collections" : "Notify me about future collections"}
              </label>
              <button className="button button-dark" type="submit">
                {fr ? "Continuer" : "Continue"}
                <Arrow />
              </button>
            </form>
          )}

          {step === 2 && (
            <form className="checkout-form" onSubmit={next}>
              <p className="eyebrow">02 · {fr ? "Mode de réception" : "Fulfillment method"}</p>
              <h1>
                {fr
                  ? "Comment souhaitez-vous recevoir votre pièce?"
                  : "How would you like to receive your piece?"}
              </h1>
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
                        ? "À partir de 18 $ · 3 à 7 jours ouvrables"
                        : "From $18 · 3–7 business days"}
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
              {fulfillment === "delivery" ? (
                <div className="address-fields">
                  <label>
                    {fr ? "Adresse" : "Address"}
                    <input required />
                  </label>
                  <label>
                    {fr ? "Appartement, unité (optionnel)" : "Apartment, unit (optional)"}
                    <input />
                  </label>
                  <div className="field-row">
                    <label>
                      {fr ? "Ville" : "City"}
                      <input required />
                    </label>
                    <label>
                      {fr ? "Province" : "Province"}
                      <select defaultValue="QC">
                        <option>QC</option>
                        <option>ON</option>
                        <option>BC</option>
                        <option>AB</option>
                        <option>NS</option>
                        <option>NB</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    {fr ? "Code postal" : "Postal code"}
                    <input required placeholder="H2X 1Y4" />
                  </label>
                </div>
              ) : (
                <div className="pickup-info">
                  <p className="eyebrow">
                    DOM Céramique · Montréal
                  </p>
                  <p>
                    {fr
                      ? "L’adresse complète et un lien pour choisir une plage horaire seront envoyés après le paiement."
                      : "The full address and a link to choose a pickup time will be sent after payment."}
                  </p>
                </div>
              )}
              <div className="form-actions">
                <button className="back-button" onClick={() => setStep(1)} type="button">
                  {fr ? "Retour" : "Back"}
                </button>
                <button className="button button-dark" type="submit">
                  {fr ? "Continuer au paiement" : "Continue to payment"}
                  <Arrow />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form
              className="checkout-form"
              onSubmit={(event) => {
                event.preventDefault();
                setComplete(true);
              }}
            >
              <p className="eyebrow">03 · {fr ? "Paiement" : "Payment"}</p>
              <h1>{fr ? "Simuler le paiement" : "Simulate payment"}</h1>
              <p className="text-sm leading-7">
                {fr
                  ? "Aucune carte n’est requise. Aucun montant ne sera débité."
                  : "No card is required and you won’t be charged."}
              </p>
              <div className="form-actions">
                <button className="back-button" onClick={() => setStep(2)} type="button">
                  {fr ? "Retour" : "Back"}
                </button>
                <button className="button button-dark" type="submit">
                  {fr
                    ? "Terminer la simulation"
                    : "Finish simulation"}
                  <Arrow />
                </button>
              </div>
            </form>
          )}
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
                  <span>{item.price.toFixed(2)} $</span>
                </div>
              </div>
            ))}
          </div>
          <dl className="summary-totals">
            <div>
              <dt>{fr ? "Sous-total" : "Subtotal"}</dt>
              <dd>{subtotal.toFixed(2)} $</dd>
            </div>
            <div>
              <dt>{fr ? "Livraison" : "Shipping"}</dt>
              <dd>{shipping === 0 ? (fr ? "Gratuite" : "Free") : `${shipping.toFixed(2)} $`}</dd>
            </div>
            <div>
              <dt>{fr ? "Taxes estimées" : "Estimated taxes"}</dt>
              <dd>{taxes.toFixed(2)} $</dd>
            </div>
            <div className="summary-total">
              <dt>Total</dt>
              <dd>{(subtotal + shipping + taxes).toFixed(2)} $ CAD</dd>
            </div>
          </dl>
          <p className="summary-note">
            {fr
              ? "Total indicatif. Cette simulation ne réserve aucune pièce."
              : "Estimated total. This simulation does not reserve any pieces."}
          </p>
        </aside>
      </div>
    </main>
  );
}
