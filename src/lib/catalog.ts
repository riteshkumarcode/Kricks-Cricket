import { TileProduct } from "@/components/ui/Tile";

export interface CatalogProduct extends TileProduct {
  cat: "pads" | "gloves" | "leather" | "tennis" | "acc";
  kind?: string;
  tag?: string | null;
  grade?: number;
  grains?: string | number;
  weight?: string;
  edge?: string;
  profile?: string;
  blurb?: string;
  was?: number | null;
  specs?: [string, string][];
}

export const PRODUCTS: CatalogProduct[] = [
  {
    id: "titanium-batting-pads",
    slug: "titanium-batting-pads",
    cat: "pads",
    kind: "pads",
    drawingType: "pads",
    name: "Titanium Batting Pads",
    subTitle: "Black & Metallic Gold · 7-Bar Traditional Cane",
    price: 549900,
    compareAtPrice: 649900,
    was: 649900,
    badge: "Bestseller",
    weight: "Lightweight (~1.55 kg pair)",
    profile: "7-bar traditional cane & multi-density foam",
    blurb:
      "Matte black PU match leg guards finished with three metallic gold side-wing panels, vertical Titanium knee-roll detailing, and an embossed gold crowned lion-K emblem. Built with 7-bar cane-reinforced bolsters, three-strip knee roll, and breathable black mesh backing.",
    image: "/img/products/titanium-pads/01-hero-front.jpg",
    images: [
      "/img/products/titanium-pads/01-hero-front.jpg",
      "/img/products/titanium-pads/02-pair-view.jpg",
      "/img/products/titanium-pads/03-back-straps.jpg",
      "/img/products/titanium-pads/04-upper-detail.jpg",
      "/img/products/titanium-pads/05-macro-craft.jpg",
    ],
    imageLabels: ["Front", "Full Pair", "Back & Straps", "Knee Roll", "Emblem Detail"],
    color1: "#111111",
    color2: "#D4AF37",
    specs: [
      ["Series", "Kricks Titanium Edition"],
      ["Colourway", "Matte Black & Metallic Gold"],
      ["Front Construction", "7-bar traditional cane-reinforced high-density PU"],
      ["Knee Protection", "3-strip articulated knee roll with fibre-shield cup"],
      ["Side Wing", "3-panel metallic gold contoured outer wing"],
      ["Straps", "3 heavy-duty padded Velcro straps with gold KRICKS tab"],
      ["Inner Lining", "Breathable mesh bolster with gold KRICKS CRICKET top-hat print"],
      ["Fit Options", "Men's & Youth · Right-handed & Left-handed"],
    ],
  },
  {
    id: "player-edition-batting-pads",
    slug: "player-edition-batting-pads",
    cat: "pads",
    kind: "pads",
    drawingType: "pads",
    name: "Player Edition Batting Pads",
    subTitle: "White & Metallic Gold · Match Leg Guards",
    price: 499900,
    compareAtPrice: 579900,
    was: 579900,
    badge: "Player Edition",
    weight: "Ultra-light (~1.48 kg pair)",
    profile: "7-bar contoured cane & layered dual-density foam",
    blurb:
      "Crisp white PU match batting pads accented with three metallic gold wing panels, vertical Player Edition knee-roll branding, and white-and-gold striped elastic straps. Engineered for fast running between the wickets with full test-level shin and knee protection.",
    image: "/img/products/player-edition-pads/01-hero-front.jpg",
    images: [
      "/img/products/player-edition-pads/01-hero-front.jpg",
      "/img/products/player-edition-pads/02-pair-view.jpg",
      "/img/products/player-edition-pads/03-back-straps.jpg",
      "/img/products/player-edition-pads/04-tophat-detail.jpg",
      "/img/products/player-edition-pads/05-macro-craft.jpg",
    ],
    imageLabels: ["Front", "Full Pair", "Straps", "Top Hat", "Instep Badge"],
    color1: "#FFFFFF",
    color2: "#D4AF37",
    specs: [
      ["Series", "Kricks Player Edition"],
      ["Colourway", "Classic White & Metallic Gold"],
      ["Front Construction", "7-bar lightweight cane & dual-density impact foam"],
      ["Knee Protection", "3-strip ergonomic knee roll with cushioned inner cup"],
      ["Side Wing", "Metallic gold 3-stripe outer wing protection"],
      ["Straps", "White & metallic gold striped elastic Velcro straps"],
      ["Branding", "Embossed gold crowned lion-K KRICKS CRICKET instep badge"],
      ["Fit Options", "Men's & Youth · Right-handed & Left-handed"],
    ],
  },
  {
    id: "game-changer-batting-gloves",
    slug: "game-changer-batting-gloves",
    cat: "gloves",
    kind: "gloves",
    drawingType: "gloves",
    name: "Game Changer Batting Gloves",
    subTitle: "White, Crimson & Gold · Soft Fill Split-Finger",
    price: 279900,
    compareAtPrice: 329900,
    was: 329900,
    badge: "Bestseller",
    weight: "Featherweight pair",
    profile: "Split-finger multi-flex with Soft Fill side bar",
    blurb:
      "Multi-flex split-finger batting gloves pairing crisp white leather with deep crimson micro-textured breathable mesh on the leading middle fingers. Features a two-piece articulated thumb, reinforced Soft Fill side-bar shield, gold crowned lion-K crest, and white-and-gold striped toweling wristbands.",
    image: "/img/products/game-changer-gloves/01-hero-pair.jpg",
    images: [
      "/img/products/game-changer-gloves/01-hero-pair.jpg",
      "/img/products/game-changer-gloves/02-flatlay-top.jpg",
      "/img/products/game-changer-gloves/03-sidebar-detail.jpg",
      "/img/products/game-changer-gloves/04-backhand-macro.jpg",
      "/img/products/game-changer-gloves/05-editorial-kit.jpg",
    ],
    imageLabels: ["Hero Pair", "Top Flat-Lay", "Side Bar", "Backhand Detail", "Match Kit"],
    color1: "#FFFFFF",
    color2: "#8B1E24",
    specs: [
      ["Series", "Kricks Game Changer"],
      ["Colourway", "White, Deep Crimson & Metallic Gold"],
      ["Finger Design", "Articulated split-finger rolls with textured crimson mesh"],
      ["Side Protection", "Reinforced Soft Fill side-bar shield"],
      ["Thumb", "2-piece articulated crimson & white split thumb"],
      ["Wristband", "White & metallic gold striped cotton toweling with Velcro tab"],
      ["Ventilation", "Gold-piped breathable airflow mesh gussets"],
      ["Fit Options", "Men's & Youth · Right-handed & Left-handed"],
    ],
  },
  {
    id: "titanium-batting-gloves",
    slug: "titanium-batting-gloves",
    cat: "gloves",
    kind: "gloves",
    drawingType: "gloves",
    name: "Titanium Batting Gloves",
    subTitle: "Black & Metallic Gold · Premium Leather Air Flow",
    price: 319900,
    compareAtPrice: 369900,
    was: 369900,
    badge: "New",
    weight: "Featherweight pair",
    profile: "Premium Leather · Air Flow · Soft Fill side bar",
    blurb:
      "Stealth matte black split-finger batting gloves trimmed with metallic gold finger-split piping and gold fingertip armour. Engineered with Premium Leather flex panels, Air Flow ventilation gussets, Soft Fill side-bar protection, and silver-accented KRICKS CRICKET wrist straps.",
    image: "/img/products/titanium-gloves/01-hero-pair.jpg",
    images: [
      "/img/products/titanium-gloves/01-hero-pair.jpg",
      "/img/products/titanium-gloves/02-flatlay-top.jpg",
      "/img/products/titanium-gloves/03-sidebar-detail.jpg",
      "/img/products/titanium-gloves/04-macro-cuff.jpg",
      "/img/products/titanium-gloves/05-macro-fingers.jpg",
    ],
    imageLabels: ["Hero Pair", "Top Flat-Lay", "Air Flow Bar", "Titanium Cuff", "Gold Piping"],
    color1: "#111111",
    color2: "#D4AF37",
    specs: [
      ["Series", "Kricks Titanium Edition"],
      ["Colourway", "Matte Black & Metallic Gold"],
      ["Material", "Premium Leather finger rolls with metallic gold piping"],
      ["Side Protection", "Soft Fill side bar with reinforced impact insert"],
      ["Ventilation", "Air Flow breathable mesh gussets"],
      ["Wristband", "Black cotton toweling with silver/white KRICKS CRICKET Velcro badge"],
      ["Cuff Detail", "Embossed TITANIUM back-of-hand cuff branding"],
      ["Fit Options", "Men's & Youth · Right-handed & Left-handed"],
    ],
  },
];

export const getProductById = (id: string): CatalogProduct | undefined => {
  if (typeof window === "undefined") {
    try {
      const cms = require("./cms-store");
      const stored = cms.getStoredProducts();
      const found = stored.find((p: CatalogProduct) => p.id === id || p.slug === id);
      if (found) return found;
    } catch {}
  }
  return PRODUCTS.find((p) => p.id === id || p.slug === id);
};

export const getAllProducts = (): CatalogProduct[] => {
  if (typeof window === "undefined") {
    try {
      const cms = require("./cms-store");
      return cms.getStoredProducts();
    } catch {}
  }
  return PRODUCTS;
};
