import { useEffect, useMemo, useRef, useState } from "react";
import { COMMANDS } from "../data/index.js";
import { setTheme } from "../theme.js";

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef(null);
  useEffect(() => { if (open) { setQ(""); setIdx(0); setTimeout(() => input.current?.focus(), 0); } }, [open]);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? COMMANDS.filter((c) => (c.label + " " + c.hint).toLowerCase().includes(t)) : COMMANDS;
  }, [q]);
  useEffect(() => setIdx(0), [q]);
  if (!open) return null;

  const run = (c) => {
    if (!c) return;
    onClose();
    if (c.theme) setTheme(c.theme, { x: window.innerWidth / 2, y: window.innerHeight * 0.3 });
    else if (c.target) document.getElementById(c.target)?.scrollIntoView({ behavior: "smooth" });
    else if (c.copy) navigator.clipboard?.writeText(c.copy).catch(() => {});
    else if (c.href) {
      const a = document.createElement("a");
      a.href = c.href;
      if (c.download) a.download = "";
      else if (c.href.startsWith("http")) { a.target = "_blank"; a.rel = "noreferrer"; }
      document.body.appendChild(a); a.click(); a.remove();
    }
  };

  return (
    <div className="v3-pal-bg" onMouseDown={onClose}>
      <div className="v3-pal" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          else if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
          else if (e.key === "Enter") { e.preventDefault(); run(list[idx]); }
        }}>
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="> jump to a section, download CV, open GitHub…" aria-label="Search commands" />
        <div className="v3-pal-list">
          {list.length === 0 && <div className="v3-pal-empty">no match</div>}
          {list.map((c, i) => (
            <button key={c.id} className={i === idx ? "on" : ""} onMouseEnter={() => setIdx(i)} onClick={() => run(c)}>
              <span>{c.label}</span><small>{c.hint}</small>
            </button>
          ))}
        </div>
        <div className="v3-pal-foot"><span>↑↓ move</span><span>↵ run</span><span>esc close</span></div>
      </div>
    </div>
  );
}
