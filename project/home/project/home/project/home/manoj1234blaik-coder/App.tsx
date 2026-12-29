import React from "react";
import "./styles.css";

const projects = [
  {
    number: "01",
    title: "BRAND FILMS",
    category: "MOTION DESIGN",
    color: "purple",
    symbol: "✳",
  },
  {
    number: "02",
    title: "HIMACHAL STORIES",
    category: "FILM MAKING",
    color: "blue",
    symbol: "◈",
  },
  {
    number: "03",
    title: "VISUAL WORLDS",
    category: "3D & DESIGN",
    color: "red",
    symbol: "◉",
  },
  {
    number: "04",
    title: "CREATIVE CAMPAIGNS",
    category: "VIDEO EDITING",
    color: "lime",
    symbol: "✳",
  },
];

export default function App() {
  return (
    <main className="portfolio" id="top">
      <nav className="navbar">
        <a className="logo" href="#top">
          MANOJ<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#showreel">Home</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-cta" href="mailto:hello@example.com">
          LET'S TALK <span>↗</span>
        </a>
      </nav>

      <section className="hero" id="showreel">
        <div className="hero-content">
          <p className="eyebrow reveal reveal-1">
            <span>✦</span> CREATIVE VISUAL STORYTELLER
          </p>

          <h1 className="hero-title">
            <span className="title-line reveal reveal-2">HEY, I'M</span>
            <span className="title-line name-line reveal reveal-3">
              MANOJ<span>.</span>
            </span>
          </h1>

          <h2 className="hero-role reveal reveal-4">
            Motion Graphics Artist
            <br />
            &amp; Video Editor
          </h2>

          <p className="hero-description reveal reveal-5">
            I turn ideas into motion, visuals into stories, and creativity into
            experiences.
          </p>

          <div className="hero-actions reveal reveal-6">
            <a href="#work" className="primary-btn">
              EXPLORE MY WORK <span>↗</span>
            </a>
            <a href="#about" className="secondary-btn">
              ABOUT ME
            </a>
          </div>

          <p className="hero-meta reveal reveal-7">
            1.5+ YEARS EXPERIENCE <span>·</span> MOTION DESIGN
            <span>·</span> VIDEO EDITING
          </p>
        </div>

        <div className="hero-visual reveal reveal-5">
          <div className="character-glow" />
          <div className="character-orbit orbit-a" />
          <div className="character-orbit orbit-b" />

          <div className="hero-character-wrap">
            <img
              src="/manoj-character.png"
              alt="Manoj 3D character"
              className="hero-character"
            />
          </div>

          <span className="character-tag tag-top">✦ CREATIVE MIND</span>
          <span className="character-tag tag-bottom">MOTION / DESIGN</span>
          <span className="character-index">01 — THE CREATOR</span>
        </div>

        <a className="scroll-indicator" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="section-top reveal">
          <span>01 / ABOUT ME</span>
          <span>A LITTLE INTRODUCTION</span>
        </div>

        <div className="about-layout">
          <h2 className="section-heading reveal">
            CREATIVITY
            <br />
            IN <span>MOTION.</span>
          </h2>

          <div className="about-copy reveal">
            <p>
              I'm Manoj, a motion graphics artist and video editor passionate
              about turning ideas into engaging visual experiences.
            </p>
            <p>
              From motion design to cinematic storytelling, I enjoy
              experimenting with visuals, movement and creative ideas.
            </p>
            <a href="#contact" className="text-link">
              LET'S CONNECT ↗
            </a>
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-top reveal">
          <span>02 / SELECTED WORK</span>
          <span>A FEW THINGS I'VE CREATED</span>
        </div>

        <div className="work-heading">
          <h2 className="section-heading reveal">
            MADE TO <span>MOVE.</span>
          </h2>
          <p className="reveal">
            A collection of visual experiments, motion design and stories.
            Project videos will be added here.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((project, index) => (
            <article
              className="work-card"
              key={project.number}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className={`work-art ${project.color}`}>
                <span className="work-art-symbol">{project.symbol}</span>
                <span className="work-art-number">{project.number}</span>
                <span className="work-art-caption">PROJECT PREVIEW</span>
              </div>
              <div className="work-card-info">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="section-top reveal">
          <span>03 / CONTACT</span>
          <span>HAVE A PROJECT IN MIND?</span>
        </div>

        <h2 className="contact-heading reveal">
          LET'S MAKE
          <br />
          <span>IT MOVE.</span>
        </h2>

        <a
          className="primary-btn contact-btn reveal"
          href="mailto:hello@example.com"
        >
          LET'S TALK <span>↗</span>
        </a>
      </section>

      <footer className="footer">
        <a className="logo" href="#top">
          MANOJ<span>.</span>
        </a>
        <span>DESIGNED WITH CREATIVITY · 2026</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
