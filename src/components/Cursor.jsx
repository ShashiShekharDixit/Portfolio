import { useEffect, useRef } from "react";

const HOVER = "a,button,input,textarea,[role=button],.tilt-card,.project-card,.profile-item,.why-v2,.chat-sugg-v2,.skill-tab-v2,.xp-card";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const dot = dotRef.current, ring = ringRef.current;
    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0, shown = false;

    const tick = () => {
      // dot is exact; ring eases quickly (frame-rate independent)
      rx += (mx - rx) * 0.42;
      ry += (my - ry) * 0.42;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; rx = mx; ry = my; root.classList.add("has-cursor"); }
      ring.classList.toggle("hovering", !!e.target.closest?.(HOVER));
      kick();
    };
    const onDown = () => ring.classList.add("down");
    const onUp = () => ring.classList.remove("down");
    const onLeave = () => { shown = false; root.classList.remove("has-cursor"); };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef}><i /></div>
    </>
  );
}
