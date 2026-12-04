import { useEffect, type RefObject } from "react";

// Plays a (muted) video while it is on screen and pauses it once scrolled away.
// Skipped for visitors who ask their device to reduce motion.
export function useAutoplayInView(videoRef: RefObject<HTMLVideoElement | null>, onLeave?: () => void) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* autoplay blocked: the controls still work */
          });
        } else {
          video.pause();
          onLeave?.();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [videoRef, onLeave]);
}
