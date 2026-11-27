import { useCallback, useEffect, useRef, useState } from "react";
import { tapes } from "../data/content";
import { Icon } from "./Icon";
import "./Gameplay.css";

function clock(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function Gameplay() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const inView = useRef(false);
  const userPaused = useRef(false);

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [switching, setSwitching] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const video = tapes[active];

  const tryPlay = useCallback(() => {
    videoRef.current?.play().catch(() => {
      /* autoplay blocked: the play button still works */
    });
  }, []);

  // Autoplay while the player is on screen, pause when it leaves.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting && !userPaused.current) tryPlay();
        if (!entry.isIntersecting) videoRef.current?.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [tryPlay]);

  // Smooth progress bar while playing.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      setTime(videoRef.current?.currentTime ?? 0);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const switchVideo = (index: number) => {
    if (index === active) return;
    setSwitching(true);
    setTime(0);
    window.setTimeout(() => setSwitching(false), 450);
    setActive(index);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      tryPlay();
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const seek = (seconds: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = seconds;
    setTime(seconds);
    userPaused.current = false;
    tryPlay();
  };

  const seekFromBar = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    seek(((event.clientX - rect.left) / rect.width) * duration);
  };

  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frameRef.current?.requestFullscreen();
  };

  const progress = duration ? time / duration : 0;
  const activeChapter = video.markers.reduce((found, m, i) => (time >= m.time ? i : found), 0);

  return (
    <section id="gameplay" className="footage section">
      <header className="section-head horizontal">
        <div>
          <p className="eyebrow">See it in motion</p>
          <h2>
            WALK THE
            <br />
            <em>SHIFTING PATHS.</em>
          </h2>
        </div>
        <p>
          Watch the official trailer and the first gameplay footage.
          <br />
          Every night, the forest changes. Will you be ready?
        </p>
      </header>

      <div className="footage-layout">
        <div ref={frameRef} className={`player ${playing ? "is-playing" : ""} ${switching ? "is-switching" : ""}`}>
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            muted
            playsInline
            preload="metadata"
            aria-label={`${video.title} — Lost in the Woods`}
            onClick={togglePlay}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onLoadedData={() => {
              if (inView.current && !userPaused.current) tryPlay();
            }}
            onEnded={() => switchVideo((active + 1) % tapes.length)}
          />

          {!playing && !switching && (
            <button className="player-bigplay" onClick={togglePlay} aria-label={`Play ${video.title}`}>
              <span>
                <Icon name="play" />
              </span>
              Play {video.title}
            </button>
          )}

          <div className="player-controls">
            <button onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
              <Icon name={playing ? "pause" : "play"} />
            </button>
            <span className="player-time">
              {clock(time)} / {clock(duration)}
            </span>
            <div
              className="player-bar"
              onClick={seekFromBar}
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(time)}
            >
              <span className="player-bar-fill" style={{ width: `${progress * 100}%` }} />
              {duration > 0 &&
                video.markers.map((m) => (
                  <i key={m.time} style={{ left: `${(m.time / duration) * 100}%` }} />
                ))}
            </div>
            <button className={muted ? "" : "on"} onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
              <Icon name={muted ? "mute" : "sound"} />
            </button>
            <button onClick={fullscreen} aria-label="Fullscreen">
              <Icon name="fullscreen" />
            </button>
          </div>
        </div>

        <aside className="footage-side">
          <div className="video-picks" role="tablist" aria-label="Choose a video">
            {tapes.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={i === active}
                className={`video-pick ${i === active ? "active" : ""}`}
                onClick={() => switchVideo(i)}
              >
                <span className="video-pick-thumb">
                  <img src={t.poster} alt="" />
                  <span className="video-pick-icon">
                    <Icon name={i === active && playing ? "pause" : "play"} />
                  </span>
                </span>
                <span className="video-pick-info">
                  <small>{t.duration}</small>
                  <strong>{t.title}</strong>
                  <em>{i === active ? (playing ? "Now playing" : "Selected") : "Watch"}</em>
                </span>
              </button>
            ))}
          </div>

          <div className="chapters">
            <p className="chapters-head">
              Chapters <span>{video.title}</span>
            </p>
            <p className="chapters-note">{video.note}</p>
            <ol>
              {video.markers.map((m, i) => (
                <li key={m.time}>
                  <button className={i === activeChapter && time > 0 ? "current" : ""} onClick={() => seek(m.time)}>
                    <span>{clock(m.time)}</span>
                    {m.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}
