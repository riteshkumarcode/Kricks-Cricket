"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { useToast } from "@/components/ui/Toast";

export const Footer: React.FC = () => {
  const { currency } = useStore();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    showToast("You’re subscribed. Watch your inbox for upcoming Kricks Cricket drops.");
    setEmail("");
  };

  return (
    <footer id="ftr" className="foot">
      <div className="frame">
        <div className="f-top">
          {/* Newsletter Column */}
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/logo/kricks-logo-gold.svg"
              alt="Kricks Cricket"
              style={{ height: "72px", width: "auto", display: "block", marginBottom: "20px" }}
            />
            <h2>Join the Kricks club</h2>
            <p>New gear drops, Titanium &amp; Player Edition restocks, and squad offers.</p>
            <form className="f-news" onSubmit={handleNewsletter}>
              <label className="sr" htmlFor="fmail">
                Email
              </label>
              <input
                id="fmail"
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn" type="submit">
                Join
              </button>
            </form>
          </div>

          {/* Shop Column */}
          <div className="f-col">
            <h3>Shop</h3>
            <ul>
              <li>
                <Link href="/batting-pads">Batting Pads</Link>
              </li>
              <li>
                <Link href="/batting-gloves">Batting Gloves</Link>
              </li>
              <li>
                <Link href="/product/titanium-batting-pads">Titanium Pads</Link>
              </li>
              <li>
                <Link href="/product/game-changer-batting-gloves">Game Changer Gloves</Link>
              </li>
            </ul>
          </div>

          {/* Help Column */}
          <div className="f-col">
            <h3>Help</h3>
            <ul>
              <li>
                <Link href="/contact">Contact us</Link>
              </li>
              <li>
                <Link href="/pages/shipping-returns">Shipping &amp; returns</Link>
              </li>
              <li>
                <Link href="/account">Track your order</Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="f-col">
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/#craft">How it&apos;s engineered</Link>
              </li>
              <li>
                <Link href="/bulk-enquiry">Clubs &amp; bulk orders</Link>
              </li>
              <li>
                <Link href="/pages/privacy">Privacy</Link>
              </li>
              <li>
                <Link href="/pages/terms">Terms</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Watermark Display Word */}
        <div className="f-word" aria-hidden="true">
          KRICKS<span>.</span>
        </div>

        {/* Legal Strip */}
        <div className="f-legal">
          <span>© 2026 Kricks Cricket. Match-grade cricket gear, shipped worldwide.</span>
          <span>Prices shown in {currency}</span>
        </div>
      </div>
    </footer>
  );
};
