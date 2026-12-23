import { catalog, type CatalogItem } from "./catalog";
import { findShape } from "./shapes";

export type Product = Omit<CatalogItem, "demo" | "image" | "position"> & {
  image: string;
  position: string;
  demo?: boolean;
};

function demoImage({ shape, demo }: CatalogItem) {
  const drawing = findShape(shape)?.path;
  const image = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 250"><defs><pattern id="grain" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".65" fill="#171a16" opacity=".18"/><circle cx="9" cy="8" r=".45" fill="#fff" opacity=".5"/></pattern></defs><path fill="${demo?.background}" d="M0 0h360v250H0z"/><circle cx="180" cy="121" r="95" fill="#eee6cc" opacity=".45"/><path fill="url(#grain)" d="M0 0h360v250H0z"/><ellipse cx="180" cy="207" rx="82" ry="6" fill="#3b3024" opacity=".16"/><path d="${drawing}" fill="${demo?.glaze}" stroke="#352d25" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke="#f5ebd4" stroke-width="1.3" d="M53 64v14m-7-7h14m254 57v12m-6-6h12"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(image)}`;
}

// Les pièces sont définies dans catalog.ts. Ici, on ajoute seulement l’image des pièces d’exemple.
export const products: Product[] = catalog.map((item) => ({
  ...item,
  image: item.demo ? demoImage(item) : (item.image ?? ""),
  position: item.position ?? "center",
  demo: item.demo ? true : undefined,
}));

export const portfolioPieces = [
  {
    id: "24-C-01",
    title: "Étude I",
    year: "2024",
    image: "/images/grey-series.webp",
    position: "58% 52%",
    ratio: "tall",
  },
  {
    id: "24-C-04",
    title: "Maison de veille",
    year: "2024",
    image: "/images/grey-series.webp",
    position: "10% 56%",
    ratio: "square",
  },
  {
    id: "23-B-08",
    title: "Le grand bol",
    year: "2023",
    image: "/images/clay-table.webp",
    position: "90% 64%",
    ratio: "wide",
  },
  {
    id: "25-D-02",
    title: "Contenant feuille",
    year: "2025",
    image: "/images/grey-series.webp",
    position: "48% 58%",
    ratio: "tall",
  },
  {
    id: "23-A-11",
    title: "Onze bols",
    year: "2023",
    image: "/images/clay-table.webp",
    position: "48% 69%",
    ratio: "square",
  },
  {
    id: "25-E-01",
    title: "Premier tournage",
    year: "2025",
    image: "/images/process-detail.webp",
    position: "42% 55%",
    ratio: "wide",
  },
  {
    id: "24-H-03",
    title: "Fougère noire",
    year: "2024",
    image: "/images/grey-series.webp",
    position: "83% 66%",
    ratio: "tall",
  },
  {
    id: "22-A-05",
    title: "Formes blanches",
    year: "2022",
    image: "/images/clay-table.webp",
    position: "27% 55%",
    ratio: "square",
  },
];
