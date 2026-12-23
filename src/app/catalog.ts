// Source unique des pièces en vente.
//
// Ce fichier est lu à la fois par le site (via data.ts) et par les fonctions serveur
// (api/checkout, api/availability). Il ne doit donc importer AUCUN code : seulement des types.
//
// Pour ajouter une pièce : ajoutez une entrée ci-dessous, c’est tout. Rien à créer dans Stripe.
//   - type "unique"  : une seule pièce (stock = 1)
//   - type "batch"   : petite série (stock = nombre de pièces disponibles)
//   - parcel         : taille du colis pour le tarif de livraison (S, M ou L), voir shop.ts
// Le stock vendu est calculé à partir des paiements réussis dans Stripe.
import type { ShapeId } from "./shapes";

export type ParcelSize = "S" | "M" | "L";

export type CatalogItem = {
  id: string;
  name: string;
  nameEn: string;
  series: string;
  price: number; // en dollars canadiens, avant taxes et livraison
  type: "unique" | "batch";
  stock: number;
  parcel: ParcelSize;
  clay: string;
  size: string;
  image?: string;
  position?: string;
  shape?: ShapeId;
  icon?: string;
  /** Pièce d’exemple : affichée sur le site mais jamais vendue. À retirer avant le lancement. */
  demo?: { background: string; glaze: string };
};

const demo = (
  number: number, name: string, nameEn: string, shape: ShapeId, price: number,
  type: CatalogItem["type"], size: string, background: string, glaze: string, parcel: ParcelSize,
): CatalogItem => ({
  id: `26-B-${String(number).padStart(2, "0")}`,
  name, nameEn, shape, price, type, size, parcel,
  series: "Série 26-B",
  stock: type === "unique" ? 1 : 6,
  clay: number % 2 ? "Grès blanc, émail satiné" : "Grès noir, émail satiné",
  demo: { background, glaze },
});

export const catalog: CatalogItem[] = [
  {
    id: "26-A-01", name: "Boîte feuille", nameEn: "Leaf box", series: "Série 26-A", price: 118,
    type: "unique", stock: 1, parcel: "M",
    image: "/images/grey-series.webp", position: "62% 54%",
    icon: "M5 9h14v9H5zm-1 0h16V6H4zm6-3V4h4v2",
    clay: "Grès noir, émail transparent", size: "9 × 9 × 12 cm",
  },
  {
    id: "26-A-04", name: "Bol du matin", nameEn: "Morning bowl", series: "Série 26-A", price: 72,
    type: "batch", stock: 6, parcel: "M",
    image: "/images/clay-table.webp", position: "44% 65%", shape: "medium-bowl",
    clay: "Grès blanc, émail crème", size: "14 × 14 × 8 cm",
  },
  {
    id: "26-A-07", name: "Gobelet fougère", nameEn: "Fern tumbler", series: "Série 26-A", price: 86,
    type: "unique", stock: 1, parcel: "S",
    image: "/images/grey-series.webp", position: "83% 68%",
    icon: "M6 6q6-3 12 0-6 3-12 0Zm0 0 2 13h8l2-13",
    clay: "Grès noir, décor incisé", size: "8 × 8 × 11 cm",
  },
  {
    id: "26-A-09", name: "Bol asymétrique", nameEn: "Asymmetrical bowl", series: "Série 26-A", price: 78,
    type: "unique", stock: 1, parcel: "M",
    image: "/images/clay-table.webp", position: "62% 68%", shape: "medium-bowl",
    clay: "Grès blanc, engobe blanc", size: "15 × 13 × 8 cm",
  },
  {
    id: "25-F-02", name: "Petite maison", nameEn: "Small house", series: "Série 25-F", price: 132,
    type: "unique", stock: 1, parcel: "M",
    image: "/images/grey-series.webp", position: "11% 55%",
    icon: "m3 11 9-8 9 8m-2-2v11H5V9m5 11v-6h4v6",
    clay: "Porcelaine, grès noir", size: "11 × 8 × 15 cm",
  },
  {
    id: "25-F-06", name: "Vase à col", nameEn: "Neck vase", series: "Série 25-F", price: 146,
    type: "unique", stock: 1, parcel: "L",
    image: "/images/grey-series.webp", position: "70% 31%",
    icon: "M9 4h6v5c0 3 4 3 4 7q0 4-7 4t-7-4c0-4 4-4 4-7Z",
    clay: "Grès noir, émail satiné", size: "12 × 12 × 19 cm",
  },
  demo(1, "Tasse miel", "Honey cup", "small-mug", 46, "batch", "8 × 10 × 7 cm", "#cbbd9e", "#ad7851", "S"),
  demo(2, "Tasse de veille", "Nightwatch mug", "large-mug", 62, "unique", "9 × 12 × 11 cm", "#b0aa9a", "#626655", "S"),
  demo(3, "Bol avoine", "Oat bowl", "small-bowl", 42, "batch", "11 × 11 × 5 cm", "#cfc3ad", "#e4ceb0", "S"),
  demo(4, "Bol rive", "Riverbank bowl", "medium-bowl", 76, "unique", "16 × 16 × 8 cm", "#b2bab0", "#82938a", "M"),
  demo(5, "Bol crépuscule", "Twilight bowl", "large-bowl", 104, "unique", "22 × 22 × 10 cm", "#baa99e", "#927470", "L"),
  demo(6, "Saladier argile", "Clay salad bowl", "salad-bowl", 132, "batch", "29 × 29 × 9 cm", "#ceb4a4", "#a36c55", "L"),
  demo(7, "Salière galet", "Pebble salt shaker", "salt-shaker", 36, "batch", "6 × 6 × 8 cm", "#bdb7a5", "#ddd6c4", "S"),
  demo(8, "Tasse sauge", "Sage cup", "small-mug", 49, "unique", "8 × 10 × 7 cm", "#b2b4a1", "#777f61", "S"),
  demo(9, "Bol brume", "Mist bowl", "large-bowl", 98, "batch", "21 × 21 × 10 cm", "#b0bab9", "#9daeb0", "M"),
];

export function findCatalogItem(id: string): CatalogItem | undefined {
  return catalog.find((item) => item.id === id);
}
