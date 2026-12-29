import "./styles.css";

export default function App() {
  return (
    <main className="portfolio">
      <nav className="navbar">
        <div className="logo">
          MANOJ<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#showreel">Showreel</a>
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="menu-btn">Let's Talk ↗</button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">✦ CREATIVE VISUAL STORYTELLER</p>

          <h1>
            HEY, I'M
            <br />
            <span>MANOJ.</span>
          </h1>

          <h2>Motion Graphics Artist & Video Editor</h2>

          <p className="description">
            I turn ideas into motion, visuals into stories, and creativity into
            experiences.
          </p>

          <div className="hero-buttons">
            <a href="#work" className="primary-btn">
              Explore My Work ↗
            </a>
            <a href="#about" className="secondary-btn">
              About Me
            </a>
          </div>

          <p className="experience">
            1.5+ YEARS EXPERIENCE · MOTION DESIGN · VIDEO EDITING
          </p>
        </div>

        <div className="character-area">
          <div className="glow"></div>
          <div className="character-placeholder">YOUR 3D CHARACTER</div>
          <span className="floating-tag">✦ CREATIVE MIND</span>
          <span className="floating-circle">3D</span>
        </div>

        <div className="scroll-text">SCROLL TO EXPLORE ↓</div>
      </section>
    </main>
  );
}
