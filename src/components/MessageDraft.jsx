import { useState } from "react";
import { SITE } from "../data/index.js";

/* Template-based drafter: fills a short outreach note from the role/company you type.
   It runs entirely in the browser; there is no AI call behind it. */
export default function MessageDraft() {
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [out, setOut] = useState("");
  const [copied, setCopied] = useState(false);

  const make = () => {
    if (!role.trim() || !company.trim()) { setOut("> enter both a role and a company first."); return; }
    setOut(
`Hi ${company.trim()} team,

I'm Shashi Shekhar Dixit, a full-stack developer (B.Tech IT) applying for the ${role.trim()} role. Recently I built Forge, a multi-user AI agent platform with FastAPI and React, and I'm building a cold-storage ERP; earlier I shipped a GST finance app and a construction marketplace.

My CV is attached and my work is at ${SITE.links.github}. I'd value a short conversation about how I could help ${company.trim()}.

Thanks,
Shashi · ${SITE.email}`);
    setCopied(false);
  };
  const copy = async () => { try { await navigator.clipboard.writeText(out); setCopied(true); } catch { /* clipboard unavailable */ } };

  return (
    <section id="resume" className="section">
      <div className="reveal">
        <div className="section-label">08 — for recruiters</div>
        <h2 className="section-title">
          QUICK<br /><span className="accent">OUTREACH</span><br /><span className="serif">Draft.</span>
        </h2>
        <p className="v3-sub">Type a role and company to get a ready-to-edit note you can send me, or use it as a template for your own team.</p>
      </div>
      <div className="gen-wrap reveal">
        <div className="gen-form">
          <input className="gen-input" placeholder="Role, e.g. Full-Stack Developer" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role" />
          <input className="gen-input" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} aria-label="Company" />
          <button className="gen-btn" onClick={make}>Draft →</button>
        </div>
        <pre className={`gen-output${out ? " show" : ""}`} style={{ whiteSpace: "pre-wrap" }}>{out}</pre>
        {out.startsWith("Hi") && <button className="v3-copy" onClick={copy}>{copied ? "Copied ✓" : "Copy text"}</button>}
      </div>
    </section>
  );
}
