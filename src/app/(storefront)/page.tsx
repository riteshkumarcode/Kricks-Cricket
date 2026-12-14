import React from "react";
import { HeroSlider } from "@/components/storefront/HeroSlider";
import { PromiseStrip } from "@/components/storefront/PromiseStrip";
import { CategoryGrid } from "@/components/storefront/CategoryGrid";
import { BestsellersRail } from "@/components/storefront/BestsellersRail";
import { CraftSteps } from "@/components/storefront/CraftSteps";
import { ClubCTA } from "@/components/storefront/ClubCTA";
import { getHeroSlides } from "@/lib/cms-store";

export const metadata = {
  title: "Kricks Cricket · Match-Grade Batting Pads & Gloves",
  description:
    "Kricks Cricket Titanium and Player Edition batting pads and Game Changer batting gloves, engineered for match performance and shipped worldwide.",
};

export default function HomePage() {
  const slides = getHeroSlides();

  return (
    <>
      <HeroSlider initialSlides={slides} />
      <PromiseStrip />
      <CategoryGrid />
      <BestsellersRail />
      <CraftSteps />
      <ClubCTA />
    </>
  );
}
