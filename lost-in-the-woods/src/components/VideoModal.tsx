import { useEffect } from "react";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import { Icon } from "./Icon";
import "./VideoModal.css";

type VideoModalProps = {
  src: string;
  poster?: string;
  title: string;
  onClose: () => void;
};

export function VideoModal({ src, poster, title, onClose }: VideoModalProps) {
  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="video-modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <button className="video-modal-close" aria-label="Close video" onClick={onClose}>
        <Icon name="close" />
      </button>
      <div className="video-modal-frame" onClick={(event) => event.stopPropagation()}>
        <video src={src} poster={poster} controls autoPlay playsInline />
      </div>
    </div>
  );
}
