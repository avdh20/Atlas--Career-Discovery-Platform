import { useEffect, useRef, useState } from "react";
import { post, getProfile, skillsToString } from "../api.js";
import { PageHead } from "../components/ui.jsx";

const STARTERS = [
  "Which career suits me?",
  "Is a Masters worth it for me?",
  "What should I do in the next 30 days?",
  "How do I switch careers safely?",
  "I feel behind everyone else...",
];

export default function Mentor() {
  const profile = getProfile() || {};
  const promptProfile = {
    name: profile.name,
    degree: profile.degree,
    skills: skillsToString(profile, true),
  };
  const [messages, setMessages] = useState([
    {
      role: "mentor",
      text: `Hi ${profile.name || "there"}, I'm Atlas — your career mentor. I know your background (${profile.degree || "not set"}) and the skills you rated at onboarding, so ask me anything: career choices, certifications, projects, interviews, or just how you're feeling about the future. Nothing is a silly question here.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  async function send(text) {
    const msg = (text || input).trim();
    if (!msg || typing) return;
    setInput("");
    const history = [...messages, { role: "user", text: msg }];
    setMessages(history);
    setTyping(true);
    try {
      const res = await post("/mentor", { message: msg, history, profile: promptProfile });
      setMessages([...history, { role: "mentor", text: res.reply }]);
    } catch {
      setMessages([...history, { role: "mentor", text: "I couldn't reach the backend. Make sure it's running on port 8000, then try again." }]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <div>
      <PageHead
        title={<>AI <span className="accent-text">Mentor</span></>}
        sub="A mentor who knows your background, never judges, and is available at 3am before your exam."
      />
      <div className="card chat-box">
        <div className="chat-scroll" ref={scrollRef}>
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role === "user" ? "user" : "mentor"} fade-in`}>{m.text}</div>
          ))}
          {typing && <div className="msg mentor loader-text">Atlas is typing…</div>}
        </div>
        <div className="row" style={{ paddingTop: 8 }}>
          {STARTERS.map((s) => (
            <button key={s} className="btn ghost sm" onClick={() => send(s)} disabled={typing}>{s}</button>
          ))}
        </div>
        <div className="chat-input-row">
          <input
            className="input"
            placeholder="Ask your mentor anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button className="btn" onClick={() => send()} disabled={typing || !input.trim()}>Send</button>
        </div>
      </div>
    </div>
  );
}
