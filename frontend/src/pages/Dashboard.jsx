import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { post, getProfile } from "../api.js";
import { Loader, Chip, Icon } from "../components/ui.jsx";

const FEATURES = [
  { to: "/explorer", icon: "search", title: "Career Explorer", desc: "Search any career and see the full picture — salary, skills, companies, future." },
  { to: "/hidden", icon: "gem", title: "Hidden Careers", desc: "Real careers most people have never heard of, matched to your background." },
  { to: "/day-in-life", icon: "clock", title: "Day in the Life", desc: "Real videos and blogs by people actually doing the job, found via live search." },
  { to: "/quiz", icon: "help", title: "Career Match Quiz", desc: "Answer 8 questions and let AI find careers that fit how you think." },
  { to: "/skill-gap", icon: "target", title: "Skill Gap Detector", desc: "See exactly what stands between you and your dream role." },
  { to: "/roadmap", icon: "map", title: "Learning Roadmap", desc: "Get a week-by-week plan to reach any goal." },
  { to: "/battle", icon: "versus", title: "Career Battle", desc: "Compare two careers head-to-head across 6 metrics." },
  { to: "/salary", icon: "globe", title: "Global Salaries", desc: "Compare pay and cost of living across 6 countries." },
  { to: "/mentor", icon: "chat", title: "AI Mentor", desc: "Ask anything — certifications, switching, interviews, doubts." },
];

// A different line each day of the week — never the landing-page quote again.
const TAGLINES = [
  "your next move starts here.",
  "let's find work you'll actually love.",
  "small steps today, big career tomorrow.",
  "your map is waiting.",
  "explore first, decide later.",
  "skills can be built. Start with one.",
  "the best time to explore is now.",
];

export default function Dashboard() {
  const profile = getProfile() || {};
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const cached = localStorage.getItem("atlas_degree_insights");
    if (cached) {
      setInsights(JSON.parse(cached));
      return;
    }
    setLoading(true);
    post("/degree-insights", { degree: profile.degree || "student", interests: profile.dream || "" })
      .then((d) => {
        localStorage.setItem("atlas_degree_insights", JSON.stringify(d));
        setInsights(d);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const demandTone = (d) => (/very high|exploding/i.test(d) ? "green" : /medium|niche|stable/i.test(d) ? "amber" : "");

  return (
    <div>
      <div className="page-head fade-in">
        <h1 className="page-title">
          Hey {profile.name || "explorer"} —<br />
          <span className="accent-text">{TAGLINES[new Date().getDay() % TAGLINES.length]}</span>
        </h1>
        <p className="page-sub">
          Atlas mapped opportunities for your background:{" "}
          <strong style={{ color: "var(--text)" }}>{profile.degree}</strong>
          {profile.dream ? <> · goal: <strong style={{ color: "var(--text)" }}>{profile.dream}</strong></> : null}
        </p>
      </div>

      <h3 style={{ marginBottom: 14 }}><Icon name="briefcase" /> Careers your degree unlocks</h3>
      {loading && <Loader text="Mapping careers for your degree..." />}
      {insights && (
        <>
          <div className="grid cols-3 stagger">
            {insights.careers?.map((c) => (
              <div key={c.title} className="card hoverable">
                <div className="spread">
                  <strong style={{ fontSize: 16 }}>{c.title}</strong>
                  <Chip tone={demandTone(c.demand)}>{c.demand}</Chip>
                </div>
                <p className="muted small mt-1" style={{ lineHeight: 1.55 }}>{c.match_reason}</p>
                <div className="mt-2 small muted">Typical pay: <strong style={{ color: "var(--text)" }}>{c.avg_salary_inr}</strong></div>
                <Link to={`/explorer?career=${encodeURIComponent(c.title)}`}>
                  <button className="btn ghost sm mt-2">Explore <Icon name="arrow" size={14} /></button>
                </Link>
              </div>
            ))}
          </div>
          {insights.core_skills && (
            <div className="card mt-3">
              <strong>Skills your degree gives you</strong>
              <div className="mt-1">
                {insights.core_skills.map((s) => <Chip key={s}>{s}</Chip>)}
              </div>
            </div>
          )}
        </>
      )}

      <h3 className="mt-4" style={{ marginBottom: 14 }}><Icon name="spark" /> Your toolkit</h3>
      <div className="grid cols-2 stagger">
        {FEATURES.map((f) => (
          <Link key={f.to} to={f.to} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="card hoverable" style={{ height: "100%" }}>
              <div className="row">
                <span style={{ color: "var(--lilac-text)" }}><Icon name={f.icon} size={21} /></span>
                <strong style={{ fontSize: 16 }}>{f.title}</strong>
              </div>
              <p className="muted small mt-1" style={{ lineHeight: 1.55 }}>{f.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
