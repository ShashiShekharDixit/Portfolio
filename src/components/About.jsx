import TerminalBlock from "./TerminalBlock.jsx";
import { HIGHLIGHTS } from "../data/index.js";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="reveal">
        <div className="section-label">01 — about</div>
        <h2 className="section-title">
          NOT JUST<br /><span className="accent">ANOTHER</span><br /><span className="serif">Developer.</span>
        </h2>
      </div>

      <div className="v3-two reveal">
        <div>
          <p className="v3-p v3-p-lead">
            I'm <b>Shashi Shekhar Dixit</b>, a full-stack developer from Lucknow with a
            B.Tech in Information Technology. I build whole products: the interface, the API,
            the database and the deployment.
          </p>
          <p className="v3-p">
            Recent work: <b>Forge</b>, a multi-user AI agent platform with streaming, RAG and
            row-level security, and a <b>Cold Storage ERP</b> for Indian potato cold stores.
            Earlier: a GST finance platform and a construction marketplace.
          </p>
          <p className="v3-p">
            I care about the unglamorous parts: tests, security, health checks, and code
            someone else can run. I started in web development at My CTO Innovations,
            went freelance in 2025, and kept widening the stack from there.
          </p>

          <div className="v3-facts">
            {HIGHLIGHTS.map(({ icon, label, val }) => (
              <div className="v3-fact" key={label}>
                <div className="v3-fact-ic">{icon}</div>
                <div className="v3-fact-lb">{label}</div>
                <div className="v3-fact-val">{val}</div>
              </div>
            ))}
          </div>
        </div>
        <div><TerminalBlock /></div>
      </div>
    </section>
  );
}
