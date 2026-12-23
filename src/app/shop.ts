// Réglages de la boutique. Fichier sans import : utilisé par le site et par les fonctions serveur.
// Tous les montants ci-dessous sont des VALEURS PROVISOIRES à remplacer avant le lancement.

/** Adresse affichée sur le site (provisoire : à confirmer une fois la messagerie en place). */
export const CONTACT_EMAIL = "info@domceramique.com";

export type Parcel = "S" | "M" | "L";

export const SHIPPING = {
  /** Tarif de livraison au Canada selon la plus grande pièce de la commande, en cents CAD. */
  ratesCents: { S: 1200, M: 1800, L: 2600 } as Record<Parcel, number>,
  /** Livraison gratuite au-delà de ce sous-total (en cents CAD). null = désactivé. */
  freeOverCents: null as number | null,
  /** Délai affiché dans Stripe, en jours ouvrables. */
  minBusinessDays: 3,
  maxBusinessDays: 7,
};

/** Durée pendant laquelle une pièce est réservée pendant qu’un client paie, en minutes (30 minimum chez Stripe). */
export const HOLD_MINUTES = 35;

const order: Parcel[] = ["S", "M", "L"];

export function shippingCents(parcels: Parcel[], subtotalCents: number): number {
  if (SHIPPING.freeOverCents !== null && subtotalCents >= SHIPPING.freeOverCents) return 0;
  const biggest = parcels.reduce<Parcel>((max, p) => (order.indexOf(p) > order.indexOf(max) ? p : max), "S");
  return SHIPPING.ratesCents[biggest];
}
