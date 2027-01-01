import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { post } from "../api.js";
import { Loader, PageHead, Chip, ErrorNote, Icon } from "../components/ui.jsx";

const SUGGESTIONS = ["Chartered Accountant", "UX Designer", "Data Analyst", "Clinical Researcher", "Digital Marketer", "Product Manager"];

export default function Explorer() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("career") || "");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function search(career) {
    const q = (career || query).trim();
    if (!q) return;
    setQuery(q);
    setLoading(true);
    setError(false);
    setData(null);
    try {
      setData(await post("/explore", { career: q }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const c = params.get("career");
    if (c) search(c);
  }, []);

  const outlookTone = data && /grow/i.test(data.future_outlook) ? "green" : /declin/i.test(data?.future_outlook || "") ? "red" : "amber";

  return (
    <div>
      <PageHead
        title={<>Career <span className="accent-text">Explorer</span></>}
        sub="Type any career — even one you just heard about — and get the complete picture in seconds."
      />

      <div className="row">
        <input
          className="input"
          style={{ maxWidth: 440 }}
          placeholder="e.g. Chartered Accountant, Pilot, Journalist..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
        />
        <button className="btn" onClick={() => search()} disabled={loading}>
          <Icon name="search" size={16} /> Explore
        </button>
      </div>
      <div className="mt-2">
        {SUGGESTIONS.map((s) => (
          <span key={s} onClick={() => search(s)} style={{ cursor: "pointer" }}>
            <Chip tone="plain">{s}</Chip>
          </span>
        ))}
      </div>

      {loading && <Loader text={`Researching "${query}"...`} />}
      {error && <div className="mt-3"><ErrorNote /></div>}

      {data && (
        <div className="mt-3 stagger">
          <div className="card">
            <div className="spread">
              <h2 style={{ fontSize: 23 }}>{data.career}</h2>
              <Chip tone={outlookTone}><Icon name="trend" size={13} /> {data.future_outlook}</Chip>
            </div>
            <p className="muted mt-1" style={{ lineHeight: 1.7 }}>{data.overview}</p>
          </div>

          <div className="grid cols-2 mt-2">
            <div className="card">
              <strong>What you'd actually do</strong>
              <ul className="muted small mt-1 clean">
                {data.roles?.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <div className="card">
              <strong>How to get in</strong>
              <ul className="muted small mt-1 clean">
                {data.education?.map((e) => <li key={e}>{e}</li>)}
              </ul>
            </div>
          </div>

          <div className="card mt-2">
            <strong>Skills that matter</strong>
            <div className="mt-1">{data.skills?.map((s) => <Chip key={s}>{s}</Chip>)}</div>
          </div>

          <div className="grid cols-3 mt-2">
            {[["Entry level", data.salary?.entry_inr], ["Mid career", data.salary?.mid_inr], ["Senior", data.salary?.senior_inr]].map(([label, val]) => (
              <div key={label} className="card" style={{ textAlign: "center" }}>
                <div className="muted small">{label}</div>
                <div className="stat-num">{val}</div>
              </div>
            ))}
          </div>

          <div className="grid cols-2 mt-2">
            <div className="card">
              <strong>Who's hiring</strong>
              <div className="mt-1">{data.companies?.map((c) => <Chip key={c} tone="plain">{c}</Chip>)}</div>
              <div className="mt-2 small muted">See real openings right now:</div>
              <div className="row mt-1">
                {[
                  ["Naukri", `https://www.naukri.com/${data.career.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")}-jobs`],
                  ["LinkedIn", `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(data.career)}&location=India`],
                  ["Indeed", `https://in.indeed.com/jobs?q=${encodeURIComponent(data.career)}`],
                  ["Google Jobs", `https://www.google.com/search?q=${encodeURIComponent(data.career + " jobs India")}&ibp=htl;jobs`],
                ].map(([site, url]) => (
                  <a key={site} href={url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    <button className="btn ghost sm">{site} <Icon name="external" size={13} /></button>
                  </a>
                ))}
              </div>
            </div>
            <div className="card">
              <strong>Remote & future</strong>
              <p className="muted small mt-1" style={{ lineHeight: 1.7 }}>{data.remote}</p>
              <p className="muted small mt-1" style={{ lineHeight: 1.7 }}>{data.growth}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
