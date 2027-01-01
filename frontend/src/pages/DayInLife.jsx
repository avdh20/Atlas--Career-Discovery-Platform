import { useState } from "react";
import { post, getProfile } from "../api.js";
import { Loader, PageHead, ErrorNote, Icon } from "../components/ui.jsx";

// Day in the Life — REAL videos and blogs by actual professionals,
// found live through Gemini's Google Search grounding (see backend).
export default function DayInLife() {
  const profile = getProfile() || {};
  const [career, setCareer] = useState(profile.dream || "");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function search() {
    if (!career.trim()) return;
    setLoading(true);
    setError(false);
    setData(null);
    try {
      setData(await post("/day-in-life", { career }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHead
        title={<>A real <span className="accent-text">day in the life</span></>}
        sub="Not AI imagination — real videos and blog posts by people actually doing the job, found through live Google search. See the routine before you commit to the career."
      />

      <div className="row">
        <input
          className="input"
          style={{ maxWidth: 420 }}
          placeholder="e.g. Financial Analyst, Nurse, Game Designer"
          value={career}
          onChange={(e) => setCareer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
        />
        <button className="btn" onClick={search} disabled={loading || !career.trim()}>
          <Icon name="clock" size={16} /> Show me real days
        </button>
      </div>

      {loading && <Loader text="Searching the real internet for real workdays..." />}
      {error && <div className="mt-3"><ErrorNote /></div>}

      {data && (
        <div className="mt-3">
          {data.summary && (
            <div className="card" style={{ background: "var(--lilac-soft)", borderColor: "var(--lilac-border)", marginBottom: 18 }}>
              <span className="muted">{data.summary}</span>
            </div>
          )}
          <div className="grid cols-2 stagger">
            {data.items?.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="card hoverable" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <div className="spread">
                    <span className={`type-badge ${item.type === "video" ? "video" : "blog"}`}>
                      <Icon name={item.type === "video" ? "play" : "book"} size={12} />
                      {item.type === "video" ? "Video" : "Blog"}
                    </span>
                    <Icon name="external" size={15} style={{ color: "var(--muted)" }} />
                  </div>
                  <strong style={{ fontSize: 15.5, marginTop: 10, lineHeight: 1.4 }}>{item.title}</strong>
                  <div className="muted small mt-1">by {item.creator}</div>
                  <p className="muted small mt-1" style={{ lineHeight: 1.55, flex: 1 }}>{item.summary}</p>
                </div>
              </a>
            ))}
          </div>
          <p className="muted small mt-3">
            Links open in a new tab. Content is fetched live, so results change as new videos and posts are published.
          </p>
        </div>
      )}
    </div>
  );
}
