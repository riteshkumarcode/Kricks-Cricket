"use client";

import React from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export interface MegaCategory {
  title: string;
  href: string;
  img: string;
  line: string;
}

export const MEGA_CATEGORIES: Record<string, MegaCategory> = {
  pads: {
    title: "Batting Pads",
    href: "/batting-pads",
    img: "/img/site/cat-pads.jpg",
    line: "Titanium Black/Gold & Player Edition White/Gold 7-bar leg guards.",
  },
  gloves: {
    title: "Batting Gloves",
    href: "/batting-gloves",
    img: "/img/site/cat-gloves.jpg",
    line: "Game Changer & Titanium split-finger Soft Fill gloves.",
  },
};

export interface MegaMenuProps {
  activeKey: string | null;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  activeKey,
  onMouseEnter,
  onMouseLeave,
  onClose,
}) => {
  const { formatPrice } = useStore();

  return (
    <div
      id="mega"
      aria-hidden={!activeKey}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`mega ${activeKey ? "visible opacity-100" : ""}`}
    >
      <div className="frame">
        {Object.entries(MEGA_CATEGORIES).map(([k, m]) => {
          const isCategory = k === activeKey;
          const products = PRODUCTS.filter((p) => p.cat === k);

          return (
            <div
              key={k}
              data-k={k}
              className={`mp ${isCategory ? "on" : ""}`}
            >
              {/* Left Column: Product List */}
              <div className="mp-list">
                <h3>{m.title}</h3>
                <ul>
                  {products.map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} onClick={onClose}>
                        <span>{p.name}</span>
                        <span className="price">{formatPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link className="tlink" href={m.href} onClick={onClose}>
                  Shop all {m.title.toLowerCase()} →
                </Link>
              </div>

              {/* Middle Column: Real Product Photo Tiles */}
              <div className="mp-tiles">
                {products.map((p) => (
                  <Link
                    key={p.id}
                    className="mp-t group"
                    href={`/product/${p.slug}`}
                    onClick={onClose}
                  >
                    <span className="pic has-photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image || p.images?.[0] || ""}
                        alt={p.name}
                        loading="lazy"
                        className="tile-photo"
                      />
                    </span>
                    <b className="group-hover:text-accent transition-colors">
                      {p.name}
                    </b>
                    <span className="price">{formatPrice(p.price)}</span>
                  </Link>
                ))}
              </div>

              {/* Right Column: Large Promotional Card */}
              <Link className="mp-promo" href={m.href} onClick={onClose}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.img} alt={m.title} loading="lazy" />
                <span>
                  <b>{m.title}</b>
                  <small>{m.line}</small>
                  <em>Explore →</em>
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};
