"use client";

import React, { useState } from "react";
import Link from "next/link";
import { OrderRecord } from "@/lib/orders";
import { formatMoney } from "@/lib/tokens";

export default function CustomerAccountPage() {
  const [email, setEmail] = useState("");
  const [searchedEmail, setSearchedEmail] = useState("");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoading(true);
    setSearchedEmail(email.trim());
    try {
      const res = await fetch(`/api/account/orders?email=${encodeURIComponent(email.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
      }
    } catch {
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="frame" id="account-view" style={{ paddingBlock: "64px 96px" }}>
      <div style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "clamp(36px, 4vw, 54px)", textTransform: "uppercase" }}>
          Track Your Order<span style={{ color: "var(--accent)" }}>.</span>
        </h1>
        <p style={{ fontSize: "19px", color: "var(--muted)", marginTop: "8px" }}>
          Enter the email address used at checkout to view your orders and tax invoices.
        </p>
      </div>

      <form
        onSubmit={handleLookup}
        style={{ display: "flex", gap: "12px", maxWidth: "560px", marginBottom: "48px", flexWrap: "wrap" }}
      >
        <div className="field" style={{ flex: 1, minWidth: "240px" }}>
          <label htmlFor="acct-email" className="sr">
            Order Email Address
          </label>
          <input
            id="acct-email"
            type="email"
            required
            placeholder="Enter your order email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button type="submit" className="btn" disabled={isLoading}>
          {isLoading ? "Searching…" : "Find Orders"} <span className="ar">→</span>
        </button>
      </form>

      {searchedEmail && (
        <div>
          <h2 style={{ fontSize: "24px", marginBottom: "20px", textTransform: "uppercase" }}>
            Orders for {searchedEmail} ({orders.length})
          </h2>

          {orders.length === 0 ? (
            <div style={{ background: "var(--surface)", padding: "40px", textAlign: "center" }}>
              <p style={{ fontSize: "18px", color: "var(--muted)", marginBottom: "20px" }}>
                No orders found under {searchedEmail}.
              </p>
              <Link href="/batting-pads" className="btn">
                Shop Kricks Cricket Gear <span className="ar">→</span>
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "16px" }}>
              {orders.map((o) => (
                <div
                  key={o.id}
                  style={{
                    background: "var(--surface)",
                    padding: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
                      <b style={{ fontSize: "18px" }}>#{o.orderNumber}</b>
                      <span
                        style={{
                          background: o.paymentStatus === "PAID" ? "#E8F5E9" : "#FFF3E0",
                          color: o.paymentStatus === "PAID" ? "#2E7D32" : "#E65100",
                          padding: "2px 8px",
                          fontSize: "12px",
                          fontWeight: "bold",
                        }}
                      >
                        {o.status.replace("_", " ")}
                      </span>
                    </div>
                    <span style={{ fontSize: "14px", color: "var(--muted)" }}>
                      Placed on {new Date(o.createdAt).toLocaleDateString()} · {o.items.length}{" "}
                      {o.items.length === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <span className="price" style={{ fontSize: "18px", fontWeight: "bold" }}>
                      {formatMoney(o.grandTotal, o.currency)}
                    </span>
                    <Link
                      href={`/order-success/${o.orderNumber}`}
                      className="btn ink"
                      style={{ minHeight: "40px", fontSize: "15px", padding: "0 16px" }}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
