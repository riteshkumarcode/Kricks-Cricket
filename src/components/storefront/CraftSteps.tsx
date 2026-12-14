import React from "react";

export const CraftSteps: React.FC = () => {
  return (
    <section className="sec frame craft" id="craft" aria-labelledby="craftT">
      <div className="grid">
        <div className="ph rv in">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/site/craft-workshop.jpg"
            alt="Embossed gold Kricks Cricket crowned lion-K emblem"
            loading="lazy"
          />
        </div>
        <div className="tx">
          <h2 id="craftT" className="rv in">
            Built for the crease
          </h2>
          <p className="rv in" style={{ color: "var(--muted)", maxWidth: "44ch" }}>
            Every Kricks pad and glove is engineered in five stages for impact protection,
            breathability, and effortless movement at the crease.
          </p>
          <ol>
            <li className="rv in">
              <span className="n">01</span>
              <span>
                <b>Outer Shell</b>
                <span>Wipe-clean match PU and supple leather cut for zero-drag articulation.</span>
              </span>
            </li>
            <li className="rv in">
              <span className="n">02</span>
              <span>
                <b>Impact Core</b>
                <span>7-bar cane rods, dual-density foam, and Soft Fill side-bar shields.</span>
              </span>
            </li>
            <li className="rv in">
              <span className="n">03</span>
              <span>
                <b>Ergonomic Flex</b>
                <span>3-strip knee rolls and 2-piece articulated thumbs that move with you.</span>
              </span>
            </li>
            <li className="rv in">
              <span className="n">04</span>
              <span>
                <b>Air Flow Lining</b>
                <span>Breathable mesh bolsters and toweling wristbands for long innings.</span>
              </span>
            </li>
            <li className="rv in">
              <span className="n">05</span>
              <span>
                <b>Gold Crest Finish</b>
                <span>Embossed crowned lion-K badge and metallic gold wing panels.</span>
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};
