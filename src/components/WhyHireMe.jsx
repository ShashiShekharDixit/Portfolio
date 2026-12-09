import { PRACTICES } from "../data/index.js";

export default function WhyHireMe() {
  return (
    <section id="why" className="section">
      <div className="reveal">
        <div className="section-label">07 — how i build</div>
        <h2 className="section-title">
          HOW I<br /><span className="accent">WORK ON</span><br /><span className="serif">Products.</span>
        </h2>
      </div>
      <div className="grid-2 reveal" style={{ marginTop: "4rem" }}>
        {PRACTICES.map(({ index, icon, title, desc }) => (
          <div className="why-v2" key={index} data-index={index}>
            <div className="why-icon-box">{icon}</div>
            <div className="why-title-v2">{title}</div>
            <p className="why-desc-v2">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
