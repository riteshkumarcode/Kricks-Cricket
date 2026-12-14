"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export default function BulkEnquiryPage() {
  const { formatPrice } = useStore();

  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0]?.id || "titanium-batting-pads");
  const [quantity, setQuantity] = useState(20);

  const [clubName, setClubName] = useState("");
  const [country, setCountry] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [neededByDate, setNeededByDate] = useState("");
  const [notes, setNotes] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const discountRate = quantity >= 50 ? 0.15 : quantity >= 25 ? 0.12 : 0.08;
  const discountedUnit = Math.round(selectedProduct.price * (1 - discountRate));
  const estimatedTotal = discountedUnit * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid =
      clubName.trim().length > 0 &&
      country.trim().length > 0 &&
      contactName.trim().length > 0 &&
      /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);

    if (!isValid) {
      setHasError(true);
      return;
    }

    setHasError(false);
    setIsSubmitted(true);
  };

  return (
    <section className="frame ph">
      <h1>
        Bulk enquiry<span>.</span>
      </h1>
      <p className="lead">
        Titanium and Player Edition batting pads and Game Changer batting gloves for clubs,
        academies, schools, and corporate teams.
      </p>

      {/* Kricks Gear Banner */}
      <div className="band">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/site/club-banner.jpg" alt="Kricks Cricket Titanium protective gear" />
      </div>

      {/* Left Column: Estimator & Squad Tiers */}
      <div className="side">
        <div className="est rv in" aria-live="polite">
          <h2>Estimate your order</h2>
          <label htmlFor="bm" className="sr">
            Product
          </label>
          <select
            id="bm"
            value={selectedProductId}
            onChange={(e) => setSelectedProductId(e.target.value)}
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · {p.subTitle}
              </option>
            ))}
          </select>

          <label htmlFor="bq" style={{ fontSize: "17px" }}>
            Quantity (pairs): <b id="bqv">{quantity}</b>
          </label>
          <input
            type="range"
            id="bq"
            min={10}
            max={150}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />

          <span className="big price" id="btot">
            {formatPrice(estimatedTotal)}
          </span>

          <p style={{ fontSize: "17px" }} id="bnote">
            {Math.round(discountRate * 100)}% off: <span>{formatPrice(discountedUnit)}</span> per
            pair instead of <span>{formatPrice(selectedProduct.price)}</span>.
          </p>
        </div>

        <table className="tiers rv in">
          <caption className="sr">Squad pricing</caption>
          <thead>
            <tr>
              <th scope="col">Pairs</th>
              <th scope="col">Squad saving</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>10 to 24</td>
              <td>8% off</td>
            </tr>
            <tr>
              <td>25 to 49</td>
              <td>12% off</td>
            </tr>
            <tr>
              <td>50 or more</td>
              <td>15% off</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Right Column: Enquiry Form or Confirmation */}
      {isSubmitted ? (
        <div className="thanks" role="status">
          <h2>Thanks, {clubName}</h2>
          <p style={{ fontSize: "19px" }}>
            We&apos;ve received your enquiry for {quantity} pairs. We&apos;ll send a detailed squad
            quote to {email} within two working days.
          </p>
          <Link className="btn navy" href="/" style={{ justifySelf: "start" }}>
            Back to the shop <span className="ar">→</span>
          </Link>
        </div>
      ) : (
        <form className="f" id="form" noValidate onSubmit={handleSubmit}>
          <div className="two">
            <div className="field">
              <label htmlFor="club">Club, academy or company</label>
              <input
                id="club"
                required
                autoComplete="organization"
                placeholder="Enter club or academy name"
                value={clubName}
                onChange={(e) => setClubName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="ctry">Country</label>
              <input
                id="ctry"
                required
                autoComplete="country-name"
                placeholder="Enter country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>
          </div>

          <div className="two">
            <div className="field">
              <label htmlFor="n">Your name</label>
              <input
                id="n"
                required
                autoComplete="name"
                placeholder="Enter your name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="e">Email</label>
              <input
                id="e"
                type="email"
                required
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <fieldset
            style={{
              border: 0,
              padding: 0,
              margin: 0,
              display: "grid",
              gap: "10px",
            }}
          >
            <legend
              style={{
                fontSize: "16px",
                color: "var(--muted)",
                padding: 0,
                marginBottom: "10px",
              }}
            >
              Which Kricks products do you need?
            </legend>
            <div className="checks">
              <label>
                <input type="checkbox" defaultChecked /> Titanium Batting Pads
              </label>
              <label>
                <input type="checkbox" /> Player Edition Batting Pads
              </label>
              <label>
                <input type="checkbox" /> Game Changer Batting Gloves
              </label>
              <label>
                <input type="checkbox" /> Titanium Batting Gloves
              </label>
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="d">Needed by</label>
            <input
              id="d"
              type="date"
              value={neededByDate}
              onChange={(e) => setNeededByDate(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="m">Sizes, right/left split &amp; delivery details</label>
            <textarea
              id="m"
              placeholder="Share Men's/Youth size split, right/left-handed count, and delivery location…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {hasError && (
            <p id="err" style={{ color: "#B3261E", fontSize: "17px" }}>
              Please add your club, country, name and a valid email.
            </p>
          )}

          <button className="btn" type="submit" style={{ justifySelf: "start" }}>
            Send enquiry <span className="ar">→</span>
          </button>
        </form>
      )}
    </section>
  );
}
