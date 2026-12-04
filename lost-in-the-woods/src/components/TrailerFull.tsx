import { useCallback, useRef, useState } from "react";
import { videos } from "../data/content";
import { useAutoplayInView } from "../hooks/useAutoplayInView";
import { Icon } from "./Icon";
import "./TrailerFull.css";

// Full-screen official trailer straight after the hero. Plays muted on its own
// (browsers only allow silent autoplay); the button turns the sound on.
export function TrailerFull() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const mute = useCallback(() => {
    if (videoRef.current) videoRef.current.muted = true;
    setMuted(true);
  }, []);

  useAutoplayInView(videoRef, mute);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.muted) return mute();

    video.muted = false;
    video.currentTime = 0;
    void video.play();
    setMuted(false);
  };

  return (
    <section id="trailer" className="trailer-full" aria-label="Official trailer">
      <video
        ref={videoRef}
        className="trailer-full-video"
        src={videos.trailer}
        poster={videos.trailerPoster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Lost in the Woods — official trailer"
      />
      <div className="trailer-full-shade" aria-hidden="true" />

      <p className="eyebrow trailer-full-label">Official trailer</p>

      <button className={`trailer-full-sound ${muted ? "" : "on"}`} onClick={toggleSound}>
        <Icon name={muted ? "mute" : "sound"} />
        {muted ? "Sound off" : "Sound on"}
      </button>
    </section>
  );
}
