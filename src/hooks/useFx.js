import { useEffect } from "react";

/* Two delegated pointer effects, no per-element listeners:
   1) spotlight: cards get --mx/--my so a radial highlight follows the cursor
   2) magnetic: buttons lean a few pixels toward the pointer
   Both are skipped for touch input and for users who prefer reduced motion. */
const SPOT = ".project-card,.v3-skillbox,.v3-mini,.why-v2,.profile-item,.v3-fact,.v3-now,.gen-wrap,.contact-block";
const MAG = ".btn-lime,.btn-outline,.nav-hire,.contact-link-btn,.v3-cmdk";

export default function useFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    let raf = 0, last = null;
    const move = (e) => {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const t = last.target;
        if (!(t instanceof Element)) return;
        const s = t.closest(SPOT);
        if (s) {
          const r = s.getBoundingClientRect();
          s.style.setProperty("--mx", `${last.clientX - r.left}px`);
          s.style.setProperty("--my", `${last.clientY - r.top}px`);
        }
        const m = t.closest(MAG);
        if (m) {
          const r = m.getBoundingClientRect();
          const dx = (last.clientX - (r.left + r.width / 2)) / r.width, dy = (last.clientY - (r.top + r.height / 2)) / r.height;
          m.style.transform = `translate(${(dx * 10).toFixed(1)}px, ${(dy * 8).toFixed(1)}px)`;
        }
      });
    };
    const out = (e) => { const m = e.target instanceof Element && e.target.closest(MAG); if (m && !m.contains(e.relatedTarget)) m.style.transform = ""; };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out, { passive: true });
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); cancelAnimationFrame(raf); };
  }, []);
}
