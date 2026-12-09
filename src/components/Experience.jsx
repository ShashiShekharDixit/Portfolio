import { EXPERIENCES } from "../data/index.js";

// "Dec 2023 – Apr 2024" -> { main: "Dec 2023", to: "Apr 2024" }
const split = (y) => {
  const [from, to] = y.split(/\s*[–-]\s*/);
  return { from, to };
};

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="reveal">
        <div className="section-label">05 — experience</div>
        <h2 className="section-title">
          WHERE I<br /><span className="accent">LEARNED</span><br /><span className="serif">On the job.</span>
        </h2>
      </div>
      <div className="xp">
        {EXPERIENCES.map((exp) => {
          const { from, to } = split(exp.year);
          return (
            <div className="xp-item reveal" key={exp.role}>
              <div className="xp-when">
                <b>{from}</b>
                {to && <span>→ {to}</span>}
              </div>
              <div className="xp-rail"><div className="xp-dot" /></div>
              <div className="xp-card">
                <span className="xp-date-inline">{exp.year}</span>
                <div className="xp-role">{exp.role}</div>
                <div className="xp-company">{exp.company}</div>
                <ul className="v3-points">{exp.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="xp-chips">
                  {exp.tags.map((t) => <span key={t} className={`chip${exp.color === "orange" ? " orange" : ""}`}>{t}</span>)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
