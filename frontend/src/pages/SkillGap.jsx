import { useState } from "react";
import { Link } from "react-router-dom";
import { post, getProfile, skillsToString } from "../api.js";
import { Loader, PageHead, Chip, ErrorNote, Icon } from "../components/ui.jsx";

export default function SkillGap() {
  const profile = getProfile() || {};
  const [skills, setSkills] = useState(skillsToString(profile) || "");
  const [dream, setDream] = useState(profile.dream || "");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function analyse() {
    if (!skills.trim() || !dream.trim()) return;
    setLoading(true);
    setError(false);
    setData(null);
    try {
      setData(await post("/skill-gap", { current_skills: skills, dream_career: dream }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const readiness = data ? 100 - data.gap_score : 0;
  const readinessColor = readiness >= 70 ? "var(--green)" : readiness >= 40 ? "var(--amber)" : "var(--red)";

  return (
    <div>
      <PageHead
        title={<>Skill Gap <span className="accent-text">Detector</span></>}
        sub="See exactly what stands between you and your dream career — and realise the gap is smaller than it feels. Your onboarding skills are pre-filled below."
      />

      <div className="card">
        <label className="small muted">Your current skills (edit freely)</label>
        <textarea
          className="input mt-1"
          rows={3}
          placeholder="e.g. Accounting basics (confident), Excel (somewhat)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />
        <label className="small muted mt-2" style={{ display: "block" }}>Dream career</label>
        <input
          className="input mt-1"
          placeholder="e.g. Financial Analyst"
          value={dream}
          onChange={(e) => setDream(e.target.value)}
        />
        <button className="btn mt-2" onClick={analyse} disabled={loading || !skills.trim() || !dream.trim()}>
          <Icon name="target" size={16} /> Detect my gap
        </button>
      </div>

      {loading && <Loader text="Comparing you against the role's real requirements..." />}
      {error && <div className="mt-2"><ErrorNote /></div>}

      {data && (
        <div className="mt-3 stagger">
          <div className="card" style={{ textAlign: "center" }}>
            <div className="muted small">Readiness for {data.dream_career}</div>
            <div style={{ fontSize: 50, fontWeight: 700, color: readinessColor, fontFamily: "Space Grotesk" }}>{readiness}%</div>
            <div className="bar-track" style={{ maxWidth: 420, margin: "10px auto 0" }}>
              <div className="bar-fill" style={{ width: `${readiness}%`, background: readinessColor }} />
            </div>
            <p className="muted mt-2" style={{ maxWidth: 560, margin: "14px auto 0", lineHeight: 1.7 }}>{data.verdict}</p>
          </div>

          <div className="grid cols-2 mt-2">
            <div className="card">
              <strong><Icon name="check" size={16} /> You already bring</strong>
              <div className="mt-1">
                {data.have?.length
                  ? data.have.map((s) => <Chip key={s} tone="green">{s}</Chip>)
                  : <span className="muted small">Add your skills above — everyone has at least a few.</span>}
              </div>
            </div>
            <div className="card">
              <strong><Icon name="target" size={16} /> Skills to learn</strong>
              <div className="mt-1">{data.missing_skills?.map((s) => <Chip key={s} tone="red">{s}</Chip>)}</div>
            </div>
          </div>

          <div className="grid cols-2 mt-2">
            <div className="card">
              <strong>Certifications worth doing</strong>
              <ul className="muted small mt-1 clean">
                {data.missing_certs?.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div className="card">
              <strong>Projects that prove it</strong>
              <ul className="muted small mt-1 clean">
                {data.missing_projects?.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>

          <Link to={`/roadmap?goal=${encodeURIComponent("Become a " + data.dream_career)}`}>
            <button className="btn mt-2"><Icon name="map" size={16} /> Generate my roadmap to close this gap</button>
          </Link>
        </div>
      )}
    </div>
  );
}
