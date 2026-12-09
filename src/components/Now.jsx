import { NOW } from "../data/index.js";

export default function Now() {
  return (
    <section id="now" className="section">
      <div className="reveal">
        <div className="section-label">03 — now</div>
        <h2 className="section-title">
          WHAT I'M<br /><span className="accent">BUILDING</span><br /><span className="serif">Right now.</span>
        </h2>
        <p className="v3-sub">Last updated {NOW.updated}.</p>
      </div>
      <div className="v3-two reveal">
        <div className="v3-now-list">
          {NOW.building.map((b) => (
            <div className="v3-now" key={b.title}>
              <span className="v3-pulse" /><div><b>{b.title}</b><p>{b.text}</p></div>
            </div>
          ))}
        </div>
        <div className="v3-explore">
          <div className="v3-earlier-h">// exploring next</div>
          <ul>{NOW.exploring.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
