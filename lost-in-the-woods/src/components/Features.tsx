import { useRef } from "react";
import { features, videos } from "../data/content";
import { useAutoplayInView } from "../hooks/useAutoplayInView";
import { Icon } from "./Icon";
import "./Features.css";

export function Features() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useAutoplayInView(videoRef);

  return (
    <section id="features" className="features section">
      <header className="section-head">
        <p className="eyebrow">Survive the changing dark</p>
        <h2>
          TRUST NOTHING.
          <br />
          <em>QUESTION EVERYTHING.</em>
        </h2>
      </header>
      <div className="features-body">
        <div className="features-video">
          <video
            ref={videoRef}
            src={videos.gameplay}
            poster={videos.gameplayPoster}
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label="Gameplay footage — Lost in the Woods"
          />
          <p>Gameplay footage — recovered from a camera left on the cabin porch. Still recording.</p>
        </div>
        <div className="feature-list">
          {features.map((feature) => (
            <article key={feature.number} className="feature">
              <div className="feature-icon">
                <Icon name={feature.icon} />
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
