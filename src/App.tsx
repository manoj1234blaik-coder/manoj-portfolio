import React from "react";
import "./styles.css";

export default function App() {
  const [characterLoaded, setCharacterLoaded] = React.useState(false);
  const [cursor, setCursor] = React.useState({
    x: 0,
    y: 0,
    visible: false,
    hover: false,
    label: "",
  });
  const [soundEnabled, setSoundEnabled] = React.useState(false);
  const [hoveredVideo, setHoveredVideo] =
    React.useState<HTMLVideoElement | null>(null);
  const [activeMobileVideo, setActiveMobileVideo] =
    React.useState<HTMLVideoElement | null>(null);
  React.useEffect(() => {
    const videos = document.querySelectorAll<HTMLVideoElement>(
      "video.project-video"
    );

    const visibility = new Map<HTMLVideoElement, number>();

    videos.forEach((video) => {
      visibility.set(video, 0);
      video.muted = true;
    });

    const updateVideos = () => {
      videos.forEach((video) => {
        const ratio = visibility.get(video) || 0;

        if (ratio > 0) {
          video.play().catch(() => {});
        }

        const isHoverSection = Boolean(
          video.closest("#video-editing, #motion-graphics")
        );

        const isTouchDevice = window.matchMedia(
          "(hover: none), (pointer: coarse)"
        ).matches;

        const shouldPlaySound = isHoverSection
          ? isTouchDevice
            ? activeMobileVideo === video
            : soundEnabled && hoveredVideo === video
          : soundEnabled && ratio > 0.15;

        video.muted = !shouldPlaySound;
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;

          visibility.set(
            video,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );

          if (entry.isIntersecting) {
            video.play().catch(() => {});
          }
        });

        updateVideos();
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.75, 1] }
    );

    videos.forEach((video) => observer.observe(video));

    updateVideos();

    return () => observer.disconnect();
  }, [soundEnabled, hoveredVideo, activeMobileVideo]);

  React.useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
      return;
    }
    const moveCursor = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, iframe, .project-video");

      setCursor({
        x: e.clientX,
        y: e.clientY,
        visible: true,
        hover: !!interactive,
        label: target.closest(".project-video")
          ? "PLAY"
          : target.closest("a, button")
          ? "VIEW"
          : "",
      });
    };

    const hideCursor = () => setCursor((prev) => ({ ...prev, visible: false }));

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", hideCursor);
    };
  }, []);
  React.useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
  return (
    <main className="portfolio" id="top">
      <button
        className="sound-toggle"
        onClick={() => setSoundEnabled((prev) => !prev)}
        aria-label={soundEnabled ? "Turn sound off" : "Turn sound on"}
      >
        <span>{soundEnabled ? "🔊" : "🔇"}</span>
        {soundEnabled ? "SOUND ON" : "SOUND OFF"}
      </button>
      <div
        className={`custom-cursor ${cursor.hover ? "cursor-hover" : ""}`}
        style={{
          left: `${cursor.x}px`,
          top: `${cursor.y}px`,
          opacity: cursor.visible ? 1 : 0,
        }}
        aria-hidden="true"
      >
        <span className="cursor-dot"></span>
        <span className="cursor-ring"></span>
        {cursor.label && <span className="cursor-label">{cursor.label}</span>}
      </div>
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
            <span>✦</span> I CRAFT STORIES THROUGH MOTION
          </p>
          <h1 className="hero-title">
            <span className="title-line reveal reveal-2">HEY, I'M</span>
            <span className="title-line name-line reveal reveal-3">
              MANOJ<span>.</span>
            </span>
          </h1>
          <h2 className="hero-role reveal reveal-4">
            Video Editor
            <br />
            &amp; Motion Graphics Artist
          </h2>
          <p className="hero-description reveal reveal-5">
            I bring ideas to life through creative editing, motion graphics, and
            visual storytelling.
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
            VIDEO EDITING · MOTION GRAPHICS · VISUAL STORYTELLING
          </p>
        </div>

        <div className="hero-visual">
          <div className="character-glow" />
          <div className="character-orbit orbit-a" />
          <div className="character-orbit orbit-b" />
          <div
            className={`hero-character-reveal ${
              characterLoaded ? "is-visible" : ""
            }`}
          >
            <div className="hero-character-wrap">
              <img
                src="/manoj-character.png"
                alt="Manoj 3D character"
                loading="eager"
                onLoad={() => setCharacterLoaded(true)}
                className="hero-character"
              />
            </div>
          </div>
          <span className="character-tag tag-top">✦ CREATIVE MIND</span>
          <span className="character-index">01 — THE CREATOR</span>
        </div>
        <a className="scroll-indicator" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </section>
      {/* MOVING MARQUEE STRIP */}
      <div className="marquee-strip">
        <div className="marquee-track">
          <span>VIDEO EDITING</span>
          <i>●</i>
          <span>VISUAL STORYTELLING</span>
          <i>●</i>
          <span>CREATIVE WORK</span>
          <i>●</i>
          <span>MOTION DESIGN</span>
          <i>●</i>
          <span>VIDEO EDITING</span>
          <i>●</i>
          <span>VISUAL STORYTELLING</span>
          <i>●</i>
          <span>CREATIVE WORK</span>
          <i>●</i>
          <span>MOTION DESIGN</span>
          <i>●</i>
        </div>
      </div>
      <section className="about-section section-pad" id="about">
        <div className="section-top reveal">
          <span>01 / ABOUT ME</span>
          <span>A LITTLE INTRODUCTION</span>
        </div>
        <div className="about-layout">
          <h2 className="section-heading reveal">
            IDEAS INTO
            <br />
            <span>VISUALS.</span>
          </h2>
          <div className="about-copy reveal">
            <p>
              I'm Manoj, a video editor and motion graphics artist based in
              Shimla, Himachal Pradesh.
            </p>

            <p>
              Inspired by the mountains around me, I love turning ideas into
              engaging visual stories through editing, motion, and design.
            </p>
            <a href="#contact" className="text-link">
              LET'S WORK TOGETHER →
            </a>
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-top reveal">
          <span>02 / SELECTED WORK</span>
          <span>MY CREATIVE JOURNEY</span>
        </div>

        {/* PROJECT 01: ORVIS — TEXT LEFT, VIDEO RIGHT */}
        <article className="project-layout orvis-layout">
          <div className="project-copy">
            <span className="project-number reveal reveal-1">
              01 — AI WORKFORCE PLATFORM
            </span>
            <h2 className="section-heading reveal reveal-2">
              ORVIS AI.
              <br />
              <span>PRODUCT EXPLAINER.</span>
            </h2>
            <p className="project-description reveal reveal-3">
              An engaging product explainer created for Orvis AI, an all-in-one
              AI workforce platform. Through motion graphics, animation and
              visual storytelling, the film introduces the platform's
              capabilities and communicates its vision in a clear and engaging
              way.
            </p>
            <div className="project-tags reveal reveal-4">
              <span>PRODUCT EXPLAINER</span>
              <span>MOTION DESIGN</span>
              <span>VISUAL STORYTELLING</span>
            </div>
            <p className="project-software">AFTER EFFECTS · PREMIERE PRO</p>
          </div>
          <div className="project-media">
            <div className="project-video">
              <video
                className="project-video"
                src="https://res.cloudinary.com/znbmygn0/video/upload/v1798476931/orvis-video.mp4"
                controls
                muted
                playsInline
                loop
                preload="metadata"
              />
            </div>
            <div className="project-caption">
              <span>FEATURED MOTION WORK</span>
              <span>01 / 03</span>
            </div>
          </div>
        </article>

        {/* PROJECT 02: HIFAF — VIDEO LEFT, TEXT RIGHT */}
        <article className="project-layout hifaf-layout">
          <div className="project-media">
            <div className="project-video">
              <video
                className="project-video"
                src="https://res.cloudinary.com/znbmygn0/video/upload/v1798478588/what_is_hifaf.mp4"
                muted
                playsInline
                loop
                preload="metadata"
              />
            </div>
            <div className="project-caption">
              <span>HIMACHAL INTERNATIONAL FILM &amp; ART FESTIVAL</span>
              <span>02 / 03</span>
            </div>
          </div>
          <div className="project-copy">
            <span className="project-number">02 — FESTIVAL FILM</span>
            <h2 className="section-heading reveal reveal-2">
              INTRODUCING
              <br />
              <span>HIFAF.</span>
            </h2>
            <p className="project-description reveal reveal-3">
              Slow cuts and quiet storytelling introducing the Himachal
              International Film &amp; Art Festival — cinema, art, and music in
              Manali.
            </p>
            <div className="project-tags">
              <span>STORY</span>
              <span>EDITING</span>
              <span>DIRECTION</span>
            </div>
          </div>
        </article>

        {/* PROJECT 03: RENAULT — TEXT LEFT, VIDEO RIGHT. Add video URL when ready. */}
        <article className="project-layout renault-layout">
          <div className="project-copy">
            <span className="project-number">03 — BRAND FILM</span>
            <h2 className="section-heading reveal reveal-2">
              RENAULT <br />
              <span>× HIFAF.</span>
            </h2>
            <p className="project-description reveal reveal-3">
              A calm, atmospheric brand film shaped by space, sound, and the
              unhurried pulse of cinema in Manali.
            </p>
            <div className="project-tags">
              <span>BRAND FILM</span>
              <span>EDITING</span>
              <span>STORYTELLING</span>
            </div>
          </div>
          <div className="project-media">
            <div className="project-video">
              <video
                className="project-video"
                src="https://res.cloudinary.com/znbmygn0/video/upload/v1798478637/HIFAF_X_RENAULT_V03.mp4"
                muted
                playsInline
                loop
                preload="metadata"
              />
            </div>
            <div className="project-caption">
              <span>RENAULT × HIFAF '26</span>
              <span>03 / 03</span>
            </div>
          </div>
        </article>
      </section>
      <section className="project-layout hifaf-layout ai-video-layout section-pad">
        <div className="project-copy">
          <span className="project-number">04 — AI VIDEO CREATION</span>

          <h2 className="section-heading reveal reveal-2">
            LEADERSHIP.
            <br />
            <span>TEAMWORK.</span>
          </h2>

          <p className="project-description reveal reveal-3">
            A cinematic AI-generated film created for Madhya Pradesh Police,
            bringing ideas to life through AI-powered visuals and storytelling.
            Combining creative direction, visual generation and motion to craft
            an engaging cinematic experience.
          </p>

          <div className="project-tags">
            <span>AI FILMMAKING</span>
            <span>VISUAL STORYTELLING</span>
          </div>
        </div>

        <div className="project-media">
          <div className="project-video">
            <video
              className="project-video"
              src="https://res.cloudinary.com/znbmygn0/video/upload/v1798478946/MP_police_draft_1_1.mp4"
              muted
              playsInline
              loop
              preload="metadata"
            />
          </div>

          <div className="project-caption">
            <span>AI FILM — 01</span>
            <span>04 / AI CREATION</span>
          </div>
        </div>
      </section>

      {/* VIDEO EDITING — VERTICAL REELS */}
      <section className="video-editing-section section-pad" id="video-editing">
        <div className="section-top reveal">
          <span>05 / VIDEO EDITING</span>
          <span>A COLLECTION OF MY EDITS</span>
        </div>

        <div className="video-editing-heading">
          <h2 className="section-heading reveal reveal-1">
            STORIES THAT
            <br />
            <span>MOVE.</span>
          </h2>
          <p className="reveal reveal-2">
            A collection of stories shaped through creative editing, from
            environmental initiatives to mountain adventures and cultural
            experiences.
          </p>
        </div>

        <div className="reels-grid">
          {[
            {
              id: "reel-01",
              title: "REEL 01",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798479259/It_really_feels_like_Kedarnath_runs_on_something_beyond_us._Baba_Kedar_s_grace_and_the_people_w.mp4",
            },
            {
              id: "reel-02",
              title: "REEL 02",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798479262/Comp_1.mp4",
            },
            {
              id: "reel-03",
              title: "REEL 03",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798479266/On_this_Environment_Day__we_are_reminded_of_the_Panch_Tatva_Earth__Water__Fire__Air__and_Space___the_very_elements_that_make_life_possible.__Nature_doesn_t.mp4",
            },
            {
              id: "reel-04",
              title: "REEL 04",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798479254/DESCEN_1.mp4",
            },
            {
              id: "reel-05",
              title: "REEL 05",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798478992/HIFAF_Different_verticals_07_oct_V01.mp4",
            },
            {
              id: "reel-06",
              title: "REEL 06",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798479301/Music_Artist_Lineup_02.mp4",
            },
            {
              id: "reel-07",
              title: "REEL 07",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480383/burrah.mp4",
            },
            {
              id: "reel-08",
              title: "REEL 08",
              category: "VIDEO EDITING",
              videoUrl:
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798479443/HIFAF_Tickets_are_live_01.mp4",
            },
          ].map((reel, index) => (
            <article className="reel-card" key={reel.id}>
              {reel.id.startsWith("placeholder") ? (
                <div className="reel-video reel-placeholder">
                  <span>0{index + 1}</span>
                  <p>COMING SOON</p>
                </div>
              ) : (
                <div className="reel-video project-video">
                  <video
                    className="project-video"
                    src={reel.videoUrl}
                    muted
                    playsInline
                    loop
                    preload="metadata"
                    onMouseEnter={(event) =>
                      setHoveredVideo(event.currentTarget)
                    }
                    onMouseLeave={() => setHoveredVideo(null)}
                    onClick={(event) => {
                      if (
                        !window.matchMedia("(hover: none), (pointer: coarse)")
                          .matches
                      )
                        return;

                      const video = event.currentTarget;
                      const isAlreadyActive = activeMobileVideo === video;

                      document
                        .querySelectorAll<HTMLVideoElement>(
                          "video.project-video"
                        )
                        .forEach((otherVideo) => {
                          otherVideo.muted = true;
                        });

                      if (isAlreadyActive) {
                        video.muted = true;
                        setActiveMobileVideo(null);
                      } else {
                        video.muted = false;
                        setActiveMobileVideo(video);
                      }
                    }}
                  ></video>
                </div>
              )}

              <div className="reel-caption">
                <div>
                  <h3>{reel.title}</h3>
                  <p>{reel.category}</p>
                </div>
                <span>0{index + 1} / 08</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      {/* MOTION GRAPHICS — 3D REEL GALLERY */}
      <section
        className="motion-gallery-section section-pad"
        id="motion-graphics"
      >
        <div className="section-top">
          <span>06 / MOTION GRAPHICS</span>
          <span>SELECTED MOTION WORKS</span>
        </div>

        <div className="motion-gallery-heading">
          <h2 className="section-heading motion-title reveal reveal-1">
            <span className="motion-line">
              <span className="motion-word">DESIGN IN</span>
            </span>
            <br />
            <span className="motion-line">
              <span className="motion-word">MOTION.</span>
            </span>
          </h2>

          <p className="motion-description reveal reveal-2">
            A visual playground of movement, rhythm and creativity. Exploring
            ideas through motion, one frame at a time.
          </p>
        </div>

        <div className="motion-carousel">
          <div className="motion-carousel-track">
            {[...Array(20)].map((_, index) => {
              const motionVideoUrls = [
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480644/HIDA.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480736/Music_Artist_Lineup_Rabbi_shergill_09_OCT_02.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480632/motion-graphics-02.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480638/motion-graphics-01.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480740/Orvis_Product_Demo_11_Sept_01.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480607/30th_day_03.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798479046/Orvis_founder_16_Sept_01.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480594/hida_logo.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480591/DS_logo.mp4",
                "https://res.cloudinary.com/znbmygn0/video/upload/v1798480640/himja_logo.mp4",
              ];

              const cardNumber = (index % 10) + 1;

              return (
                <article
                  className="motion-reel-card"
                  key={index}
                  aria-label={`Motion work ${cardNumber}`}
                >
                  <video
                    className="project-video"
                    src={motionVideoUrls[index % 10]}
                    muted
                    playsInline
                    loop
                    preload="metadata"
                    onMouseEnter={(event) =>
                      setHoveredVideo(event.currentTarget)
                    }
                    onMouseLeave={() => setHoveredVideo(null)}
                    onClick={(event) => {
                      if (
                        !window.matchMedia("(hover: none), (pointer: coarse)")
                          .matches
                      )
                        return;

                      const video = event.currentTarget;
                      const isAlreadyActive = activeMobileVideo === video;

                      document
                        .querySelectorAll<HTMLVideoElement>(
                          "video.project-video"
                        )
                        .forEach((otherVideo) => {
                          otherVideo.muted = true;
                        });

                      if (isAlreadyActive) {
                        video.muted = true;
                        setActiveMobileVideo(null);
                      } else {
                        video.muted = false;
                        setActiveMobileVideo(video);
                      }
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </article>
              );
            })}
          </div>
        </div>

        <div className="motion-gallery-footer">
          <span>10 SELECTED MOTION PLACEHOLDERS</span>
          <span>CONTINUOUS MOTION ↔</span>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="section-top reveal">
          <span>03 / CONTACT</span>
          <span>BASED IN SHIMLA</span>
        </div>
        <h2 className="contact-heading reveal">
          GOT AN IDEA?
          <br />
          <span>LET'S MAKE IT MOVE.</span>
        </h2>
        <a
          className="primary-btn contact-btn reveal"
          href="mailto:manoj1234blaik@gmail.com"
        >
          START A PROJECT <span>↗</span>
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
