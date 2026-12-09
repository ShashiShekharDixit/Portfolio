import { useEffect, useState, useCallback } from "react";
import { PROJECTS, EARLIER } from "../data/index.js";
import useTilt from "../hooks/useTilt.js";

function Lightbox({ shots, index, onClose, onIndex, title }) {
  const n = shots.length;
  const go = useCallback((d) => onIndex((index + d + n) % n), [index, n, onIndex]);
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") onClose(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [go, onClose]);
  const s = shots[index];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={`${title} screenshots`} onClick={onClose}>
      <div className="lb-box" onClick={(e) => e.stopPropagation()}>
        <div className="shot-bar"><i /><i /><i /><span>{title}</span><button className="lb-x" onClick={onClose} aria-label="Close">✕</button></div>
        <img src={s.src} alt={s.alt || title} />
        <div className="lb-cap">{s.note || s.alt}{n > 1 && <span> · {index + 1}/{n}</span>}</div>
        {n > 1 && <><button className="lb-nav l" onClick={() => go(-1)} aria-label="Previous">‹</button><button className="lb-nav r" onClick={() => go(1)} aria-label="Next">›</button></>}
      </div>
    </div>
  );
}

function Shots({ proj }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const shots = proj.shots || [];
  if (!shots.length) return null;
  const s = shots[i];
  return (
    <div className="shots">
      <button className="shot-frame" onClick={() => setOpen(true)} aria-label={`Open ${proj.title} screenshot`}>
        <div className="shot-bar"><i /><i /><i /><span>{proj.title}</span></div>
        <img src={s.src} alt={s.alt || proj.title} loading="lazy" />
        <em>⤢ View</em>
      </button>
      {shots.length > 1 && (
        <div className="shot-thumbs">
          {shots.map((t, n) => <button key={t.src} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Screenshot ${n + 1}`}><img src={t.src} alt="" loading="lazy" /></button>)}
        </div>
      )}
      {s.note && <div className="shot-note">{s.note}</div>}
      {open && <Lightbox shots={shots} index={i} onIndex={setI} onClose={() => setOpen(false)} title={proj.title} />}
    </div>
  );
}

function Study({ study }) {
  const [on, setOn] = useState(false);
  if (!study) return null;
  const rows = [["Problem", study.problem], ["What I built", study.built], ["Hardest part", study.hard], ["Result", study.result]];
  return (
    <div className="study">
      <button className="study-btn" aria-expanded={on} onClick={() => setOn(!on)}>{on ? "− Hide case study" : "+ Read the 30-second case study"}</button>
      {on && <dl className="study-body">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
    </div>
  );
}

function Card({ proj }) {
  const tiltRef = useTilt(5);
  const links = [proj.demo && ["↗ Live", proj.demo], proj.repo && ["⌥ Code", proj.repo]].filter(Boolean);
  return (
    <article className={`project-card tilt-card v3-card${proj.featured ? " v3-featured" : ""}`} ref={tiltRef}>
      <div className="project-num">{proj.num}</div>
      <div className="project-inner">
        <div className="v3-status"><i className={proj.status.startsWith("In dev") ? "wip" : "ok"} />{proj.status}</div>
        <Shots proj={proj} />
        <div className="project-title">{proj.title}</div>
        <p className="project-desc">{proj.desc}</p>
        <div className="project-tag-row">{proj.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="project-metrics">
          {proj.metrics.map(({ val, label }) => (
            <div key={label}><div className="project-metric-val">{val}</div><div className="project-metric-label">{label}</div></div>
          ))}
        </div>
        <Study study={proj.study} />
        {links.length > 0 && (
          <div className="project-links">
            {links.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="project-link">{l}</a>)}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="reveal">
        <div className="section-label">02 — projects</div>
        <h2 className="section-title">
          WORK THAT<br /><span className="accent">SPEAKS FOR</span><br /><span className="serif">Itself.</span>
        </h2>
        <p className="v3-sub">Real products with real constraints. Numbers shown are facts about the build, not marketing.</p>
      </div>

      <div className="v3-bento reveal">
        {PROJECTS.map((p) => <Card key={p.id} proj={p} />)}
      </div>

      <div className="v3-earlier reveal">
        <div className="v3-earlier-h">// earlier work</div>
        <div className="grid-2">
          {EARLIER.map((e) => (
            <div className="v3-mini" key={e.title}>
              <b>{e.title}</b>
              <p>{e.text}</p>
              <div className="project-tag-row">{e.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
