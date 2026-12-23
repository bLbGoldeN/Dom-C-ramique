// Calcul de la disponibilité des pièces.
//
// Principe : Stripe est le registre des ventes. Le stock total de chaque pièce est défini dans
// src/app/catalog.ts ; on y soustrait les pièces déjà payées (sessions Checkout terminées),
// et on met de côté celles qui sont en cours de paiement (sessions ouvertes).
// Aucune base de données et aucun webhook ne sont nécessaires.
import type Stripe from "stripe";
import { catalog, type CatalogItem } from "../../src/app/catalog.js";

export type Counts = Record<string, number>;

export type OpenSession = { id: string; client?: string; items: Counts };

export type Sales = { sold: Counts; open: OpenSession[] };

export type Availability = Record<string, { remaining: number; held: number }>;

/** Nombre maximal de sessions lues par appel, pour borner le temps de réponse. */
const MAX_SESSIONS = 2000;

export function formatItems(items: { id: string; qty: number }[]): string {
  return items.map(({ id, qty }) => `${id}:${qty}`).join(",");
}

export function parseItems(raw: string | null | undefined): Counts {
  const counts: Counts = {};
  for (const part of (raw ?? "").split(",")) {
    const [id, qty] = part.split(":");
    const n = Number(qty);
    if (id && Number.isInteger(n) && n > 0) counts[id] = (counts[id] ?? 0) + n;
  }
  return counts;
}

function add(target: Counts, items: Counts) {
  for (const [id, qty] of Object.entries(items)) target[id] = (target[id] ?? 0) + qty;
}

function isFullyRefunded(session: Stripe.Checkout.Session): boolean {
  const intent = session.payment_intent;
  if (!intent || typeof intent !== "object") return false;
  const charge = intent.latest_charge;
  return !!charge && typeof charge === "object" && charge.refunded === true;
}

/** Lit dans Stripe les pièces vendues (paiements réussis, non remboursés) et les paiements en cours. */
export async function loadSales(stripe: Stripe): Promise<Sales> {
  const sold: Counts = {};
  const open: OpenSession[] = [];

  let seen = 0;
  for await (const session of stripe.checkout.sessions.list({
    status: "complete",
    limit: 100,
    expand: ["data.payment_intent.latest_charge"],
  })) {
    if (++seen > MAX_SESSIONS) break;
    const items = parseItems(session.metadata?.items);
    if (Object.keys(items).length === 0) continue;
    if (session.payment_status !== "paid" || isFullyRefunded(session)) continue;
    add(sold, items);
  }

  seen = 0;
  for await (const session of stripe.checkout.sessions.list({ status: "open", limit: 100 })) {
    if (++seen > MAX_SESSIONS) break;
    const items = parseItems(session.metadata?.items);
    if (Object.keys(items).length === 0) continue;
    open.push({ id: session.id, client: session.metadata?.client, items });
  }

  return { sold, open };
}

/**
 * Disponibilité de chaque pièce à vendre.
 * `ignoreClient` : les paiements ouverts de ce visiteur ne comptent pas comme réservés
 * (il peut revenir en arrière et relancer son paiement).
 */
export function computeAvailability(sales: Sales, items: CatalogItem[] = catalog, ignoreClient?: string): Availability {
  const held: Counts = {};
  for (const session of sales.open) {
    if (ignoreClient && session.client === ignoreClient) continue;
    add(held, session.items);
  }
  const result: Availability = {};
  for (const item of items) {
    if (item.demo) continue;
    const remaining = Math.max(0, item.stock - (sales.sold[item.id] ?? 0));
    result[item.id] = { remaining, held: Math.min(remaining, held[item.id] ?? 0) };
  }
  return result;
}
