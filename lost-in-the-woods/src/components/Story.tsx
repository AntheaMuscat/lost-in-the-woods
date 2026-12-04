import { useRef } from "react";
import { artwork } from "../data/content";
import { useFootprints } from "../hooks/useFootprints";
import { scrollToSection } from "../lib/navigation";
import { Icon } from "./Icon";
import "./Story.css";

export function Story() {
  const printsRef = useRef<HTMLDivElement>(null);
  const leaveFootprint = useFootprints(printsRef);

  return (
    <section id="story" className="story section" onPointerMove={leaveFootprint}>
      <div className="footprints" ref={printsRef} aria-hidden="true" />
      <div className="story-image reveal">
        <img
          src={artwork.story}
          alt="An explorer deciphers glowing symbols carved into an ancient tree"
        />
        <div className="image-frame" />
        <span className="coordinates">
          46° 18' 22" N<br />
          113° 51' 08" W
        </span>
      </div>
      <div className="story-copy">
        <p className="eyebrow">Chapter I — The awakening</p>
        <h2>
          EVERY FOREST
          <br />
          HAS A <em>SECRET.</em>
        </h2>
        <p className="lead">
          Mara Ellis wakes up alone after a car accident. Her phone has no signal, her memories
          are unclear, and the road she came from is gone.
        </p>
        <p>
          The forest seems endless. Strange symbols glow in the bark. A crackling radio repeats her
          name. Footprints appear behind her — her own, from nights she can't remember. And every
          time the sun goes down, the paths shift.
        </p>
        <blockquote>“The forest changes every night because you keep forgetting.”</blockquote>
        <button className="line-link" onClick={() => scrollToSection("characters")}>
          Meet who waits in the woods <Icon name="arrow" />
        </button>
      </div>
    </section>
  );
}
