import { useState } from "react";
import { characters } from "../data/content";
import "./Characters.css";

export function Characters() {
  // On touch screens there is no hover, so a tap toggles a card's secret.
  const [revealed, setRevealed] = useState<string | null>(null);

  const moveLight = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--lx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--ly", `${event.clientY - rect.top}px`);
  };

  return (
    <section id="characters" className="characters section">
      <header className="section-head">
        <p className="eyebrow">Who waits in the woods</p>
        <h2>
          NOT EVERYONE
          <br />
          <em>IS WHAT THEY SEEM.</em>
        </h2>
        <p className="characters-intro">Shine your light on each of them. Some secrets only show in the dark.</p>
      </header>

      <div className="character-grid">
        {characters.map((c, i) => (
          <article
            key={c.id}
            className={`character ${revealed === c.id ? "revealed" : ""}`}
            tabIndex={0}
            onPointerMove={moveLight}
            onClick={() => setRevealed((current) => (current === c.id ? null : c.id))}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setRevealed((current) => (current === c.id ? null : c.id));
              }
            }}
            aria-label={`${c.name}, ${c.role}`}
          >
            <img src={c.image} alt="" style={{ objectPosition: c.position }} />
            <span className="character-light" aria-hidden="true" />
            <span className="character-shade" aria-hidden="true" />
            <span className="character-number">0{i + 1}</span>
            <div className="character-copy">
              <small>{c.role}</small>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
              <p className="character-secret">{c.secret}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
