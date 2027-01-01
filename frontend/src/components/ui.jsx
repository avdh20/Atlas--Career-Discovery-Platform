// ui.jsx — reusable building blocks + a small inline SVG icon set
// (no icon library needed; each icon is a few stroke paths, lucide-style).

const ICONS = {
  home: ["M3 10.5 12 3l9 7.5", "M5 9.5V21h14V9.5", "M9.5 21v-6h5v6"],
  search: ["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14", "M21 21l-4.35-4.35"],
  gem: ["M6 3h12l4 6-10 12L2 9l4-6z", "M2 9h20", "M12 21 8 9l4-6 4 6-4 12"],
  help: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20", "M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4", "M12 17.5h.01"],
  target: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20", "M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12", "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4"],
  map: ["M9 3 3 5v16l6-2 6 2 6-2V3l-6 2-6-2z", "M9 3v16", "M15 5v16"],
  versus: ["M4 4h16v16H4z", "M12 4v16"],
  globe: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20", "M2 12h20", "M12 2c2.5 2.6 4 6 4 10s-1.5 7.4-4 10c-2.5-2.6-4-6-4-10s1.5-7.4 4-10"],
  chat: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z"],
  check: ["M20 6 9 17l-5-5"],
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  spark: ["M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z"],
  compass: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20", "M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5z"],
  user: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M4 21c0-4 3.6-6 8-6s8 2 8 6"],
  book: ["M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17.5a2.5 2.5 0 0 1-2.5 2.5H6.5A2.5 2.5 0 0 1 4 19.5v-15z", "M4 17h14"],
  briefcase: ["M4 8h16v12H4z", "M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8", "M4 13h16"],
  trend: ["M3 17l6-6 4 4 8-8", "M15 7h6v6"],
  refresh: ["M21 12a9 9 0 1 1-2.64-6.36", "M21 3v6h-6"],
  clock: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20", "M12 6v6l4 2"],
  external: ["M14 4h6v6", "M20 4 11 13", "M19 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"],
  play: ["M5 4.5v15l14-7.5-14-7.5z"],
  edit: ["M4 20h4l11-11a2.1 2.1 0 0 0-3-3L5 17l-1 4z", "M13.5 6.5l3 3"],
  logout: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"],
};

export function Icon({ name, size = 18, style }) {
  const paths = ICONS[name] || ICONS.spark;
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round"
      style={{ verticalAlign: "-3px", ...style }}
    >
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export function Loader({ text = "Atlas is thinking..." }) {
  return (
    <div className="loader-wrap">
      <div className="loader" />
      <div className="loader-text">{text}</div>
    </div>
  );
}

export function PageHead({ title, sub }) {
  return (
    <div className="page-head fade-in">
      <h1 className="page-title">{title}</h1>
      {sub && <p className="page-sub">{sub}</p>}
    </div>
  );
}

export function Chip({ children, tone = "" }) {
  return <span className={`chip ${tone}`}>{children}</span>;
}

export function ErrorNote({ children }) {
  return (
    <div className="error-note fade-in">
      {children || "Something went wrong. Is the backend running on port 8000?"}
    </div>
  );
}
