import { useState, useRef, useEffect, useCallback } from "react";
import { KB, CHAT_SUGGESTIONS } from "../data/index.js";

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9.+\s]/g, " ");

function answer(q) {
  const t = " " + norm(q) + " ";
  let best = null, score = 0;
  for (const e of KB) {
    const s = e.keys.reduce((n, k) => n + (t.includes(" " + k + " ") || t.includes(k) && k.length > 3 ? 1 : 0), 0);
    if (s > score) { best = e; score = s; }
  }
  return best ? best.a : "I only know what's on this site. Try: Forge, Cold Storage ERP, tech stack, experience, education, or how to contact Shashi.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState([{ type: "bot", text: "> Hi! I answer questions about Shashi's projects, skills and experience. (Local keyword assistant: no AI service, nothing leaves your browser.)" }]);
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [msgs, open]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const send = useCallback((override) => {
    const text = (override ?? input).trim();
    if (!text) return;
    setInput("");
    setMsgs((p) => [...p, { type: "user", text }, { type: "bot", text: "> " + answer(text) }]);
  }, [input]);

  return (
    <>
      <button id="chat-btn-v2" onClick={() => setOpen((o) => !o)} aria-label="Open assistant" aria-expanded={open}>⌘</button>
      <div id="chat-panel-v2" className={open ? "open" : ""} role="dialog" aria-label="Portfolio assistant">
        <div className="chat-head-v2">
          <div><div className="chat-head-title">SSD_ASSISTANT</div><div className="chat-head-status">● local · ask about my work</div></div>
          <button className="chat-head-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
        </div>
        <div className="chat-msgs-v2" ref={ref}>
          {msgs.map((m, i) => <div key={i} className={`chat-msg-v2 ${m.type}`}>{m.text}</div>)}
        </div>
        <div className="chat-suggs-v2">
          {CHAT_SUGGESTIONS.map((s) => <button key={s} className="chat-sugg-v2" onClick={() => send(s)}>{s}</button>)}
        </div>
        <div className="chat-input-row">
          <input className="chat-in-v2" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="> type your question..." aria-label="Question" />
          <button className="chat-send-v2" onClick={() => send()} aria-label="Send">↑</button>
        </div>
      </div>
    </>
  );
}
