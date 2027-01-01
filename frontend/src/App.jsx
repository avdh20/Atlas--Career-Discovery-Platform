import { Routes, Route, Navigate, NavLink, useNavigate } from "react-router-dom";
import { getProfile, clearProfile } from "./api.js";
import { Icon } from "./components/ui.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Explorer from "./pages/Explorer.jsx";
import Quiz from "./pages/Quiz.jsx";
import SkillGap from "./pages/SkillGap.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Battle from "./pages/Battle.jsx";
import Salary from "./pages/Salary.jsx";
import Hidden from "./pages/Hidden.jsx";
import Mentor from "./pages/Mentor.jsx";
import DayInLife from "./pages/DayInLife.jsx";
import Landing from "./pages/Landing.jsx";

const NAV = [
  { to: "/dashboard", icon: "home", label: "Dashboard" },
  { to: "/explorer", icon: "search", label: "Career Explorer" },
  { to: "/hidden", icon: "gem", label: "Hidden Careers" },
  { to: "/day-in-life", icon: "clock", label: "Day in the Life" },
  { to: "/quiz", icon: "help", label: "Career Match Quiz" },
  { to: "/skill-gap", icon: "target", label: "Skill Gap Detector" },
  { to: "/roadmap", icon: "map", label: "Learning Roadmap" },
  { to: "/battle", icon: "versus", label: "Career Battle" },
  { to: "/salary", icon: "globe", label: "Global Salaries" },
  { to: "/mentor", icon: "chat", label: "AI Mentor" },
];

function Shell({ children }) {
  const navigate = useNavigate();
  const profile = getProfile();
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-mark"><Icon name="compass" size={20} /></span>
          Atlas
        </div>
        <div className="nav-label">Discover</div>
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === "/dashboard"}
            className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
          >
            <Icon name={n.icon} size={17} />
            {n.label}
          </NavLink>
        ))}
        <div style={{ flex: 1 }} />
        <button
          className="btn ghost sm"
          style={{ margin: "14px 8px 0" }}
          onClick={() => navigate("/onboarding?edit=1")}
        >
          <Icon name="edit" size={15} /> Edit profile ({profile?.name || "guest"})
        </button>
        <button
          className="btn ghost sm"
          style={{ margin: "8px 8px 0" }}
          onClick={() => {
            if (window.confirm("Log out and delete your profile from this browser?")) {
              clearProfile();
              navigate("/onboarding");
            }
          }}
        >
          <Icon name="logout" size={15} /> Log out
        </button>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}

// Guard: if no profile yet, send the user to onboarding first.
function Protected({ children }) {
  if (!getProfile()) return <Navigate to="/onboarding" replace />;
  return <Shell>{children}</Shell>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
      <Route path="/explorer" element={<Protected><Explorer /></Protected>} />
      <Route path="/hidden" element={<Protected><Hidden /></Protected>} />
      <Route path="/quiz" element={<Protected><Quiz /></Protected>} />
      <Route path="/skill-gap" element={<Protected><SkillGap /></Protected>} />
      <Route path="/roadmap" element={<Protected><Roadmap /></Protected>} />
      <Route path="/battle" element={<Protected><Battle /></Protected>} />
      <Route path="/salary" element={<Protected><Salary /></Protected>} />
      <Route path="/day-in-life" element={<Protected><DayInLife /></Protected>} />
      <Route path="/mentor" element={<Protected><Mentor /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
