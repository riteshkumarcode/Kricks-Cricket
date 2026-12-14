import React from "react";
import { PRODUCTS } from "@/lib/catalog";
import { CategoryTemplate } from "@/components/storefront/CategoryTemplate";

export const metadata = {
  title: "Batting Pads · Kricks Cricket",
  description:
    "Kricks Cricket Titanium Black & Gold and Player Edition White & Gold 7-bar match batting pads.",
};

export default function BattingPadsPage() {
  const pads = PRODUCTS.filter((p) => p.cat === "pads");

  return (
    <CategoryTemplate
      title="Batting Pads"
      description="Traditional 7-bar cane protection with 3-strip articulated knee rolls, metallic gold wing panels, and breathable mesh backing."
      heroImage="/img/site/hero-1-titanium.jpg"
      products={pads}
      filterOptions={[
        { key: "all", label: "All Pads" },
        { key: "titanium", label: "Titanium" },
        { key: "player-edition", label: "Player Edition" },
      ]}
      filterType="series"
      guideTitle="Choosing your batting pads"
      guideItems={[
        {
          term: "Titanium Series (Black & Gold)",
          desc: "Matte black PU with metallic gold side-wing accents and embossed gold crowned lion-K crest. Built for bold match presence and T20 / coloured-kit cricket.",
        },
        {
          term: "Player Edition (White & Gold)",
          desc: "Classic crisp white PU with metallic gold wing stripes and striped elastic straps. Ideal for traditional red-ball league and longer-format cricket.",
        },
        {
          term: "Right-Handed vs Left-Handed",
          desc: "Select your batting stance on the product page so the outer wing sits on your leading front leg.",
        },
      ]}
    />
  );
}
