import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { post, saveProfile, getProfile } from "../api.js";
import { Icon } from "../components/ui.jsx";

const DEGREE_SUGGESTIONS = [
  "B.Com", "BA Psychology", "BSc Biology", "B.E Computer Science",
  "BBA", "LLB", "B.Des", "BSc Nursing", "12th grade",
];

const LEVELS = ["not yet", "somewhat", "confident"];
const LEVEL_LABELS = { "not yet": "Not yet", somewhat: "Somewhat", confident: "Confident" };

// Multi-step onboarding — our simple "login". We collect the user's
// background, then fetch skills SPECIFIC to their degree from the API
// so they can rate their confidence instead of guessing what to type.
export default function Onboarding() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  // Edit mode: opened from "Edit profile" — everything is pre-filled from the
  // existing profile, so the user changes only what they want and clicks through.
  const isEdit = params.get("edit") === "1";
  const existing = (isEdit && getProfile()) || {};

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(existing.name || "");
  const [degree, setDegree] = useState(existing.degree || "");
  const [originalDegree] = useState(existing.degree || "");
  const [skillList, setSkillList] = useState(
    Array.isArray(existing.skills) ? existing.skills : []
  );   // [{skill, level}]
  const [customSkill, setCustomSkill] = useState("");
  const [dream, setDream] = useState(existing.dream || "");

  // Step 1 → 2: fetch skills relevant to this exact degree.
  // In edit mode, if the degree didn't change, keep the already-rated skills.
  async function loadSkills() {
    if (isEdit && degree === originalDegree && skillList.length > 0) {
      setStep(2);
      return;
    }
    setLoading(true);
    try {
      const res = await post("/degree-skills", { degree });
      setSkillList((res.skills || []).map((s) => ({ skill: s, level: "not yet" })));
    } catch {
      setSkillList([]);
    }
    setLoading(false);
    setStep(2);
  }

  async function finish() {
    setLoading(true);
    const profile = { name, degree, skills: skillList, dream };
    saveProfile(profile);
    // Refresh degree insights only when they could have changed.
    if (!isEdit || degree !== originalDegree || dream !== existing.dream) {
      try {
        const insights = await post("/degree-insights", { degree, interests: dream });
        localStorage.setItem("atlas_degree_insights", JSON.stringify(insights));
      } catch {
        // Dashboard will retry — never block the user.
      }
    }
    navigate("/dashboard");
  }

  function setLevel(i, level) {
    const next = [...skillList];
    next[i] = { ...next[i], level };
    setSkillList(next);
  }

  function addCustom() {
    const s = customSkill.trim();
    if (!s) return;
    setSkillList([...skillList, { skill: s, level: "somewhat" }]);
    setCustomSkill("");
  }

  const ratedCount = skillList.filter((s) => s.level !== "not yet").length;

  return (
    <div className="onboard-wrap">
      <div className="card onboard-card fade-in" key={step}>
        <div className="onboard-step-dots">
          {[0, 1, 2, 3].map((i) => <div key={i} className={"dot" + (i <= step ? " on" : "")} />)}
        </div>

        {step === 0 && (
          <div style={{ textAlign: "center" }}>
            <div className="logo-mark" style={{ margin: "0 auto 16px", width: 48, height: 48 }}>
              <Icon name="compass" size={26} />
            </div>
            <h2 style={{ fontSize: 25, marginBottom: 10 }}>
              {isEdit ? "Edit your profile" : "Welcome to Atlas"}
            </h2>
            <p className="muted" style={{ lineHeight: 1.65, marginBottom: 24 }}>
              {isEdit
                ? "Everything is pre-filled — change only what you want and click through."
                : "You are not lost — you are unexplored. Let's map your worth, starting with your name."}
            </p>
            <input
              className="input" autoFocus placeholder="What should we call you?"
              value={name} onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && name.trim() && setStep(1)}
            />
            <div className="row mt-3" style={{ justifyContent: "center" }}>
              {isEdit && (
                <button className="btn ghost" onClick={() => navigate("/dashboard")}>Cancel</button>
              )}
              <button className="btn" disabled={!name.trim()} onClick={() => setStep(1)}>
                Continue <Icon name="arrow" size={16} />
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: 24, marginBottom: 10 }}>Nice to meet you, {name}</h2>
            <p className="muted" style={{ lineHeight: 1.65, marginBottom: 20 }}>
              What's your degree or background? Any field works — commerce, arts, science,
              engineering, law, design, anything.
            </p>
            <input
              className="input" autoFocus placeholder="e.g. B.Com, BA Psychology, BSc..."
              value={degree} onChange={(e) => setDegree(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && degree.trim() && loadSkills()}
            />
            <div className="mt-2">
              {DEGREE_SUGGESTIONS.map((d) => (
                <span key={d} className="chip plain" style={{ cursor: "pointer" }} onClick={() => setDegree(d)}>
                  {d}
                </span>
              ))}
            </div>
            <div className="row mt-3" style={{ justifyContent: "center" }}>
              <button className="btn ghost" onClick={() => setStep(0)}>Back</button>
              <button className="btn" disabled={!degree.trim() || loading} onClick={loadSkills}>
                {loading ? "Finding your skills..." : <>Continue <Icon name="arrow" size={16} /></>}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 22, marginBottom: 8, textAlign: "center" }}>
              Skills a {degree} student usually has
            </h2>
            <p className="muted small" style={{ lineHeight: 1.6, marginBottom: 16, textAlign: "center" }}>
              How confident are you in each? Honest answers give better guidance — "not yet" is a
              perfectly good answer.
            </p>
            <div style={{ maxHeight: 320, overflowY: "auto", padding: "0 2px" }}>
              {skillList.map((s, i) => (
                <div className="skill-row" key={s.skill + i}>
                  <span className="skill-name">{s.skill}</span>
                  <span className="seg">
                    {LEVELS.map((lv) => (
                      <button key={lv} className={s.level === lv ? "on" : ""} onClick={() => setLevel(i, lv)}>
                        {LEVEL_LABELS[lv]}
                      </button>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <div className="row mt-2">
              <input
                className="input" style={{ flex: 1 }}
                placeholder="Add another skill you have..."
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCustom()}
              />
              <button className="btn ghost sm" onClick={addCustom}>Add</button>
            </div>
            <div className="row mt-3" style={{ justifyContent: "center" }}>
              <button className="btn ghost" onClick={() => setStep(1)}>Back</button>
              <button className="btn" onClick={() => setStep(3)}>
                Continue ({ratedCount} rated) <Icon name="arrow" size={16} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: 24, marginBottom: 10 }}>One last thing</h2>
            <p className="muted" style={{ lineHeight: 1.65, marginBottom: 24 }}>
              Is there a career you dream about? It's okay to have no idea yet — leave it blank
              and Atlas will help you discover one.
            </p>
            <input
              className="input" autoFocus placeholder="e.g. Chartered Accountant (or leave blank)"
              value={dream} onChange={(e) => setDream(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !loading && finish()}
            />
            <div className="row mt-3" style={{ justifyContent: "center" }}>
              <button className="btn ghost" onClick={() => setStep(2)} disabled={loading}>Back</button>
              <button className="btn" onClick={finish} disabled={loading}>
                {loading
                  ? "Saving..."
                  : isEdit
                    ? <>Save changes <Icon name="check" size={16} /></>
                    : <>Enter Atlas <Icon name="arrow" size={16} /></>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
