import Stripe from "stripe";

let client: Stripe | null = null;

/** Client Stripe partagé. La clé secrète vient des variables d’environnement de Vercel. */
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY manquante");
  client ??= new Stripe(key);
  return client;
}
