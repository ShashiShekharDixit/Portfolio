import { useRef, useEffect } from "react";

/** Subtle 3D tilt for mouse users only; one rAF write per frame, no layout thrash. */
export default function useTilt(intensity = 8) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0, rect = null, ex = 0, ey = 0;
    const apply = () => {
      raf = 0;
      const x = (ex - rect.left) / rect.width - 0.5, y = (ey - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${(x * intensity).toFixed(2)}deg) rotateX(${(-y * intensity).toFixed(2)}deg)`;
    };
    const onEnter = () => { rect = el.getBoundingClientRect(); };
    const onMove = (e) => { if (!rect) rect = el.getBoundingClientRect(); ex = e.clientX; ey = e.clientY; if (!raf) raf = requestAnimationFrame(apply); };
    const onLeave = () => { cancelAnimationFrame(raf); raf = 0; rect = null; el.style.transform = ""; };
    el.addEventListener("pointerenter", onEnter, { passive: true });
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerenter", onEnter); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); };
  }, [intensity]);

  return ref;
}
