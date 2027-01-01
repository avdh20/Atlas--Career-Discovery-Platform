import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { post } from "../api.js";
import { Loader, PageHead, Chip, ErrorNote, Icon } from "../components/ui.jsx";

export default function Roadmap() {
  const [params] = useSearchParams();
  const [goal, setGoal] = useState(params.get("goal") || "");
  const [weeks, setWeeks] = useState(8);
  const [level, setLevel] = useState("beginner");
  const [hours, setHours] = useState(10);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [done, setDone] = useState({});

  async function generate() {
    if (!goal.trim()) return;
    setLoading(true);
    setError(false);
    setData(null);
    setDone({});
    try {
      setData(await post("/roadmap", { goal, weeks: Number(weeks), hours_per_week: Number(hours), current_level: level }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const completed = Object.values(done).filter(Boolean).length;

  return (
    <div>
      <PageHead
        title={<>Learning <span className="accent-text">Roadmap</span></>}
        sub="Tell Atlas your goal, and get a week-by-week plan where every week ends with something you can show."
      />

      <div className="card">
        <label className="small muted">Your goal</label>
        <input
          className="input mt-1"
          placeholder="e.g. Become a Financial Analyst, Learn digital marketing..."
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
        <div className="row mt-2">
          <div style={{ flex: 1, minWidth: 140 }}>
            <label className="small muted">Weeks</label>
            <select className="select mt-1" value={weeks} onChange={(e) => setWeeks(e.target.value)}>
              {[4, 6, 8, 12, 16].map((w) => <option key={w} value={w}>{w} weeks</option>)}
            </select>
          </div>
          <div style={{ flex: 1, minWidth: 140 }}>
            <label className="small muted">Level</label>
            <select className="select mt-1" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div style={{ flex: 1, minWidth: 140 }}>
            <label className="small muted">Hours / week</label>
            <select className="select mt-1" value={hours} onChange={(e) => setHours(e.target.value)}>
              {[5, 10, 15, 20, 30].map((h) => <option key={h} value={h}>{h} hrs</option>)}
            </select>
          </div>
        </div>
        <button className="btn mt-2" onClick={generate} disabled={loading || !goal.trim()}>
          <Icon name="map" size={16} /> Build my roadmap
        </button>
      </div>

      {loading && <Loader text="Designing your week-by-week plan..." />}
      {error && <div className="mt-2"><ErrorNote /></div>}

      {data && (
        <div className="mt-3">
          <div className="card" style={{ marginBottom: 18 }}>
            <div className="spread small">
              <span className="muted">Progress — click a week to mark it done</span>
              <strong>{completed}/{data.weeks?.length} weeks</strong>
            </div>
            <div className="bar-track mt-1">
              <div className="bar-fill" style={{ width: `${(completed / (data.weeks?.length || 1)) * 100}%` }} />
            </div>
          </div>

          <div className="stagger">
            {data.weeks?.map((w) => (
              <div
                key={w.week}
                className="card hoverable"
                style={{ marginBottom: 14, opacity: done[w.week] ? 0.55 : 1, cursor: "pointer" }}
                onClick={() => setDone({ ...done, [w.week]: !done[w.week] })}
              >
                <div className="spread">
                  <strong style={{ fontSize: 15.5 }}>
                    {done[w.week] ? <Icon name="check" size={16} style={{ color: "var(--green)" }} /> : null}{" "}
                    Week {w.week} — {w.focus}
                  </strong>
                  <span className="muted small">click to mark done</span>
                </div>
                <div className="mt-1">{w.topics?.map((t) => <Chip key={t}>{t}</Chip>)}</div>
                <p className="small mt-1"><strong>Build:</strong> {w.project}</p>
                <p className="muted small mt-1">Resources: {w.resources?.join(" · ")}</p>
              </div>
            ))}
          </div>

          <div className="card mt-2" style={{ borderColor: "#c3d8b0", background: "var(--green-soft)" }}>
            <span className="muted">{data.advice}</span>
          </div>
        </div>
      )}
    </div>
  );
}
