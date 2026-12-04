import { useEffect, type ReactNode } from "react";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import { Icon } from "./Icon";
import "./Modal.css";

type ModalProps = {
  label: string;
  onClose: () => void;
  children: ReactNode;
};

// Full-screen overlay for the gallery images and the trailer. Closes on Escape or a click outside.
export function Modal({ label, onClose, children }: ModalProps) {
  useBodyScrollLock(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <button className="modal-close" aria-label="Close" onClick={onClose}>
        <Icon name="close" />
      </button>
      <div className="modal-content" onClick={(event) => event.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
