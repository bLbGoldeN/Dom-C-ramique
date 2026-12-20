export type Product = {
  id: string;
  name: string;
  nameEn: string;
  series: string;
  price: number;
  image: string;
  position: string;
  type: "unique" | "batch";
  clay: string;
  size: string;
};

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
    clay: "Grès noir, émail satiné",
    size: "12 × 12 × 19 cm",
  },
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
