import { useState } from "react";
import { post } from "../api.js";
import { Loader, PageHead, ErrorNote, Icon } from "../components/ui.jsx";

export default function Salary() {
  const [career, setCareer] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function compare() {
    if (!career.trim()) return;
    setLoading(true);
    setError(false);
    setData(null);
    try {
      setData(await post("/salary", { career }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const max = data ? Math.max(...data.countries.map((c) => c.avg_salary_usd)) : 1;

  return (
    <div>
      <PageHead
        title={<>Global <span className="accent-text">Salaries</span></>}
        sub="The same career pays very differently around the world. Compare raw salary AND cost of living — because Rs 15 LPA in India can beat $70k in an expensive city."
      />

      <div className="row">
        <input
          className="input" style={{ maxWidth: 420 }}
          placeholder="e.g. Accountant, Nurse, Software Engineer"
          value={career}
          onChange={(e) => setCareer(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && compare()}
        />
        <button className="btn" onClick={compare} disabled={loading || !career.trim()}>
          <Icon name="globe" size={16} /> Compare
        </button>
      </div>

      {loading && <Loader text="Comparing 6 economies..." />}
      {error && <div className="mt-2"><ErrorNote /></div>}

      {data && (
        <div className="mt-3 stagger">
          <div className="card">
            <strong>Average salary (USD / year) — {data.career}</strong>
            <div className="mt-2">
              {data.countries?.map((c) => (
                <div key={c.country} style={{ marginBottom: 16 }}>
                  <div className="spread small">
                    <span>{c.country} <span className="muted">· {c.local}</span></span>
                    <strong>${c.avg_salary_usd.toLocaleString()}</strong>
                  </div>
                  <div className="bar-track mt-1" style={{ height: 12 }}>
                    <div className="bar-fill" style={{ width: `${(c.avg_salary_usd / max) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card mt-2">
            <strong>But what does it actually buy? (cost of living, New York = 100)</strong>
            <table className="tbl mt-1">
              <thead>
                <tr><th>Country</th><th>Cost of living</th><th>Insight</th></tr>
              </thead>
              <tbody>
                {data.countries?.map((c) => (
                  <tr key={c.country}>
                    <td>{c.country}</td>
                    <td>
                      <span style={{
                        color: c.col_index < 40 ? "var(--green)" : c.col_index < 65 ? "var(--amber)" : "var(--red)",
                        fontWeight: 700,
                      }}>{c.col_index}</span>
                    </td>
                    <td className="muted small">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card mt-2" style={{ background: "var(--lime-soft)", borderColor: "var(--lime-border)" }}>
            <span className="muted">{data.insight}</span>
          </div>
        </div>
      )}
    </div>
  );
}
