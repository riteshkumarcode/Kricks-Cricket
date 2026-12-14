import React from "react";
import { PRODUCTS } from "@/lib/catalog";
import { CategoryTemplate } from "@/components/storefront/CategoryTemplate";

export const metadata = {
  title: "Batting Gloves · Kricks Cricket",
  description:
    "Kricks Cricket Game Changer and Titanium split-finger batting gloves with Soft Fill side bar and Air Flow ventilation.",
};

export default function BattingGlovesPage() {
  const gloves = PRODUCTS.filter((p) => p.cat === "gloves");

  return (
    <CategoryTemplate
      title="Batting Gloves"
      description="Multi-flex split-finger leather batting gloves engineered with Soft Fill side-bar protection, Air Flow mesh gussets, and absorbent toweling wristbands."
      heroImage="/img/site/hero-3-gloves.jpg"
      products={gloves}
      filterOptions={[
        { key: "all", label: "All Gloves" },
        { key: "game-changer", label: "Game Changer" },
        { key: "titanium", label: "Titanium" },
      ]}
      filterType="series"
      guideTitle="Choosing your batting gloves"
      guideItems={[
        {
          term: "Game Changer (White, Crimson & Gold)",
          desc: "White leather body with deep crimson textured breathable mesh on the middle fingers, 2-piece articulated thumb, and white/gold striped toweling wristband.",
        },
        {
          term: "Titanium (Black & Gold)",
          desc: "Stealth matte black Premium Leather split-finger rolls with metallic gold piping, Air Flow mesh gussets, and Soft Fill side bar.",
        },
      ]}
    />
  );
}
