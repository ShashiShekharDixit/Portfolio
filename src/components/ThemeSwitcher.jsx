import { useEffect, useRef, useState } from "react";
import { THEMES, setTheme, getCurrent } from "../theme.js";

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(getCurrent());
  const box = useRef(null);

  useEffect(() => {
    const on = (e) => setCur(e.detail);
    window.addEventListener("themechange", on);
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { window.removeEventListener("themechange", on); document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, []);

  return (
    <div className="v4-theme" ref={box}>
      <button className="v3-cmdk v4-theme-btn" aria-label="Change theme" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        <span className="v4-dots">{THEMES.find((t) => t.id === cur)?.sw.map((c) => <i key={c} style={{ background: c }} />)}</span>
      </button>
      {open && (
        <div className="v4-theme-pop" role="menu">
          {THEMES.map((t) => (
            <button key={t.id} role="menuitemradio" aria-checked={cur === t.id} className={cur === t.id ? "on" : ""}
              onClick={(e) => { setTheme(t.id, { x: e.clientX, y: e.clientY }); setOpen(false); }}>
              <span className="v4-dots">{t.sw.map((c) => <i key={c} style={{ background: c }} />)}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
