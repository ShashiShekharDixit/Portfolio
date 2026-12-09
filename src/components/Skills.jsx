import { useState } from "react";
import { SKILL_GROUPS } from "../data/index.js";

export default function Skills() {
  const [active, setActive] = useState("all");
  const groups = active === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === active);
  return (
    <section id="skills" className="section">
      <div className="reveal">
        <div className="section-label">04 — skills</div>
        <h2 className="section-title">
          THE<br /><span className="accent">FULL-STACK</span><br /><span className="serif">Toolkit.</span>
        </h2>
        <p className="v3-sub">What I've used in shipped projects, grouped by layer.</p>
      </div>

      <div className="v3-filter reveal" role="tablist" aria-label="Skill groups">
        {[{ id: "all", label: "All" }, ...SKILL_GROUPS].map((g) => (
          <button key={g.id} role="tab" aria-selected={active === g.id} className={active === g.id ? "on" : ""} onClick={() => setActive(g.id)}>{g.label}</button>
        ))}
      </div>

      <div className="v3-skillgrid reveal">
        {groups.map((g) => (
          <div className="v3-skillbox" key={g.id}>
            <div className="v3-skillbox-h">{g.label}</div>
            <div className="project-tag-row">{g.items.map((i) => <span className="chip" key={i}>{i}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
