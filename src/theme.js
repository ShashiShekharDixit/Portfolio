export const THEMES = [
  { id: "terminal", label: "Cobalt", sw: ["#080a14", "#6096ff", "#ff5c8a"] },
  { id: "aurora",   label: "Aurora",   sw: ["#07061a", "#a78bfa", "#ff5fa2"] },
  { id: "sunset",   label: "Sunset",   sw: ["#14080c", "#fb7185", "#ff965a"] },
  { id: "mint",     label: "Mint",     sw: ["#04100d", "#3ef2b0", "#ff7a59"] },
  { id: "paper",    label: "Paper",    sw: ["#f5f2ea", "#3f6212", "#c2410c"] },
];

const KEY = "ssd-theme";
const valid = (id) => THEMES.some((t) => t.id === id);

export function getTheme() {
  try { const s = localStorage.getItem(KEY); if (valid(s)) return s; } catch { /* storage blocked */ }
  return "terminal";
}

function apply(id) {
  if (id === "terminal") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", id);
  try { localStorage.setItem(KEY, id); } catch { /* storage blocked */ }
  window.dispatchEvent(new CustomEvent("themechange", { detail: id }));
}

/* Circular reveal from the click point using the View Transitions API where available. */
export function setTheme(id, origin) {
  if (!valid(id) || id === getCurrent()) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) { apply(id); return; }
  const x = origin?.x ?? window.innerWidth / 2, y = origin?.y ?? 0;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const t = document.startViewTransition(() => apply(id));
  t.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" }
    );
  }).catch(() => {});
}

export const getCurrent = () => document.documentElement.getAttribute("data-theme") || "terminal";
export const initTheme = () => apply(getTheme());
