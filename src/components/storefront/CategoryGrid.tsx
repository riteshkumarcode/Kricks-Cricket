import React from "react";
import Link from "next/link";

export const CategoryGrid: React.FC = () => {
  return (
    <section className="sec frame" id="shop-cats" aria-labelledby="catT">
      <div className="head">
        <h2 id="catT" className="rv in">
          Shop the Kricks range
        </h2>
        <p className="rv in">
          Match-grade Titanium and Player Edition batting pads paired with Game Changer and
          Titanium split-finger gloves.
        </p>
      </div>

      <div className="cats">
        <Link className="cat rv in" href="/batting-pads">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/site/cat-pads.jpg" alt="Kricks Titanium Batting Pads" loading="lazy" />
          <div className="in">
            <div>
              <h3>Batting Pads</h3>
              <p>Titanium Black/Gold &amp; Player Edition White/Gold</p>
            </div>
            <span className="go">→</span>
          </div>
        </Link>

        <Link className="cat rv in" href="/batting-gloves">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/site/cat-gloves.jpg" alt="Kricks Game Changer Batting Gloves" loading="lazy" />
          <div className="in">
            <div>
              <h3>Batting Gloves</h3>
              <p>Game Changer &amp; Titanium Air Flow</p>
            </div>
            <span className="go">→</span>
          </div>
        </Link>

        <Link className="cat rv in" href="/product/player-edition-batting-pads">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/site/cat-player-pads.jpg" alt="Kricks Player Edition Batting Pads" loading="lazy" />
          <div className="in">
            <div>
              <h3>Player Edition</h3>
              <p>Classic white &amp; metallic gold</p>
            </div>
            <span className="go">→</span>
          </div>
        </Link>

        <Link className="cat rv in" href="/bulk-enquiry" style={{ gridColumn: "2 / 4" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/site/cat-kits.jpg" alt="Kricks Match Kit Combo" loading="lazy" />
          <div className="in">
            <div>
              <h3>Match Kits &amp; Club Orders</h3>
              <p>Matching pads and gloves for clubs, academies &amp; squads</p>
            </div>
            <span className="go">→</span>
          </div>
        </Link>
      </div>
    </section>
  );
};
