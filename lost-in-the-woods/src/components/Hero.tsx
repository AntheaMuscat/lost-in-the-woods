import { useState } from "react";
import { artwork, videos } from "../data/content";
import { scrollToSection } from "../lib/navigation";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import "./Hero.css";

// Fireflies drift around the lower part of the hero; positions are picked once.
const fireflies = Array.from({ length: 24 }, () => ({
  left: `${Math.random() * 100}%`,
  top: `${35 + Math.random() * 60}%`,
  animationDelay: `${-Math.random() * 14}s`,
  animationDuration: `${10 + Math.random() * 8}s`,
}));

// Where the Watcher's eyes can appear, one place at a time.
const eyeSpots = [
  { left: "8%", top: "42%" },
  { left: "88%", top: "36%" },
  { left: "16%", top: "70%" },
];

export function Hero() {
  const [trailerOpen, setTrailerOpen] = useState(false);

  // The flashlight follows the mouse. CSS uses --bx / --by for the beam and the parallax,
  // and makes the light drift by itself while the mouse is elsewhere.
  const moveLight = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--bx", `${((event.clientX - rect.left) / rect.width) * 100}%`); //horizontal position of the light beam
    event.currentTarget.style.setProperty("--by", `${((event.clientY - rect.top) / rect.height) * 100}%`); //vertical position of the light beam
  };

  return (
    <section id="home" className="hero" onPointerMove={moveLight}>
      <div className="hero-image" style={{ backgroundImage: `url(${artwork.hero})` }} />
      <div className="hero-vignette" />
      <div className="fog fog-one" />
      <div className="fog fog-two" />
      <div className="hero-dark" aria-hidden="true" />
      <div className="fireflies" aria-hidden="true">
        {fireflies.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
      {eyeSpots.map((spot, i) => (
        <div key={i} className="watcher-eyes" style={{ ...spot, animationDelay: `${i * 6}s` }} aria-hidden="true">
          <i />
          <i />
        </div>
      ))}
      <div className="hero-content">
        <p className="eyebrow">A psychological survival mystery</p>
        <img
          className="hero-title"
          src={artwork.title}
          alt="Lost in the Woods — The Forest Remembers"
        />
        <p className="tagline">Some paths are never meant to be found.</p>
        <div className="hero-rule" />
        <p className="hero-copy">
          Enter a forest where every night changes the world around you. Uncover its secrets,
          survive the unknown and find your way home.
        </p>
        <div className="hero-actions">
          <button className="primary" onClick={() => scrollToSection("world")}>
            Explore the unknown <Icon name="arrow" />
          </button>
          <button className="text-btn" onClick={() => setTrailerOpen(true)}>
            <span>
              <Icon name="play" />
            </span>
            Watch the trailer
          </button>
        </div>
      </div>
      <p className="hero-hint" aria-hidden="true">Move your light through the trees</p>
      <button className="scroll-hint" onClick={() => scrollToSection("trailer")}>
        <span>Scroll to descend</span>
        <i />
      </button>
      <div className="chapter-mark">
        01 <span /> 08
      </div>
      {trailerOpen && (
        <Modal label="Lost in the Woods trailer" onClose={() => setTrailerOpen(false)}>
          <video src={videos.trailer} poster={videos.trailerPoster} controls autoPlay playsInline />
        </Modal>
      )}
    </section>
  );
}
