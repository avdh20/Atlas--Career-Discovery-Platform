import { useState } from "react";
import { Link } from "react-router-dom";
import { post } from "../api.js";
import { Loader, PageHead, ErrorNote, Icon } from "../components/ui.jsx";

const QUESTIONS = [
  { q: "When facing a hard problem, you prefer to...", opts: ["Break it into logical steps", "Brainstorm creative angles", "Ask people and discuss", "Research until you understand it deeply"] },
  { q: "Your ideal workday involves...", opts: ["Building things", "Designing things", "Talking to people", "Analysing information"] },
  { q: "How do you feel about working with computers all day?", opts: ["Love it", "It's a useful tool", "Prefer working with people", "Prefer hands-on work"] },
  { q: "Numbers and math are...", opts: ["My happy place", "Fine in small doses", "Not my thing", "Useful when they mean something real"] },
  { q: "Would you enjoy presenting to a room of strangers?", opts: ["Yes, energising", "Occasionally is fine", "Only if I must", "I'd rather write it down"] },
  { q: "Pick the project you'd rather do:", opts: ["Organise a college event", "Redesign an ugly poster or app", "Analyse a month of sales data", "Write an article people share"] },
  { q: "How much routine can you handle?", opts: ["I like structure", "Mix of both", "I need variety", "Total freedom or nothing"] },
  { q: "What matters most in a career?", opts: ["High salary", "Creative freedom", "Helping people", "Solving hard problems"] },
];

export default function Quiz() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const answered = Object.keys(answers).length;

  async function submit() {
    setLoading(true);
    setError(false);
    try {
      const payload = QUESTIONS.map((item, i) => ({ question: item.q, answer: answers[i] }));
      setResult(await post("/quiz", { answers: payload }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loader text="Matching your answers against hundreds of careers..." />;

  if (result) {
    return (
      <div>
        <PageHead title={<>Your <span className="accent-text">matches</span></>} sub="Based on how you think — not just what you studied." />
        <div className="stagger">
          {result.matches?.map((m, i) => (
            <div key={m.career} className="card hoverable" style={{ marginBottom: 16 }}>
              <div className="spread">
                <strong style={{ fontSize: 17 }}>{i === 0 ? "Best match: " : ""}{m.career}</strong>
                <span className="stat-num">{m.match_percent}%</span>
              </div>
              <div className="bar-track mt-1">
                <div className="bar-fill" style={{ width: `${m.match_percent}%` }} />
              </div>
              <p className="muted small mt-2" style={{ lineHeight: 1.6 }}>{m.why}</p>
              <p className="small mt-1"><strong>First step:</strong> {m.first_step}</p>
              <Link to={`/explorer?career=${encodeURIComponent(m.career)}`}>
                <button className="btn ghost sm mt-2">Explore this career <Icon name="arrow" size={14} /></button>
              </Link>
            </div>
          ))}
        </div>
        <button className="btn ghost mt-2" onClick={() => { setResult(null); setAnswers({}); }}>
          <Icon name="refresh" size={15} /> Retake quiz
        </button>
      </div>
    );
  }

  return (
    <div>
      <PageHead
        title={<>Career Match <span className="accent-text">Quiz</span></>}
        sub="8 questions about how you think. AI matches you to careers that fit your personality — from any field, not just tech."
      />
      <div className="card" style={{ marginBottom: 20, padding: "14px 22px" }}>
        <div className="spread small">
          <span className="muted">Progress</span>
          <strong>{answered}/{QUESTIONS.length}</strong>
        </div>
        <div className="bar-track mt-1">
          <div className="bar-fill" style={{ width: `${(answered / QUESTIONS.length) * 100}%` }} />
        </div>
      </div>
      {QUESTIONS.map((item, i) => (
        <div key={i} className="card" style={{ marginBottom: 16 }}>
          <strong>{i + 1}. {item.q}</strong>
          <div className="row mt-2">
            {item.opts.map((opt) => (
              <button
                key={opt}
                className={"btn sm ghost" + (answers[i] === opt ? " selected" : "")}
                onClick={() => setAnswers({ ...answers, [i]: opt })}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}
      {error && <ErrorNote />}
      <button className="btn mt-2" disabled={answered < QUESTIONS.length} onClick={submit}>
        {answered < QUESTIONS.length ? `Answer ${QUESTIONS.length - answered} more...` : "Reveal my matches"}
      </button>
    </div>
  );
}
