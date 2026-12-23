// Tests de la logique de disponibilité et de la création de la session de paiement.
// Lancer : pnpm test
import assert from "node:assert/strict";
import { test } from "node:test";
import type Stripe from "stripe";
import { catalog } from "../../src/app/catalog.js";
import { shippingCents } from "../../src/app/shop.js";
import { computeAvailability, formatItems, loadSales, parseItems } from "./sales.js";

const real = catalog.filter((item) => !item.demo);

test("formatItems et parseItems sont inverses", () => {
  const raw = formatItems([{ id: "26-A-01", qty: 1 }, { id: "26-A-04", qty: 3 }]);
  assert.equal(raw, "26-A-01:1,26-A-04:3");
  assert.deepEqual(parseItems(raw), { "26-A-01": 1, "26-A-04": 3 });
  assert.deepEqual(parseItems(undefined), {});
  assert.deepEqual(parseItems("x:0,y:abc,:2"), {});
});

test("une pièce unique vendue n’est plus disponible", () => {
  const a = computeAvailability({ sold: { "26-A-01": 1 }, open: [] });
  assert.equal(a["26-A-01"].remaining, 0);
  assert.equal(a["26-A-07"].remaining, 1);
});

test("une petite série diminue avec les ventes", () => {
  const a = computeAvailability({ sold: { "26-A-04": 2 }, open: [] });
  assert.equal(a["26-A-04"].remaining, 4);
});

test("un paiement ouvert réserve la pièce pour les autres, pas pour son propriétaire", () => {
  const sales = { sold: {}, open: [{ id: "cs_1", client: "alice", items: { "26-A-01": 1 } }] };
  assert.equal(computeAvailability(sales)["26-A-01"].held, 1);
  assert.equal(computeAvailability(sales, undefined, "bob")["26-A-01"].held, 1);
  assert.equal(computeAvailability(sales, undefined, "alice")["26-A-01"].held, 0);
});

test("les pièces d’exemple ne sont jamais proposées à la vente", () => {
  const a = computeAvailability({ sold: {}, open: [] });
  assert.equal(Object.keys(a).length, real.length);
  assert.ok(!("26-B-01" in a));
});

test("loadSales ignore les paiements non payés, remboursés ou étrangers à la boutique", async () => {
  const completes = [
    { metadata: { items: "26-A-01:1" }, payment_status: "paid", payment_intent: { latest_charge: { refunded: false } } },
    { metadata: { items: "26-A-07:1" }, payment_status: "paid", payment_intent: { latest_charge: { refunded: true } } },
    { metadata: { items: "26-A-09:1" }, payment_status: "unpaid", payment_intent: null },
    { metadata: {}, payment_status: "paid", payment_intent: null },
    { metadata: { items: "26-A-04:2" }, payment_status: "paid", payment_intent: "pi_123" },
  ];
  const opens = [{ id: "cs_open", metadata: { items: "25-F-02:1", client: "c1" } }, { id: "cs_other", metadata: {} }];
  const fake = {
    checkout: {
      sessions: {
        list: (params: { status: string }) => (async function* () {
          for (const s of params.status === "complete" ? completes : opens) yield s;
        })(),
      },
    },
  } as unknown as Stripe;
  const sales = await loadSales(fake);
  assert.deepEqual(sales.sold, { "26-A-01": 1, "26-A-04": 2 });
  assert.deepEqual(sales.open, [{ id: "cs_open", client: "c1", items: { "25-F-02": 1 } }]);
});

test("tarif de livraison selon le plus grand colis", () => {
  assert.equal(shippingCents(["S", "S"], 5000), 1200);
  assert.equal(shippingCents(["S", "M"], 5000), 1800);
  assert.equal(shippingCents(["M", "L", "S"], 5000), 2600);
});
