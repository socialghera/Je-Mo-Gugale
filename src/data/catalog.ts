export interface ProductItem {
  id: string;
  name: string;
  category: "Silk Sarees" | "Paithani" | "Bridal Zari" | "Blouses";
  weave: string;
  price: number;
  image: string;
  fabricColor: string;
  zariColor: string;
}

export interface LookItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  sareeName: string;
  sareePrice: number;
  blouseName: string;
  blousePrice: number;
  accent: string;
}

export interface SilkCard {
  id: string;
  titleLine1: string;
  titleLine2: string;
  weave: string;
  price: number;
  bgColor: string;
  tiltClass: string;
  image: string;
}

export const LOOKS: LookItem[] = [
  {
    id: "look-1",
    title: "Burnt Orange Temple",
    subtitle: "Kanjivaram Pure Silk · Teal Zari Border",
    image: "./images/look-1.jpg",
    sareeName: "Agni Orange Kanjivaram Saree",
    sareePrice: 28500,
    blouseName: "Peacock Teal Brocade Blouse",
    blousePrice: 4200,
    accent: "#C84B11",
  },
  {
    id: "look-2",
    title: "Maroon Heritage Zari",
    subtitle: "Handloom Temple Border · Antique Gold",
    image: "./images/look-2.jpg",
    sareeName: "Maroon Temple Border Silk",
    sareePrice: 34900,
    blouseName: "Forest Green Zari Sleeve Blouse",
    blousePrice: 4800,
    accent: "#8B1E24",
  },
  {
    id: "look-3",
    title: "Royal Cobalt Paithani",
    subtitle: "Yeola Handwoven · Peacock Pallu",
    image: "./images/look-3.jpg",
    sareeName: "Royal Blue Peacock Paithani",
    sareePrice: 46500,
    blouseName: "Magenta Zari Contrast Blouse",
    blousePrice: 5200,
    accent: "#1D4ED8",
  },
  {
    id: "look-4",
    title: "Emerald Bridal Loom",
    subtitle: "Korvai Pure Gold Zari · Bridal Edit",
    image: "./images/look-4.jpg",
    sareeName: "Emerald Kanjivaram Bridal Silk",
    sareePrice: 42000,
    blouseName: "Gold Tissue Bridal Blouse",
    blousePrice: 5500,
    accent: "#15803D",
  },
];

export const SILK_CARDS: SilkCard[] = [
  {
    id: "silk-benares",
    titleLine1: "BENARES",
    titleLine2: "GOLD",
    weave: "Pure Katan Silk",
    price: 24500,
    bgColor: "#D99B16",
    tiltClass: "-rotate-3",
    image: "./images/look-1.jpg",
  },
  {
    id: "silk-koorai",
    titleLine1: "KOORAI",
    titleLine2: "EMERALD",
    weave: "Temple Korvai",
    price: 18600,
    bgColor: "#15804B",
    tiltClass: "rotate-2",
    image: "./images/look-4.jpg",
  },
  {
    id: "silk-murshidabad",
    titleLine1: "MAROON",
    titleLine2: "TEMPLE",
    weave: "Handwoven Zari",
    price: 27200,
    bgColor: "#D94E1F",
    tiltClass: "-rotate-2",
    image: "./images/look-2.jpg",
  },
  {
    id: "silk-paithani",
    titleLine1: "ROYAL",
    titleLine2: "PAITHANI",
    weave: "Peacock Pallu",
    price: 36500,
    bgColor: "#2380B8",
    tiltClass: "rotate-3",
    image: "./images/look-3.jpg",
  },
  {
    id: "silk-sindoor",
    titleLine1: "SINDOOR",
    titleLine2: "ZARI",
    weave: "Bridal Heirloom",
    price: 31800,
    bgColor: "#B91C1C",
    tiltClass: "-rotate-1",
    image: "./images/look-1.jpg",
  },
];

export const RACK_ITEMS: ProductItem[] = [
  {
    id: "rack-1",
    name: "Agni Orange Kanjivaram",
    category: "Silk Sarees",
    weave: "Pure Mulberry & Silver Zari",
    price: 28500,
    image: "./images/look-1.jpg",
    fabricColor: "#D95D24",
    zariColor: "#134E4A",
  },
  {
    id: "rack-2",
    name: "Maroon Temple Heirloom",
    category: "Bridal Zari",
    weave: "3-Shuttle Korvai Border",
    price: 34900,
    image: "./images/look-2.jpg",
    fabricColor: "#7F1D1D",
    zariColor: "#D4AF37",
  },
  {
    id: "rack-3",
    name: "Yeola Royal Paithani",
    category: "Paithani",
    weave: "Hand-loomed Muniya & Mor",
    price: 46500,
    image: "./images/look-3.jpg",
    fabricColor: "#1E40AF",
    zariColor: "#BE185D",
  },
  {
    id: "rack-4",
    name: "Emerald Bridal Kanjivaram",
    category: "Bridal Zari",
    weave: "Antique Gold Zari Pallu",
    price: 42000,
    image: "./images/look-4.jpg",
    fabricColor: "#065F46",
    zariColor: "#EAB308",
  },
  {
    id: "rack-5",
    name: "Kesar Gold Banarasi",
    category: "Silk Sarees",
    weave: "Kadwa Floral Brocade",
    price: 24500,
    image: "./images/look-1.jpg",
    fabricColor: "#B45309",
    zariColor: "#FDE047",
  },
  {
    id: "rack-6",
    name: "Peacock Zari Blouse",
    category: "Blouses",
    weave: "Tailored Raw Silk",
    price: 4800,
    image: "./images/look-2.jpg",
    fabricColor: "#881337",
    zariColor: "#F59E0B",
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
