
import React from "react";
import "./new-theme.css";

const galleryItems = [
  { title: "HIFAF", category: "FESTIVAL DESIGN", color: "art-one" },
  { title: "SIMHASTHA 2028", category: "CAMPAIGN", color: "art-two" },
  { title: "CENSUS OF INDIA", category: "AI VIDEO", color: "art-three" },
  { title: "HIMACHAL STORIES", category: "VISUAL STORYTELLING", color: "art-four" },
  { title: "POLICE MITRA", category: "CHARACTER DESIGN", color: "art-five" },
  { title: "APPLE CHIPS", category: "PACKAGING DESIGN", color: "art-six" },
  { title: "MOTION DESIGN", category: "MOTION GRAPHICS", color: "art-seven" },
  { title: "BRAND STORIES", category: "CREATIVE DESIGN", color: "art-eight" },
];

export default function NewApp() {
  return (
    <main className="new-portfolio">
      <nav className="new-nav">
        <a className="brand" href="#home">
          MANOJ<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </div>

        <span className="nav-index">PORTFOLIO — 2026</span>
      </nav>

      <section className="orbit-hero" id="home">
        <div className="hero-intro">
          <span className="eyebrow">
            INDEPENDENT CREATIVE ARTIST
          </span>

          <h1>
            IDEAS INTO
            <br />
            <span>EXPERIENCES.</span>
          </h1>

          <p>
            Motion graphics · Video editing · Visual storytelling
          </p>

          <a className="explore-link" href="#work">
            EXPLORE MY WORLD <span>↗</span>
          </a>
        </div>

        <div className="orbit-scene">
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />

          {/* Only this gallery will rotate */}
          <div className="orbit-gallery">
            {galleryItems.map((item, index) => (
              <div
                className={`orbit-panel ${item.color}`}
                key={item.title}
                style={
                  {
                    "--panel-index": index,
                  } as React.CSSProperties
                }
              >
                <span className="panel-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="panel-content">
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </div>
              </div>
            ))}
          </div>

          {/* Character stays separate and fixed */}
          <div className="character-wrap">
            <img
              src="/manoj-character.png"
              alt="Manoj character"
              className="hero-character"
            />
          </div>
        </div>

        <div className="hero-footer">
          <span>SCROLL TO DISCOVER ↓</span>
          <span>01 / THE CREATOR</span>
        </div>
      </section>

      <section className="new-work-section" id="work">
        <span>SELECTED CREATIVE WORK</span>
        <h2>MY VISUAL WORLD.</h2>
      </section>
    </main>
  );
}
