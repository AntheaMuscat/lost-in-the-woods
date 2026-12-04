import { useRef, type RefObject } from "react";

const STEP = 48; // pixels the pointer moves between prints

// Returns a pointer-move handler that leaves fading footprints in `layerRef`, pointing the way the visitor moves.
export function useFootprints(layerRef: RefObject<HTMLElement | null>) {
  const last = useRef<{ x: number; y: number } | null>(null);
  const leftFoot = useRef(true);

  return (event: React.PointerEvent<HTMLElement>) => {
    const layer = layerRef.current;
    if (!layer || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const prev = last.current;
    if (prev && Math.hypot(x - prev.x, y - prev.y) < STEP) return;
    last.current = { x, y };
    if (!prev) return;

    const print = document.createElement("span");
    print.className = `footprint ${leftFoot.current ? "left" : "right"}`;
    print.style.left = `${x}px`;
    print.style.top = `${y}px`;
    print.style.setProperty("--angle", `${(Math.atan2(y - prev.y, x - prev.x) * 180) / Math.PI + 90}deg`);
    print.addEventListener("animationend", () => print.remove());
    layer.appendChild(print);
    leftFoot.current = !leftFoot.current;
  };
}
