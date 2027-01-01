import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { post, getProfile, skillsToString } from "../api.js";
import { Loader, PageHead, Chip, ErrorNote, Icon } from "../components/ui.jsx";

export default function Hidden() {
  const profile = getProfile() || {};
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function load() {
    setLoading(true);
    setError(false);
    post("/hidden-careers", { degree: profile.degree || "", interests: skillsToString(profile) })
      .then(setData)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const demandTone = (d) => (/very high|exploding|high/i.test(d) ? "green" : /niche|stable/i.test(d) ? "amber" : "");

  return (
    <div>
      <PageHead
        title={<>Careers you never knew <span className="accent-text">existed</span></>}
        sub={`Everyone talks about the same five careers. These are real, hiring-now roles most students have never heard of — matched to a ${profile.degree || "curious"} background.`}
      />

      {loading && <Loader text="Finding hidden opportunities for your field..." />}
      {error && <ErrorNote />}

      {data && (
        <>
          <div className="grid cols-3 stagger">
            {data.careers?.map((c) => (
              <div key={c.title} className="card hoverable" style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ color: "var(--lilac-text)" }}><Icon name="gem" size={20} /></span>
                <strong style={{ fontSize: 16, marginTop: 8 }}>{c.title}</strong>
                <p className="muted small mt-1" style={{ lineHeight: 1.55, flex: 1 }}>{c.what}</p>
                <div className="mt-2">
                  <Chip tone={demandTone(c.demand)}>{c.demand}</Chip>
                  <Chip tone="plain">{c.salary_inr}</Chip>
                </div>
                <p className="small mt-2 muted" style={{ lineHeight: 1.6 }}>Path: {c.path}</p>
                <Link to={`/explorer?career=${encodeURIComponent(c.title)}`}>
                  <button className="btn ghost sm mt-2">Full details <Icon name="arrow" size={14} /></button>
                </Link>
              </div>
            ))}
          </div>
          <button className="btn ghost mt-3" onClick={load}>
            <Icon name="refresh" size={15} /> Show me different ones
          </button>
        </>
      )}
    </div>
  );
}
