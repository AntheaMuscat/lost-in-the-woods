import { useEffect, useRef, useState } from "react";
import { artwork } from "../data/content";
import { Icon } from "./Icon";
import "./World.css";

// Each location sits somewhere different by day and by night: the forest rearranges itself.
const locations = [
  { name: "The Forgotten Woods", day: [16, 72], night: [64, 18] },
  { name: "The Abandoned Village", day: [40, 30], night: [14, 60] },
  { name: "The Silent Lake", day: [66, 64], night: [44, 82] },
  { name: "Heart of the Forest", day: [86, 22], night: [88, 40] },
] as const;

const pathFor = (night: boolean) =>
  locations
    .map((l, i) => {
      const [x, y] = night ? l.night : l.day;
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

export function World() {
  const [night, setNight] = useState(false);
  const [auto, setAuto] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  // While on screen, night falls and lifts by itself until the visitor takes over.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !auto) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (entry.isIntersecting) timer = window.setInterval(() => setNight((n) => !n), 5000);
      },
      { threshold: 0.4 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [auto]);

  const toggle = () => {
    setAuto(false);
    setNight((n) => !n);
  };

  return (
    <section id="world" ref={sectionRef} className={`world ${night ? "is-night" : ""}`}>
      <img src={artwork.world} alt="The ancient heart of the forest beneath a colossal tree" />
      <div className="world-overlay" />
      <div className="world-moon" aria-hidden="true" />

      <div className="world-content section">
        <p className="eyebrow">Beyond the marked trail</p>
        <h2>
          THE FOREST
          <br />
          <em>REMEMBERS.</em>
        </h2>
        <p>
          Explore a handcrafted wilderness shaped by your choices. The cabin, the village, the silent
          lake—each place holds a truth the woods tried to swallow. And every night, they move.
        </p>

        <button className="cycle-toggle" onClick={toggle} aria-pressed={night}>
          <span className="cycle-track">
            <span className="cycle-thumb">
              <Icon name={night ? "moon" : "sun"} />
            </span>
          </span>
          <span className="cycle-label">
            <small>{night ? "Night 03 · The paths have moved" : "Day 03 · The trail looks safe"}</small>
            {night ? "Let the sun rise" : "Let night fall"}
          </span>
        </button>

        <ol className="world-legend" aria-hidden="true">
          {locations.map((l, i) => (
            <li key={l.name}>
              <span>0{i + 1}</span>
              {l.name}
            </li>
          ))}
        </ol>

        <div className="world-stats">
          <div>
            <strong>17</strong>
            <span>Hidden locations</span>
          </div>
          <div>
            <strong>04</strong>
            <span>Possible endings</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Ways to get lost</span>
          </div>
        </div>
      </div>

      <div className="world-map" aria-label="Map of the forest's main locations">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="world-path" style={{ d: `path("${pathFor(night)}")` } as React.CSSProperties} d={pathFor(night)} />
        </svg>
        {locations.map((l, i) => {
          const [x, y] = night ? l.night : l.day;
          return (
            <div
              key={l.name}
              className={`world-pin ${x > 70 ? "label-left" : ""}`}
              style={{ left: `${x}%`, top: `${y}%`, transitionDelay: `${i * 0.12}s` }}
            >
              <i />
              <span>
                <small>0{i + 1}</small>
                {l.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
