import { PROFILES } from "../data/index.js";

export default function CodingProfiles() {
  return (
    <section id="coding" className="section">
      <div className="reveal">
        <div className="section-label">06 — find me online</div>
        <h2 className="section-title">
          PROFILES &<br /><span className="accent">PRACTICE</span><br /><span className="serif">Grounds.</span>
        </h2>
      </div>
      <div className="reveal" style={{ marginTop: "4rem" }}>
        <div className="profile-grid">
          {PROFILES.map(({ emoji, platform, sub, href }) => (
            <a className="profile-item v3-profile" key={platform} href={href} target="_blank" rel="noreferrer">
              <span className="profile-emoji">{emoji}</span>
              <div className="profile-platform">{platform}</div>
              <div className="profile-sub">{sub}</div>
              <div className="profile-badge-pill">Open ↗</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
