import React from "react";
import Link from "next/link";

export const ClubCTA: React.FC = () => {
  return (
    <section className="club" aria-labelledby="clubT">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/site/club-banner.jpg" alt="Kricks Cricket Titanium protective gear" loading="lazy" />
      <div className="frame">
        <div className="txt">
          <h2 id="clubT" className="rv in">
            Kit out your squad
          </h2>
          <p className="rv in">
            Equip your club, academy, or corporate XI with matching Titanium and Player Edition
            batting pads and gloves. Tiered squad pricing from ten sets.
          </p>
          <Link
            className="btn white rv in"
            href="/bulk-enquiry"
            style={{ justifySelf: "start" }}
          >
            Start a bulk enquiry <span className="ar">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
