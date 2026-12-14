"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Choosing pads or gloves");
  const [orderNumber, setOrderNumber] = useState("");
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid =
      name.trim().length > 0 &&
      /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) &&
      message.trim().length > 0;

    if (!isValid) {
      setHasError(true);
      return;
    }

    setHasError(false);
    setIsSubmitted(true);
  };

  const firstName = name.trim().split(" ")[0];

  const faqs = [
    {
      q: "Do you ship outside India?",
      a: "Yes. We ship across India and internationally to the UK, Australia, New Zealand, the UAE, South Africa, the USA, Canada, and more. Shipping options are shown at checkout before you pay.",
    },
    {
      q: "How long does delivery take?",
      a: "Orders are inspected and dispatched within 2–3 working days. Delivery typically takes 3–5 working days in India and 5–9 working days internationally.",
    },
    {
      q: "Can I exchange pads or gloves if the size doesn't fit?",
      a: "Unused gear in original condition can be exchanged or returned within 14 days of delivery. Write to us with your order number and we will arrange a smooth exchange.",
    },
    {
      q: "Do you supply matching kits for clubs and academies?",
      a: "Yes. We offer tiered squad pricing on 10+ sets of Titanium and Player Edition batting pads and batting gloves. Use our Bulk Enquiry page for a custom squad quote.",
    },
  ];

  return (
    <>
      <section className="frame ph">
        <h1>
          Contact us<span>.</span>
        </h1>
        <p className="lead">
          Questions about sizing, right- or left-handed orientation, an order, or squad kits? Write
          to us directly and our team will reply promptly.
        </p>

        {/* Kricks Gear Banner */}
        <div className="band">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/site/hero-2-player-edition.jpg"
            alt="Kricks Cricket Player Edition batting pads"
          />
        </div>

        {/* Left Information Blocks (No dummy phone/address) */}
        <div className="side">
          <div className="blk rv in">
            <h2>Direct Support</h2>
            <p>
              Use the form opposite for sizing advice, order tracking, exchanges, or product
              questions. Every message goes straight to our team.
            </p>
          </div>
          <div className="blk rv in">
            <h2>Response Time</h2>
            <p>We reply to all enquiries within one working day, Monday to Saturday.</p>
          </div>
          <div className="blk rv in">
            <h2>Clubs &amp; Academies</h2>
            <p>
              Ordering 10 or more pairs of pads or gloves?{" "}
              <Link href="/bulk-enquiry">Request a squad quote →</Link>
            </p>
          </div>
        </div>

        {/* Right Form or Thank You State */}
        {isSubmitted ? (
          <div className="thanks" role="status">
            <h2>Thanks, {firstName}</h2>
            <p style={{ fontSize: "19px" }}>
              Your message has been received. We&apos;ll reply to {email} within one working day.
            </p>
            <Link
              className="btn navy"
              href="/batting-pads"
              style={{ justifySelf: "start" }}
            >
              Keep browsing <span className="ar">→</span>
            </Link>
          </div>
        ) : (
          <form className="f" id="form" noValidate onSubmit={handleSubmit}>
            <div className="two">
              <div className="field">
                <label htmlFor="n">Your name</label>
                <input
                  id="n"
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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

            <div className="field">
              <label htmlFor="t">What is it about?</label>
              <select
                id="t"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option>Choosing pads or gloves</option>
                <option>An order I&apos;ve placed</option>
                <option>Size exchange or return</option>
                <option>Club &amp; bulk squad order</option>
                <option>Something else</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="o">Order number (if you have one)</label>
              <input
                id="o"
                autoComplete="off"
                placeholder="Optional"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="m">Message</label>
              <textarea
                id="m"
                required
                placeholder="Tell us how we can help..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {hasError && (
              <p id="err" style={{ color: "#B3261E", fontSize: "17px" }}>
                Please add your name, a valid email and a message.
              </p>
            )}

            <button className="btn" type="submit" style={{ justifySelf: "start" }}>
              Send message <span className="ar">→</span>
            </button>
          </form>
        )}
      </section>

      {/* Common Questions Accordion */}
      <section className="frame faq" aria-labelledby="faqT">
        <h2 id="faqT" className="rv in">
          Common questions
        </h2>
        <div className="qs">
          {faqs.map((faq) => (
            <details key={faq.q} className="rv in">
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
