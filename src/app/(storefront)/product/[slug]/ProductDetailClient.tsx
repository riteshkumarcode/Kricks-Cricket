"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CatalogProduct, PRODUCTS } from "@/lib/catalog";
import { Tile } from "@/components/ui/Tile";
import { useStore } from "@/context/StoreContext";
import { useToast } from "@/components/ui/Toast";

interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  spec: string;
  title: string;
  body: string;
}

export function ProductDetailClient({ product }: { product: CatalogProduct }) {
  const router = useRouter();
  const { currency, formatPrice, addToCart } = useStore();
  const { showToast } = useToast();

  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : ["/img/products/titanium-pads/01-hero-front.jpg"];

  const galleryLabels =
    product.imageLabels && product.imageLabels.length === galleryImages.length
      ? product.imageLabels
      : galleryImages.map((_, i) => `View ${i + 1}`);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const isPads = product.cat === "pads" || product.kind === "pads";
  const isGloves = product.cat === "gloves" || product.kind === "gloves";

  // Option selections
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({
    Size: "Men's",
    Hand: "Right-handed",
  });

  // Optional add-on: Padded carry bag
  const [carryBag, setCarryBag] = useState(false);

  // Delivery Estimator
  const [deliveryZone, setDeliveryZone] = useState<"IN" | "UK" | "AU" | "US" | "AE">("IN");
  const [pincode, setPincode] = useState("");
  const [deliveryChecked, setDeliveryChecked] = useState(false);

  // Anatomy Tab
  const [activeAnatomyZone, setActiveAnatomyZone] = useState<
    "impact" | "ergonomics" | "airflow" | "craft"
  >("impact");

  // Bundle partner (pair pads with matching gloves and vice versa)
  const bundleCandidates = PRODUCTS.filter((p) => p.id !== product.id).sort((a, b) => {
    const aComplementary = a.cat !== product.cat ? -1 : 1;
    const bComplementary = b.cat !== product.cat ? -1 : 1;
    return aComplementary - bComplementary;
  });
  const [selectedBundleIds, setSelectedBundleIds] = useState<string[]>(
    bundleCandidates.slice(0, 1).map((p) => p.id)
  );

  // Reviews (no dummy/sample reviews — real user submissions only)
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRole, setNewReviewRole] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState("");
  const [newReviewBody, setNewReviewBody] = useState("");

  // Sticky Bottom Bar
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 680);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nextImage = useCallback(() => {
    setActiveImgIdx((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const prevImage = useCallback(() => {
    setActiveImgIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (lightboxOpen) {
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, nextImage, prevImage]);

  const categoryMeta: Record<string, [string, string]> = {
    pads: ["Batting Pads", "/batting-pads"],
    gloves: ["Batting Gloves", "/batting-gloves"],
    leather: ["Leather Bats", "/batting-pads"],
    tennis: ["Tennis Bats", "/batting-gloves"],
    acc: ["Cricket Gear", "/accessories"],
  };
  const [catName, catUrl] = categoryMeta[product.cat] || ["Shop", "/"];

  const unitPrice = product.price + (carryBag ? 49900 : 0);
  const totalPrice = unitPrice * quantity;

  const specRows: [string, string][] = product.specs || [
    ["Product", product.name],
    ["Specification", product.subTitle],
    ["Protection", "Multi-density impact foam with reinforced outer shell"],
    ["Ventilation", "Breathable mesh gussets and moisture-wicking lining"],
    ["Fit Options", "Men's & Youth · Right-handed & Left-handed"],
  ];

  const relatedProducts = PRODUCTS.filter((x) => x.id !== product.id).slice(0, 3);

  const buildOptionSummary = () => {
    const bits = Object.values(selectedOptions);
    if (carryBag) bits.push("Padded Storage Sleeve");
    return bits.join(" · ");
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      opts: buildOptionSummary(),
      price: unitPrice,
      qty: quantity,
      image: galleryImages[0],
      drawingType: product.drawingType || undefined,
      color1: product.color1 || undefined,
      color2: product.color2 || undefined,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  const handleAddBundle = () => {
    handleAddToCart();
    selectedBundleIds.forEach((id) => {
      const item = PRODUCTS.find((p) => p.id === id);
      if (item) {
        addToCart({
          id: item.id,
          name: item.name,
          opts: `${selectedOptions.Size} · ${selectedOptions.Hand}`,
          price: item.price,
          qty: 1,
          image: item.image || item.images?.[0] || undefined,
          drawingType: item.drawingType || undefined,
          color1: item.color1 || undefined,
          color2: item.color2 || undefined,
        });
      }
    });
    showToast(`Added ${product.name} + ${selectedBundleIds.length} kit item(s) to cart.`);
  };

  const toggleBundleItem = (id: string) => {
    setSelectedBundleIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const bundleTotal =
    unitPrice +
    selectedBundleIds.reduce((sum, id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      return sum + (p ? p.price : 0);
    }, 0);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewTitle.trim() || !newReviewBody.trim()) return;
    const item: ReviewItem = {
      id: `r-${Date.now()}`,
      author: newReviewName.trim(),
      role: newReviewRole.trim() || "Cricketer",
      rating: newReviewRating,
      date: "Just now",
      spec: buildOptionSummary() || product.subTitle,
      title: newReviewTitle.trim(),
      body: newReviewBody.trim(),
    };
    setReviews([item, ...reviews]);
    setNewReviewName("");
    setNewReviewRole("");
    setNewReviewTitle("");
    setNewReviewBody("");
    setShowReviewForm(false);
    showToast("Thank you. Your review has been posted.");
  };

  const deliveryEstimates: Record<string, { window: string; courier: string; duty: string }> = {
    IN: {
      window: "3–5 working days",
      courier: "Tracked Domestic Air Courier (Free over ₹10,000)",
      duty: "All GST included",
    },
    UK: {
      window: "5–8 working days",
      courier: "Express International Air",
      duty: "Tracked doorstep delivery",
    },
    AU: {
      window: "6–9 working days",
      courier: "International Priority Air",
      duty: "Tracked doorstep delivery",
    },
    US: {
      window: "6–9 working days",
      courier: "International Priority Air",
      duty: "Tracked doorstep delivery",
    },
    AE: {
      window: "3–5 working days",
      courier: "Gulf Express Air",
      duty: "Fast customs clearance",
    },
  };

  const anatomyData = isPads
    ? {
        impact: {
          tag: "LAYER 01 · IMPACT DEFENCE",
          title: "7-Bar Cane & Dual-Density Foam Core",
          desc: "Traditional 7-bar vertical cane rods paired with layered high-density impact foam absorb high-velocity deliveries while keeping the leg guard remarkably light for quick singles.",
          metricLabel: "Protection Rating",
          metricValue: "Match Pro",
        },
        ergonomics: {
          tag: "LAYER 02 · ARTICULATION",
          title: "3-Strip Contoured Knee Roll & Wing",
          desc: "Three-piece articulated knee bolster flexes naturally as you stride forward or sweep, backed by a contoured 3-panel metallic gold outer wing for wrap-around shin coverage.",
          metricLabel: "Knee Flex Zones",
          metricValue: "3-Strip",
        },
        airflow: {
          tag: "LAYER 03 · COMFORT & GRIP",
          title: "Breathable Mesh Bolster & 3-Strap Lock",
          desc: "Moisture-wicking padded mesh lining sits flush against the shin without twisting, secured by three wide padded Velcro straps that stay locked through long innings.",
          metricLabel: "Securing Straps",
          metricValue: "3 Wide",
        },
        craft: {
          tag: "LAYER 04 · SIGNATURE FINISH",
          title: "Embossed Crowned Lion-K Emblem",
          desc: "Finished in wipe-clean match PU with precision double stitching, metallic gold side accents, and the signature embossed gold KRICKS CRICKET crest at the instep.",
          metricLabel: "Hardware Finish",
          metricValue: "Gold Crest",
        },
      }
    : {
        impact: {
          tag: "LAYER 01 · KNUCKLE & SIDE BAR",
          title: "Soft Fill Multi-Flex Split Protection",
          desc: "High-density dual-layer foam chambers across every split finger segment paired with a reinforced Soft Fill side-bar shield guard against rising short-pitched deliveries.",
          metricLabel: "Side Bar",
          metricValue: "Soft Fill",
        },
        ergonomics: {
          tag: "LAYER 02 · BAT FEEL",
          title: "Articulated Split-Finger & 2-Piece Thumb",
          desc: "Individually segmented finger rolls and a 2-piece articulated thumb let your hands wrap effortlessly around the bat handle for complete wrist control.",
          metricLabel: "Thumb Design",
          metricValue: "2-Piece",
        },
        airflow: {
          tag: "LAYER 03 · VENTILATION",
          title: "Air Flow Gussets & Toweling Wristband",
          desc: "Perforated finger panels and breathable mesh side gussets keep hands cool in humid match conditions, finished with a wide absorbent cotton toweling wristband.",
          metricLabel: "Ventilation",
          metricValue: "Air Flow",
        },
        craft: {
          tag: "LAYER 04 · SIGNATURE FINISH",
          title: "Premium Leather & Gold Trim",
          desc: "Crafted with supple match-grade leather palms, metallic gold piping, and the signature KRICKS CRICKET Velcro wrist tab built for season-long durability.",
          metricLabel: "Palm Grade",
          metricValue: "Premium",
        },
      };

  return (
    <>
      <section className="frame pdp">
        {/* Left Column: Sticky 5-Image Studio Gallery */}
        <div className="gal">
          <div className="main pdp-photo-stage">
            {product.badge && <span className="pdp-badge">{product.badge}</span>}
            <span className="pdp-photo-counter">
              0{activeImgIdx + 1} / 0{galleryImages.length}
            </span>

            <button
              type="button"
              className="pdp-stage-trigger"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Zoom ${product.name} — ${galleryLabels[activeImgIdx]}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={galleryImages[activeImgIdx]}
                alt={`${product.name} — ${galleryLabels[activeImgIdx]}`}
                className="pdp-main-photo"
              />
            </button>

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  className="pdp-nav-arrow prev"
                  onClick={prevImage}
                  aria-label="Previous product photo"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="pdp-nav-arrow next"
                  onClick={nextImage}
                  aria-label="Next product photo"
                >
                  →
                </button>
              </>
            )}

            <span className="pdp-zoom-hint">Click to zoom · {galleryLabels[activeImgIdx]}</span>
          </div>

          {/* 5-Image Thumbnail Strip */}
          <div className="thumbs pdp-thumbs-5">
            {galleryImages.map((src, idx) => (
              <button
                key={src}
                type="button"
                aria-pressed={activeImgIdx === idx}
                aria-label={`${galleryLabels[idx]} view`}
                onClick={() => setActiveImgIdx(idx)}
                className="pdp-thumb-btn"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${product.name} ${galleryLabels[idx]}`} loading="lazy" />
                <small className="thumb-lbl">{galleryLabels[idx]}</small>
              </button>
            ))}
          </div>

          {/* Gallery Highlights */}
          <div className="pdp-gal-meta">
            <div>
              <b>Match-Grade Build</b>
              <span>Tested against hard leather deliveries</span>
            </div>
            <div>
              <b>Authentic Kricks</b>
              <span>Embossed crowned lion-K crest</span>
            </div>
            <div>
              <b>5-Angle Inspection</b>
              <span>Actual Kricks product photography</span>
            </div>
          </div>
        </div>

        {/* Right Column: Buy Panel */}
        <div className="buy">
          <div className="pdp-top-bar">
            <p className="crumb">
              <Link href="/">Home</Link> / <Link href={catUrl}>{catName}</Link> / {product.name}
            </p>
            <a href="#reviews" className="pdp-rating-link">
              <span className="stars">★★★★★</span>
              <span>
                {reviews.length > 0
                  ? `${reviews.length} review${reviews.length === 1 ? "" : "s"}`
                  : "Write a review"}
              </span>
            </a>
          </div>

          <div>
            <h1>{product.name}</h1>
            <p className="sub soft">{product.subTitle}</p>
          </div>

          <div className="pdp-price-row">
            <div className="pr price">
              <span>{formatPrice(totalPrice)}</span>
              {product.was && <s>{formatPrice(product.was * quantity)}</s>}
            </div>
            <span className="pdp-stock-pill">
              <i className="dot" /> In stock · Ships in 2–3 working days
            </span>
          </div>

          <p style={{ fontSize: "19px", maxWidth: "48ch" }}>{product.blurb}</p>

          <div style={{ display: "grid", gap: "22px" }}>
            {/* Size Selector */}
            <div className="grp">
              <span>Size</span>
              <div className="opts" data-k="Size">
                {(isGloves ? ["Men's", "Youth"] : ["Men's", "Youth", "Junior"]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="opt"
                    aria-pressed={selectedOptions.Size === opt}
                    onClick={() => setSelectedOptions({ ...selectedOptions, Size: opt })}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Hand Selector */}
            <div className="grp">
              <span>Batting Hand</span>
              <div className="opts" data-k="Hand">
                {["Right-handed", "Left-handed"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="opt"
                    aria-pressed={selectedOptions.Hand === opt}
                    onClick={() => setSelectedOptions({ ...selectedOptions, Hand: opt })}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Add-on */}
            <div className="grp">
              <span>Optional Add-On</span>
              <label className="chk">
                <input
                  type="checkbox"
                  checked={carryBag}
                  onChange={(e) => setCarryBag(e.target.checked)}
                />
                <span>
                  <b>Add Ventilated Padded Storage Sleeve (+{formatPrice(49900)})</b>
                  <small style={{ display: "block", color: "var(--muted)", marginTop: "2px" }}>
                    Keeps your {isPads ? "pads" : "gloves"} clean, dry, and protected inside your kit bag.
                  </small>
                </span>
              </label>
            </div>
          </div>

          {/* Quantity & Dual CTA Row */}
          <div className="pdp-action-block">
            <div className="grp">
              <span>Quantity</span>
              <div className="qty">
                <button
                  type="button"
                  aria-label="One fewer"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <output>{quantity}</output>
                <button
                  type="button"
                  aria-label="One more"
                  onClick={() => setQuantity(Math.min(20, quantity + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="addrow">
              <button className="btn" type="button" onClick={handleAddToCart}>
                Add to cart · {formatPrice(totalPrice)} <span className="ar">→</span>
              </button>
              <button className="btn ink" type="button" onClick={handleBuyNow}>
                Buy it now
              </button>
            </div>
          </div>

          {/* Delivery Estimator */}
          <div className="pdp-delivery-box">
            <div className="pdp-delivery-head">
              <b>Check Dispatch &amp; Delivery Estimate</b>
              <select
                value={deliveryZone}
                onChange={(e) => {
                  setDeliveryZone(e.target.value as any);
                  setDeliveryChecked(true);
                }}
                aria-label="Select destination country"
              >
                <option value="IN">India</option>
                <option value="UK">United Kingdom</option>
                <option value="AU">Australia</option>
                <option value="US">United States</option>
                <option value="AE">UAE</option>
              </select>
            </div>

            {deliveryZone === "IN" && (
              <div className="pdp-pin-row">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                />
                <button
                  type="button"
                  className="btn ink"
                  style={{ minHeight: "42px", fontSize: "17px", padding: "0 18px" }}
                  onClick={() => setDeliveryChecked(true)}
                >
                  Check
                </button>
              </div>
            )}

            <div className="pdp-delivery-info">
              <div>
                <span>Estimated Arrival:</span>
                <b>
                  {deliveryEstimates[deliveryZone].window}
                  {pincode.length === 6 && deliveryChecked ? ` to PIN ${pincode}` : ""}
                </b>
              </div>
              <div>
                <span>Courier:</span>
                <span>{deliveryEstimates[deliveryZone].courier}</span>
              </div>
              <div>
                <span>Taxes:</span>
                <span>{deliveryEstimates[deliveryZone].duty}</span>
              </div>
            </div>
          </div>

          {/* 4-Pillar Guarantees */}
          <div className="pdp-guarantees">
            <div>
              <b>Match-Grade Impact Core</b>
              <span>Engineered for competitive hard-ball cricket.</span>
            </div>
            <div>
              <b>Quality Inspected</b>
              <span>Checked for stitching, straps, and finish before dispatch.</span>
            </div>
            <div>
              <b>14-Day Easy Exchange</b>
              <span>Hassle-free size or hand swap on unused gear.</span>
            </div>
            <div>
              <b>Tracked Worldwide Delivery</b>
              <span>Insured shipping across India and overseas.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Protective Engineering Breakdown (Dark Chalk Section) */}
      <section className="pdp-anatomy" aria-labelledby="anatT">
        <div className="frame">
          <div className="head">
            <div>
              <span className="kick">Kricks Engineering</span>
              <h2 id="anatT">Inside the {product.name}</h2>
            </div>
            <p style={{ color: "#BDBAB4" }}>
              Every layer is balanced for maximum impact absorption, natural movement at the crease, and breathable all-day comfort.
            </p>
          </div>

          <div className="pdp-anatomy-grid">
            <div className="pdp-anatomy-tabs" role="tablist">
              {(
                [
                  ["impact", isPads ? "01 · 7-Bar Cane & Foam" : "01 · Soft Fill Protection"],
                  ["ergonomics", isPads ? "02 · 3-Strip Knee Roll" : "02 · Split-Finger Flex"],
                  ["airflow", isPads ? "03 · Mesh & 3-Strap Lock" : "03 · Air Flow Gussets"],
                  ["craft", "04 · Signature Gold Finish"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeAnatomyZone === key}
                  className={activeAnatomyZone === key ? "active" : ""}
                  onClick={() => setActiveAnatomyZone(key)}
                >
                  <span>{label}</span>
                  <span className="ar">→</span>
                </button>
              ))}
            </div>

            <div className="pdp-anatomy-card" role="tabpanel">
              <span className="anat-tag">{anatomyData[activeAnatomyZone].tag}</span>
              <h3>{anatomyData[activeAnatomyZone].title}</h3>
              <p>{anatomyData[activeAnatomyZone].desc}</p>
              <div className="anat-stat">
                <span>{anatomyData[activeAnatomyZone].metricLabel}</span>
                <b>{anatomyData[activeAnatomyZone].metricValue}</b>
              </div>
            </div>

            <div className="pdp-meters">
              <h3>Performance Profile</h3>
              <div className="meter-row">
                <div className="meter-lbl">
                  <span>Impact Absorption</span>
                  <b>97 / 100</b>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "97%" }} />
                </div>
              </div>

              <div className="meter-row">
                <div className="meter-lbl">
                  <span>Lightweight Mobility</span>
                  <b>95 / 100</b>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "95%" }} />
                </div>
              </div>

              <div className="meter-row">
                <div className="meter-lbl">
                  <span>Breathability &amp; Airflow</span>
                  <b>94 / 100</b>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "94%" }} />
                </div>
              </div>

              <div className="meter-row">
                <div className="meter-lbl">
                  <span>Stitching &amp; Durability</span>
                  <b>96 / 100</b>
                </div>
                <div className="meter-track">
                  <div className="meter-fill" style={{ width: "96%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Table + What's In The Box */}
      <section className="frame spec" aria-labelledby="specT">
        <div style={{ gridColumn: "1 / 6", display: "grid", gap: "24px", alignContent: "start" }}>
          <h2 id="specT" className="rv in" style={{ gridColumn: "auto" }}>
            The details
          </h2>
          <div className="pdp-box-card">
            <h3>What&apos;s in the box</h3>
            <ul>
              <li>
                <b>01</b>
                <span>1 Pair — {product.name} ({selectedOptions.Size}, {selectedOptions.Hand})</span>
              </li>
              <li>
                <b>02</b>
                <span>Protective Kricks Cricket transit packaging</span>
              </li>
              <li>
                <b>03</b>
                <span>Care &amp; maintenance instructions</span>
              </li>
            </ul>
          </div>
        </div>

        <table id="spec" className="rv in">
          <tbody>
            {specRows.map(([label, val]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Complete Your Match Kit Bundle */}
      {bundleCandidates.length > 0 && (
        <section className="frame pdp-bundle" aria-labelledby="bundleT">
          <div className="pdp-bundle-box">
            <div className="pdp-bundle-head">
              <div>
                <span className="soft" style={{ textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "14px" }}>
                  Match-Day Kit Builder
                </span>
                <h2 id="bundleT">Pair with matching Kricks gear</h2>
              </div>
              <div className="pdp-bundle-cta">
                <div>
                  <small>Bundle total ({1 + selectedBundleIds.length} items)</small>
                  <b className="price">{formatPrice(bundleTotal)}</b>
                </div>
                <button type="button" className="btn" onClick={handleAddBundle}>
                  Add bundle to cart <span className="ar">→</span>
                </button>
              </div>
            </div>

            <div className="pdp-bundle-grid">
              {bundleCandidates.slice(0, 3).map((item) => {
                const isSelected = selectedBundleIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`pdp-bundle-item ${isSelected ? "selected" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleBundleItem(item.id)}
                    />
                    <div className="b-thumb b-thumb-photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image || item.images?.[0] || ""}
                        alt={item.name}
                        loading="lazy"
                      />
                    </div>
                    <div className="b-info">
                      <b>{item.name}</b>
                      <span>{item.subTitle}</span>
                      <span className="price">+ {formatPrice(item.price)}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Care Guide */}
      <section className="frame care" id="careSec" aria-labelledby="careT">
        <h2 id="careT" className="rv in">
          Keeping your gear match-ready
        </h2>
        <ol className="rv in">
          <li>
            Air out your {isPads ? "batting pads" : "batting gloves"} in a shaded, ventilated area after every net session or match. Avoid direct harsh sunlight or radiators.
          </li>
          <li>
            Wipe down the PU exterior with a slightly damp soft cloth to remove turf dust and red ball polish marks.
          </li>
          <li>
            Fasten Velcro straps cleanly when packing into your kit bag so hooks do not catch on mesh lining or toweling wristbands.
          </li>
        </ol>
      </section>

      {/* Customer Reviews (No Dummy Reviews) */}
      <section className="frame pdp-reviews" id="reviews" aria-labelledby="revT">
        <div className="pdp-reviews-head">
          <div>
            <h2 id="revT">Player reviews</h2>
            <p className="soft" style={{ marginTop: "8px", fontSize: "18px" }}>
              {reviews.length === 0
                ? `Have you played in the ${product.name}? Share your honest pitch report.`
                : `${reviews.length} player review${reviews.length === 1 ? "" : "s"} for ${product.name}.`}
            </p>
          </div>

          <button
            type="button"
            className="btn ink"
            onClick={() => setShowReviewForm(!showReviewForm)}
          >
            {showReviewForm ? "Close form" : "Write a review"}
          </button>
        </div>

        {showReviewForm && (
          <form className="pdp-review-form" onSubmit={handleSubmitReview}>
            <h3>Review {product.name}</h3>
            <div className="two">
              <div className="field">
                <label htmlFor="rv-name">Your name</label>
                <input
                  id="rv-name"
                  required
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>
              <div className="field">
                <label htmlFor="rv-role">Club, League or Role (Optional)</label>
                <input
                  id="rv-role"
                  value={newReviewRole}
                  onChange={(e) => setNewReviewRole(e.target.value)}
                  placeholder="e.g. Opening Batter"
                />
              </div>
            </div>

            <div className="two">
              <div className="field">
                <label htmlFor="rv-rating">Rating</label>
                <select
                  id="rv-rating"
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                >
                  <option value={5}>★★★★★ (5/5) — Exceptional</option>
                  <option value={4}>★★★★☆ (4/5) — Very Good</option>
                  <option value={3}>★★★☆☆ (3/5) — Solid</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="rv-title">Review headline</label>
                <input
                  id="rv-title"
                  required
                  value={newReviewTitle}
                  onChange={(e) => setNewReviewTitle(e.target.value)}
                  placeholder="Summary of your experience"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="rv-body">Your review</label>
              <textarea
                id="rv-body"
                required
                value={newReviewBody}
                onChange={(e) => setNewReviewBody(e.target.value)}
                placeholder="Share your thoughts on comfort, protection, and fit..."
              />
            </div>

            <button type="submit" className="btn" style={{ justifySelf: "start" }}>
              Publish review <span className="ar">→</span>
            </button>
          </form>
        )}

        {reviews.length > 0 && (
          <div className="pdp-reviews-grid">
            {reviews.map((r) => (
              <article key={r.id} className="pdp-review-card">
                <div className="r-top">
                  <span className="stars">{"★".repeat(r.rating)}</span>
                  <span className="r-date">{r.date}</span>
                </div>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
                <div className="r-spec">{r.spec}</div>
                <div className="r-foot">
                  <div>
                    <b>{r.author}</b>
                    <span>{r.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Product FAQ Accordion */}
      <section className="frame faq" aria-labelledby="pdpFaqT">
        <h2 id="pdpFaqT" className="rv in">
          Questions before you buy
        </h2>
        <div className="qs">
          <details className="rv in" open>
            <summary>How do I pick the right size and batting hand?</summary>
            <p>
              Select Men&apos;s for standard adult players (5&apos;7&quot; and above) or Youth for players under 5&apos;7&quot;. Right-handed batters wear the front-leg guard on the left leg and vice versa — simply pick your batting stance above and we ship the correct orientation.
            </p>
          </details>
          <details className="rv in">
            <summary>Are the photos on this page the actual Kricks product?</summary>
            <p>
              Yes. All 5 product angles show the exact Kricks Cricket gear you will receive, including the embossed crowned lion-K emblem, strap construction, and metallic gold trim.
            </p>
          </details>
          <details className="rv in">
            <summary>Can I exchange if the fit isn&apos;t right?</summary>
            <p>
              Unused gear in original condition can be exchanged or returned within 14 days of delivery. Reach out via our Contact page with your order number.
            </p>
          </details>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="frame rel" aria-labelledby="relT">
          <h2 id="relT" className="rv in">
            More from Kricks Cricket
          </h2>
          <div className="tiles">
            {relatedProducts.map((p) => (
              <Tile
                key={p.id}
                product={p}
                currency={currency}
                onQuickAdd={() =>
                  addToCart({
                    id: p.id,
                    name: p.name,
                    opts: "Men's · Right-handed",
                    price: p.price,
                    qty: 1,
                    image: p.image || p.images?.[0] || undefined,
                  })
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Bottom Quick-Buy Bar */}
      <div className={`pdp-sticky-bar ${showStickyBar ? "show" : ""}`} aria-hidden={!showStickyBar}>
        <div className="frame pdp-sticky-in">
          <div className="pdp-sticky-left">
            <b>{product.name}</b>
            <span>{buildOptionSummary() || product.subTitle}</span>
          </div>
          <div className="pdp-sticky-right">
            <span className="price">{formatPrice(totalPrice)}</span>
            <button type="button" className="btn" onClick={handleAddToCart}>
              Add to cart <span className="ar">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="pdp-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} fullscreen gallery`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="lb-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom view"
          >
            ✕
          </button>
          <button
            type="button"
            className="lb-arrow prev"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            aria-label="Previous image"
          >
            ←
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={galleryImages[activeImgIdx]}
            alt={`${product.name} — ${galleryLabels[activeImgIdx]}`}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="lb-arrow next"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            →
          </button>
          <div className="lb-cap" onClick={(e) => e.stopPropagation()}>
            <b>{product.name}</b> — {galleryLabels[activeImgIdx]} (0{activeImgIdx + 1} / 0{galleryImages.length})
          </div>
        </div>
      )}
    </>
  );
}
