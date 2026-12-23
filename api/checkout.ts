// POST /api/checkout : crée la page de paiement Stripe pour le panier et renvoie son adresse.
//
// Les prix viennent du catalogue côté serveur (src/app/catalog.ts), jamais du navigateur.
// Variables d’environnement (Vercel → Settings → Environment Variables) :
//   STRIPE_SECRET_KEY      clé secrète Stripe (mode test pour Preview, mode réel pour Production)
//   STRIPE_TAX_ENABLED     "true" pour laisser Stripe Tax calculer les taxes (après inscription TPS/TVQ)
//   SITE_URL               facultatif, ex. https://domceramique.com (sinon l’adresse de la requête)
import type Stripe from "stripe";
import { findCatalogItem } from "../src/app/catalog.js";
import { HOLD_MINUTES, SHIPPING, shippingCents, type Parcel } from "../src/app/shop.js";
import { computeAvailability, formatItems, loadSales } from "./_lib/sales.js";
import { getStripe } from "./_lib/stripe.js";

type Body = {
  items?: { id?: unknown; qty?: unknown }[];
  fulfillment?: unknown;
  language?: unknown;
  clientId?: unknown;
};

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return json({ error: "invalid_request" }, 400);
  }

  const fr = body.language !== "en";
  const fulfillment = body.fulfillment === "pickup" ? "pickup" : "delivery";
  const clientId = typeof body.clientId === "string" ? body.clientId.slice(0, 64) : undefined;

  // 1. Valider le panier à partir du catalogue serveur.
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 20) {
    return json({ error: "invalid_cart" }, 400);
  }
  const lines: { id: string; qty: number }[] = [];
  for (const raw of body.items) {
    const item = typeof raw.id === "string" ? findCatalogItem(raw.id) : undefined;
    const qty = Number(raw.qty);
    if (!item || item.demo || !Number.isInteger(qty) || qty < 1 || qty > item.stock) {
      return json({ error: "invalid_cart" }, 400);
    }
    if (lines.some((line) => line.id === item.id)) return json({ error: "invalid_cart" }, 400);
    lines.push({ id: item.id, qty });
  }

  try {
    const stripe = getStripe();

    // 2. Vérifier la disponibilité auprès de Stripe (sans cache).
    const sales = await loadSales(stripe);
    const availability = computeAvailability(sales, undefined, clientId);
    const unavailable = lines
      .filter(({ id, qty }) => {
        const a = availability[id];
        return !a || qty > a.remaining - a.held;
      })
      .map(({ id }) => id);
    if (unavailable.length > 0) return json({ error: "unavailable", ids: unavailable }, 409);

    // 3. Construire la session de paiement.
    const catalogItems = lines.map(({ id, qty }) => ({ item: findCatalogItem(id)!, qty }));
    const subtotalCents = catalogItems.reduce((sum, { item, qty }) => sum + Math.round(item.price * 100) * qty, 0);
    const taxOn = process.env.STRIPE_TAX_ENABLED === "true";
    const origin = process.env.SITE_URL ?? new URL(request.url).origin;
    const itemsMeta = formatItems(lines);

    const params: Stripe.Checkout.SessionCreateParams = {
      mode: "payment",
      locale: fr ? "fr-CA" : "en",
      line_items: catalogItems.map(({ item, qty }) => ({
        quantity: qty,
        price_data: {
          currency: "cad",
          unit_amount: Math.round(item.price * 100),
          ...(taxOn ? { tax_behavior: "exclusive" as const } : {}),
          product_data: {
            name: fr ? item.name : item.nameEn,
            description: `${item.series} · ${item.id}`,
            metadata: { product_id: item.id },
            // Photos : à ajouter ici (adresses https complètes) quand chaque pièce aura sa photo.
          },
        },
      })),
      success_url: `${origin}/commande/confirmee?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?annule=1`,
      expires_at: Math.floor(Date.now() / 1000) + HOLD_MINUTES * 60,
      metadata: { shop: "dom-ceramique", items: itemsMeta, fulfillment, ...(clientId ? { client: clientId } : {}) },
      payment_intent_data: {
        description: `DOM Céramique — ${itemsMeta}`,
        metadata: { items: itemsMeta, fulfillment },
      },
      ...(taxOn ? { automatic_tax: { enabled: true } } : {}),
    };

    if (fulfillment === "delivery") {
      params.shipping_address_collection = { allowed_countries: ["CA"] };
      params.shipping_options = [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: {
              amount: shippingCents(
                catalogItems.map(({ item }) => item.parcel as Parcel),
                subtotalCents,
              ),
              currency: "cad",
            },
            display_name: fr ? "Livraison au Canada" : "Shipping within Canada",
            ...(taxOn ? { tax_behavior: "exclusive" as const } : {}),
            delivery_estimate: {
              minimum: { unit: "business_day", value: SHIPPING.minBusinessDays },
              maximum: { unit: "business_day", value: SHIPPING.maxBusinessDays },
            },
          },
        },
      ];
    } else {
      params.phone_number_collection = { enabled: true };
      params.custom_text = {
        submit: {
          message: fr
            ? "Cueillette gratuite à l’atelier, à Montréal, sur rendez-vous. Nous vous écrirons après le paiement pour fixer l’heure."
            : "Free pickup at the studio in Montréal, by appointment. We’ll write to you after payment to arrange a time.",
        },
      };
      if (taxOn) params.billing_address_collection = "required";
    }

    const session = await stripe.checkout.sessions.create(params);

    // 4. Libérer les anciens paiements ouverts du même visiteur (il a pu revenir en arrière).
    if (clientId) {
      await Promise.allSettled(
        sales.open.filter((s) => s.client === clientId).map((s) => stripe.checkout.sessions.expire(s.id)),
      );
    }

    return json({ url: session.url });
  } catch (error) {
    console.error("checkout:", error);
    return json({ error: "server_error" }, 500);
  }
}
