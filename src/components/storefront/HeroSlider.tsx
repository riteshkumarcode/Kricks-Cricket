"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { getProductById } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export interface HeroSlideData {
  kick: string;
  hl: [string, string];
  sub: string;
  cta: string;
  href: string;
  label: string;
  card: {
    p?: string;
    custom?: boolean;
    k: string;
  };
  img: string;
  imgPos?: string;
}

const SLIDES: HeroSlideData[] = [
  {
    kick: "Titanium Series",
    hl: ["Black & gold", "match armour."],
    sub: "7-bar cane-reinforced matte black PU batting pads with metallic gold wing panels and embossed crowned lion-K crest.",
    cta: "Shop Titanium Pads",
    href: "/product/titanium-batting-pads",
    label: "Titanium Pads",
    card: { p: "titanium-batting-pads", k: "Bestseller" },
    img: "/img/site/hero-1-titanium.jpg",
    imgPos: "50% 45%",
  },
  {
    kick: "Player Edition",
    hl: ["Classic white.", "Gold standard."],
    sub: "Ultra-lightweight white & metallic gold match leg guards engineered for fast running between the wickets.",
    cta: "Shop Player Edition",
    href: "/product/player-edition-batting-pads",
    label: "Player Edition",
    card: { p: "player-edition-batting-pads", k: "Match Grade" },
    img: "/img/site/hero-2-player-edition.jpg",
    imgPos: "50% 40%",
  },
  {
    kick: "Game Changer",
    hl: ["Soft Fill.", "Total control."],
    sub: "Split-finger white & crimson mesh batting gloves with 2-piece articulated thumb and gold toweling wristbands.",
    cta: "Shop Game Changer",
    href: "/product/game-changer-batting-gloves",
    label: "Game Changer",
    card: { p: "game-changer-batting-gloves", k: "Bestseller" },
    img: "/img/site/hero-3-gloves.jpg",
    imgPos: "65% 45%",
  },
  {
    kick: "Titanium Gloves",
    hl: ["Air Flow.", "Stealth grip."],
    sub: "Premium leather black & metallic gold batting gloves with Air Flow ventilation and Soft Fill side-bar protection.",
    cta: "Shop Titanium Gloves",
    href: "/product/titanium-batting-gloves",
    label: "Titanium Gloves",
    card: { p: "titanium-batting-gloves", k: "New Drop" },
    img: "/img/site/hero-4-titanium-gloves.jpg",
    imgPos: "50% 50%",
  },
];

const DURATION = 7000;

export interface HeroSliderProps {
  initialSlides?: HeroSlideData[];
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ initialSlides }) => {
  const { formatPrice } = useStore();
  const [slides, setSlides] = useState<HeroSlideData[]>(
    initialSlides && initialSlides.length > 0 ? initialSlides : SLIDES
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetch("/api/hero-slides")
      .then((r) => r.json())
      .then((data) => {
        if (data.slides && Array.isArray(data.slides) && data.slides.length > 0) {
          setSlides(data.slides);
        }
      })
      .catch(() => {});
  }, []);

  const startTimeRef = useRef<number>(Date.now());
  const touchStartXRef = useRef<number | null>(null);

  const currentSlide = slides[activeIdx] || slides[0] || SLIDES[0];

  const goToSlide = useCallback(
    (newIdx: number) => {
      setActiveIdx((newIdx + slides.length) % slides.length);
      setProgress(0);
      startTimeRef.current = Date.now();
    },
    [slides.length]
  );

  const handleNext = useCallback(() => goToSlide(activeIdx + 1), [activeIdx, goToSlide]);
  const handlePrev = useCallback(() => goToSlide(activeIdx - 1), [activeIdx, goToSlide]);

  useEffect(() => {
    let animId: number;
    const tick = () => {
      if (!isPaused) {
        const elapsed = Date.now() - startTimeRef.current;
        const currentProgress = Math.min(1, elapsed / DURATION);
        setProgress(currentProgress);
        if (currentProgress >= 1) {
          handleNext();
        }
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, handleNext]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = e.clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 50) {
      if (diff < 0) handleNext();
      else handlePrev();
    }
  };

  const renderCard = (slide: HeroSlideData) => {
    const p = getProductById(slide.card.p || "titanium-batting-pads");
    if (!p) return null;
    const imgSrc = p.image || p.images?.[0] || "/img/products/titanium-pads/01-hero-front.jpg";

    return (
      <Link href={`/product/${p.slug}`} className="pcard">
        <span className="th th-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc} alt={p.name} />
        </span>
        <span>
          <small>{slide.card.k}</small>
          <b>{p.name}</b>
          <span className="price">{formatPrice(p.price)}</span>
          <span className="go">View product →</span>
        </span>
      </Link>
    );
  };

  return (
    <div className="hero-wrap frame">
      <section
        id="hero"
        className="hero"
        aria-roledescription="carousel"
        aria-label="Featured"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          startTimeRef.current = Date.now() - progress * DURATION;
          setIsPaused(false);
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <h1 className="sr">Kricks Cricket: Match-grade batting pads and batting gloves</h1>

        {slides.map((slide, idx) => (
          <div
            key={slide.label || idx}
            className={`slide ${idx === activeIdx ? "on" : ""}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.img}
              alt={slide.kick}
              style={{ objectPosition: slide.imgPos || "center center" }}
            />
          </div>
        ))}

        <div className="scrim" aria-hidden="true" />

        <div className="hcopy" aria-live="polite">
          <span className="kick">{currentSlide.kick}</span>
          <p className="hl">
            <span className="ln">{currentSlide.hl[0]}</span>
            <span className="ln">{currentSlide.hl[1]}</span>
          </p>
          <p className="hsub">{currentSlide.sub}</p>
          <div className="hrow">
            <Link className="btn white" href={currentSlide.href}>
              <span>{currentSlide.cta}</span> <span className="ar">→</span>
            </Link>
            <Link className="btn ghost" href="/bulk-enquiry">
              Club &amp; team orders
            </Link>
          </div>
        </div>

        {renderCard(currentSlide)}

        <div className="hctrl">
          <span className="cnt">
            <b>0{activeIdx + 1}</b> / 0{slides.length}
          </span>

          <div className="bars">
            {slides.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                className={idx === activeIdx ? "on" : ""}
                aria-label={s.label}
                onClick={() => goToSlide(idx)}
              >
                <span>{s.label}</span>
                <i>
                  <b
                    style={{
                      width:
                        idx === activeIdx
                          ? `${progress * 100}%`
                          : idx < activeIdx
                          ? "100%"
                          : "0%",
                    }}
                  />
                </i>
              </button>
            ))}
          </div>

          <div className="harr">
            <button type="button" aria-label="Previous slide" onClick={handlePrev}>
              ←
            </button>
            <button type="button" aria-label="Next slide" onClick={handleNext}>
              →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
