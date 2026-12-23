import { useEffect } from "react";
import { Link } from "react-router";
import { Arrow } from "../components/Icons";
import { TinyAccents } from "../components/TinyAccents";
import { useSite } from "../context";

export function OrderConfirmedPage() {
  const { language, clearCart, refreshAvailability } = useSite();
  const fr = language === "fr";

  useEffect(() => {
    document.title = fr ? "Commande confirmée — DOM Céramique" : "Order confirmed — DOM Céramique";
    clearCart();
    void refreshAvailability();
  }, [fr]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="checkout-page checkout-complete">
      <div><TinyAccents /></div>
      <p className="eyebrow">{fr ? "Commande confirmée" : "Order confirmed"}</p>
      <h1>{fr ? "Merci pour votre commande." : "Thank you for your order."}</h1>
      <p>
        {fr
          ? "Votre paiement a été reçu. Un reçu vous a été envoyé par courriel par Stripe, et l’atelier vous écrira au sujet de la livraison ou de la cueillette."
          : "Your payment has been received. Stripe has emailed you a receipt, and the studio will write to you about delivery or pickup."}
      </p>
      <Link className="button button-light" to="/catalogue">
        {fr ? "Retour à la boutique" : "Back to the shop"}
        <Arrow />
      </Link>
    </main>
  );
}
