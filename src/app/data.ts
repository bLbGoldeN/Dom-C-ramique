import { findShape, type ShapeId } from "./shapes";

export type Product = {
  id: string;
  name: string;
  nameEn: string;
  series: string;
  price: number;
  image: string;
  position: string;
  type: "unique" | "batch";
  shape?: ShapeId;
  demo?: boolean;
  icon?: string;
  clay: string;
  size: string;
};

function demoPiece(
  number: number, name: string, nameEn: string, shape: ShapeId, price: number,
  type: Product["type"], size: string, background: string, glaze: string,
): Product {
  const drawing = findShape(shape)?.path;
  const image = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 250"><defs><pattern id="grain" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".65" fill="#171a16" opacity=".18"/><circle cx="9" cy="8" r=".45" fill="#fff" opacity=".5"/></pattern></defs><path fill="${background}" d="M0 0h360v250H0z"/><circle cx="180" cy="121" r="95" fill="#eee6cc" opacity=".45"/><path fill="url(#grain)" d="M0 0h360v250H0z"/><ellipse cx="180" cy="207" rx="82" ry="6" fill="#3b3024" opacity=".16"/><path d="${drawing}" fill="${glaze}" stroke="#352d25" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke="#f5ebd4" stroke-width="1.3" d="M53 64v14m-7-7h14m254 57v12m-6-6h12"/></svg>`;
  return {
    id: `26-B-${String(number).padStart(2, "0")}`, name, nameEn, shape, price, type, size,
    series: "Série 26-B", position: "center", demo: true,
    image: `data:image/svg+xml,${encodeURIComponent(image)}`,
    clay: number % 2 ? "Grès blanc, émail satiné" : "Grès noir, émail satiné",
  };
}

export const products: Product[] = [
  {
    id: "26-A-01",
    name: "Boîte feuille",
    nameEn: "Leaf box",
    series: "Série 26-A",
    price: 118,
    image: "/images/grey-series.webp",
    position: "62% 54%",
    type: "unique",
    icon: "M5 9h14v9H5zm-1 0h16V6H4zm6-3V4h4v2",
    clay: "Grès noir, émail transparent",
    size: "9 × 9 × 12 cm",
  },
  {
    id: "26-A-04",
    name: "Bol du matin",
    nameEn: "Morning bowl",
    series: "Série 26-A",
    price: 72,
    image: "/images/clay-table.webp",
    position: "44% 65%",
    type: "batch",
    shape: "medium-bowl",
    clay: "Grès blanc, émail crème",
    size: "14 × 14 × 8 cm",
  },
  {
    id: "26-A-07",
    name: "Gobelet fougère",
    nameEn: "Fern tumbler",
    series: "Série 26-A",
    price: 86,
    image: "/images/grey-series.webp",
    position: "83% 68%",
    type: "unique",
    icon: "M6 6q6-3 12 0-6 3-12 0Zm0 0 2 13h8l2-13",
    clay: "Grès noir, décor incisé",
    size: "8 × 8 × 11 cm",
  },
  {
    id: "26-A-09",
    name: "Bol asymétrique",
    nameEn: "Asymmetrical bowl",
    series: "Série 26-A",
    price: 78,
    image: "/images/clay-table.webp",
    position: "62% 68%",
    type: "unique",
    shape: "medium-bowl",
    clay: "Grès blanc, engobe blanc",
    size: "15 × 13 × 8 cm",
  },
  {
    id: "25-F-02",
    name: "Petite maison",
    nameEn: "Small house",
    series: "Série 25-F",
    price: 132,
    image: "/images/grey-series.webp",
    position: "11% 55%",
    type: "unique",
    icon: "m3 11 9-8 9 8m-2-2v11H5V9m5 11v-6h4v6",
    clay: "Porcelaine, grès noir",
    size: "11 × 8 × 15 cm",
  },
  {
    id: "25-F-06",
    name: "Vase à col",
    nameEn: "Neck vase",
    series: "Série 25-F",
    price: 146,
    image: "/images/grey-series.webp",
    position: "70% 31%",
    type: "unique",
    icon: "M9 4h6v5c0 3 4 3 4 7q0 4-7 4t-7-4c0-4 4-4 4-7Z",
    clay: "Grès noir, émail satiné",
    size: "12 × 12 × 19 cm",
  },
  demoPiece(1, "Tasse miel", "Honey cup", "small-mug", 46, "batch", "8 × 10 × 7 cm", "#cbbd9e", "#ad7851"),
  demoPiece(2, "Tasse de veille", "Nightwatch mug", "large-mug", 62, "unique", "9 × 12 × 11 cm", "#b0aa9a", "#626655"),
  demoPiece(3, "Bol avoine", "Oat bowl", "small-bowl", 42, "batch", "11 × 11 × 5 cm", "#cfc3ad", "#e4ceb0"),
  demoPiece(4, "Bol rive", "Riverbank bowl", "medium-bowl", 76, "unique", "16 × 16 × 8 cm", "#b2bab0", "#82938a"),
  demoPiece(5, "Bol crépuscule", "Twilight bowl", "large-bowl", 104, "unique", "22 × 22 × 10 cm", "#baa99e", "#927470"),
  demoPiece(6, "Saladier argile", "Clay salad bowl", "salad-bowl", 132, "batch", "29 × 29 × 9 cm", "#ceb4a4", "#a36c55"),
  demoPiece(7, "Salière galet", "Pebble salt shaker", "salt-shaker", 36, "batch", "6 × 6 × 8 cm", "#bdb7a5", "#ddd6c4"),
  demoPiece(8, "Tasse sauge", "Sage cup", "small-mug", 49, "unique", "8 × 10 × 7 cm", "#b2b4a1", "#777f61"),
  demoPiece(9, "Bol brume", "Mist bowl", "large-bowl", 98, "batch", "21 × 21 × 10 cm", "#b0bab9", "#9daeb0"),
];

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
