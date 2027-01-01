import { useState } from "react";
import { post } from "../api.js";
import { Loader, PageHead, ErrorNote, Icon } from "../components/ui.jsx";

export default function Battle() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function fight() {
    if (!a.trim() || !b.trim()) return;
    setLoading(true);
    setError(false);
    setData(null);
    try {
      setData(await post("/battle", { career_a: a, career_b: b }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const totalA = data?.rows?.reduce((s, r) => s + r.a_score, 0) || 0;
  const totalB = data?.rows?.reduce((s, r) => s + r.b_score, 0) || 0;

  return (
    <div>
      <PageHead
        title={<>Career <span className="accent-text">Battle</span></>}
        sub="Torn between two paths? Put them side by side and compare across 6 metrics that actually matter."
      />

      <div className="row">
        <input className="input" style={{ flex: 1, minWidth: 200 }} placeholder="e.g. Chartered Accountant"
          value={a} onChange={(e) => setA(e.target.value)} />
        <span style={{ fontFamily: "Plus Jakarta Sans", fontWeight: 800, fontSize: 16 }} className="accent-text">VS</span>
        <input className="input" style={{ flex: 1, minWidth: 200 }} placeholder="e.g. Financial Analyst"
          value={b} onChange={(e) => setB(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fight()} />
        <button className="btn" onClick={fight} disabled={loading || !a.trim() || !b.trim()}>Compare</button>
      </div>

      {loading && <Loader text="Comparing both careers..." />}
      {error && <div className="mt-2"><ErrorNote /></div>}

      {data && (
        <div className="mt-3 stagger">
          <div className="grid cols-2">
            {[[data.career_a, totalA, totalA >= totalB], [data.career_b, totalB, totalB > totalA]].map(([name, total, winner]) => (
              <div key={name} className="card" style={{ textAlign: "center", borderColor: winner ? "var(--ink)" : undefined }}>
                {winner && <div className="chip" style={{ marginBottom: 6 }}>Winner on points</div>}
                <div style={{ fontSize: 17, fontWeight: 700 }}>{name}</div>
                <div className="stat-num" style={{ fontSize: 40 }}>{total}</div>
                <div className="muted small">total points</div>
              </div>
            ))}
          </div>

          <div className="card mt-2">
            {data.rows?.map((r) => {
              const aPct = (r.a_score / (r.a_score + r.b_score)) * 100;
              return (
                <div key={r.metric} style={{ marginBottom: 20 }}>
                  <div className="spread small">
                    <strong>{r.a_score}</strong>
                    <span className="muted">{r.metric}</span>
                    <strong>{r.b_score}</strong>
                  </div>
                  <div className="bar-track mt-1" style={{ height: 11, display: "flex" }}>
                    <div style={{ width: `${aPct}%`, background: "var(--ink)", transition: "width 0.8s cubic-bezier(0.22,1,0.36,1)" }} />
                    <div style={{ flex: 1, background: "var(--lilac)" }} />
                  </div>
                  <div className="muted small mt-1" style={{ textAlign: "center" }}>{r.note}</div>
                </div>
              );
            })}
          </div>

          <div className="card mt-2" style={{ background: "var(--lilac-soft)", borderColor: "var(--lilac-border)" }}>
            <strong>Verdict:</strong> <span className="muted">{data.verdict}</span>
          </div>
        </div>
      )}
    </div>
  );
}
