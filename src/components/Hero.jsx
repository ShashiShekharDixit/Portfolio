import { lazy, Suspense, useEffect, useState } from "react";
import { HERO_STATS } from "../data/index.js";

const HeroScene = lazy(() => import("./HeroScene.jsx"));
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Count({ to }) {
  const n = Number(to);
  const [v, setV] = useState(n);
  useEffect(() => {
    if (!Number.isFinite(n) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, t0;
    const step = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / 1400, 1);
      setV(Math.round(n * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setV(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [n]);
  return <>{Number.isFinite(n) ? v : to}</>;
}

export default function Hero() {
  return (
    <section id="hero">
      <Suspense fallback={null}><HeroScene /></Suspense>
      <div className="hero-wrap">
        <div className="hero-eyebrow">Open to full-time roles · Full-stack · AI agents</div>

        <h1 className="hero-main">
          <span className="glitch" data-text="SHASHI">SHASHI</span><br />
          <span className="lime">SHEKHAR ??</span><br />
          <span className="stroke">DIXIT</span>
        </h1>

        <div className="hero-sub-row">
          <p className="hero-desc">
            Full-stack developer building production-grade products: React and Vue
            frontends, FastAPI, Node and Spring Boot backends, and AI agent systems.
            B.Tech IT, SRMCEM Lucknow (2025).
          </p>
          <div className="hero-stats-row">
            {HERO_STATS.map(({ num, label }) => (
              <div className="stat-block" key={label}>
                <div className="stat-num"><Count to={num} /></div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-cta-row">
          <button className="btn-lime" onClick={() => scrollTo("projects")}>View_Work →</button>
          <button className="btn-outline" onClick={() => scrollTo("contact")}>Contact_Me</button>
          <span className="v3-kbd-hint">or press <kbd>Ctrl</kbd> <kbd>K</kbd></span>
        </div>
      </div>
    </section>
  );
}
