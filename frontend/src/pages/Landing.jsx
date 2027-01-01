import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../api.js";
import { Icon } from "../components/ui.jsx";

// Real photography (Pexels CDN — free license, hotlink-friendly).
const HERO_IMG = "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=900";
const HERO_IMG_FALLBACK = "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=900";

const MINI_FEATURES = [
  { icon: "search", label: "Career Explorer" },
  { icon: "gem", label: "Hidden Careers" },
  { icon: "clock", label: "Day in the Life" },
  { icon: "target", label: "Skill Gap" },
  { icon: "map", label: "Roadmap" },
  { icon: "chat", label: "AI Mentor" },
];

// Single-viewport landing page: nav + hero, no scrolling needed.
export default function Landing() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const hasProfile = !!getProfile();

  // Soft floating particles (plain canvas 2D, no library).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let running = true;
    let motes = [];

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function spawn() {
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        r: 1 + Math.random() * 2.6,
        vy: 0.25 + Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.35,
        life: 1,
        decay: 0.0016 + Math.random() * 0.003,
        hue: Math.random() < 0.65 ? "122, 90, 248" : "244, 119, 46",
      };
    }
    for (let i = 0; i < 30; i++) {
      const m = spawn();
      m.y = Math.random() * canvas.height;
      motes.push(m);
    }

    function tick() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      motes.forEach((m) => {
        m.y -= m.vy;
        m.x += m.vx + Math.sin(m.y * 0.008) * 0.25;
        m.life -= m.decay;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.hue}, ${Math.max(m.life, 0) * 0.3})`;
        ctx.fill();
      });
      motes = motes.filter((m) => m.life > 0 && m.y > -12);
      while (motes.length < 30) motes.push(spawn());
      requestAnimationFrame(tick);
    }
    tick();
    return () => {
      running = false;
      window.removeEventListener("resize", resize);
    };
  }, []);

  const enter = () => navigate(hasProfile ? "/dashboard" : "/onboarding");

  return (
    <div className="landing one-screen">
      <nav className="land-nav">
        <div className="logo" style={{ padding: 0 }}>
          <span className="logo-mark"><Icon name="compass" size={20} /></span>
          Atlas
        </div>
        <div className="nav-actions">
          <button className="btn ghost sm" onClick={() => navigate(hasProfile ? "/dashboard" : "/onboarding")}>
            Log in
          </button>
          <button className="btn sm" onClick={() => navigate("/onboarding")}>
            Sign up free
          </button>
        </div>
      </nav>

      <header className="hero">
        <div className="blob b-1" aria-hidden="true" />
        <div className="blob b-2" aria-hidden="true" />
        <div className="blob b-3" aria-hidden="true" />
        <canvas ref={canvasRef} className="hero-canvas" />
        <div>
          <div className="hero-kicker">AI career intelligence for every degree</div>
          <h1 className="hero-title">
            You are <span className="u-orange">not lost</span>.<br />
            <span className="burn">You are unexplored.</span>
          </h1>
          <p className="hero-sub">
            Atlas maps your worth — whatever your degree. Discover careers you never knew existed,
            see real workdays, measure your skill gap, and get a week-by-week route to the life you want.
          </p>
          <div className="hero-cta">
            <button className="btn xl" onClick={enter}>
              Start exploring <Icon name="arrow" size={17} />
            </button>
          </div>
          <div className="mini-features">
            {MINI_FEATURES.map((f) => (
              <span key={f.label} className="mini-feature">
                <Icon name={f.icon} size={14} /> {f.label}
              </span>
            ))}
          </div>
        </div>
        <div className="hero-figure">
          <img
            src={HERO_IMG}
            alt="Graduates celebrating"
            onError={(e) => {
              if (e.currentTarget.src !== HERO_IMG_FALLBACK) e.currentTarget.src = HERO_IMG_FALLBACK;
            }}
          />
          <div className="float-badge b1">
            <div className="fb-top">Any degree</div>
            <div className="fb-sub">Commerce · Arts · Science · Law...</div>
          </div>
          <div className="float-badge b2">
            <div className="fb-top">Live AI</div>
            <div className="fb-sub">Answers for your exact background</div>
          </div>
          <div className="float-badge b3">
            <div className="fb-top">9 tools</div>
            <div className="fb-sub">Explore · compare · plan</div>
          </div>
        </div>
      </header>
    </div>
  );
}
