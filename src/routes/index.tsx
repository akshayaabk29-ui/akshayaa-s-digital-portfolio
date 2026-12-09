import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Akshayaa B K — IT Student & Developer" },
      {
        name: "description",
        content:
          "Portfolio of Akshayaa B K, a B.Tech Information Technology student at KPRIET exploring web development, AI and cybersecurity.",
      },
      { property: "og:title", content: "Akshayaa B K — IT Student & Developer" },
      {
        property: "og:description",
        content:
          "B.Tech IT student at KPRIET, exploring web development, AI and cybersecurity.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Journey", "journey"],
  ["Projects", "projects"],
  ["Contact", "contact"],
] as const;

const skillGroups = [
  { title: "Programming", items: ["C", "Python", "Java · basics", "MySQL"] },
  { title: "Tools & platforms", items: ["VS Code", "Canva", "PowerPoint"] },
  { title: "AI exploration", items: ["Claude", "Google AI Studio"] },
  { title: "Languages", items: ["English", "Tamil"] },
] as const;

const milestones = [
  { label: "Web Vision", detail: "3rd prize", type: "Award" },
  { label: "HackACE 2026", detail: "Finalist", type: "Hackathon" },
  { label: "HackNIMA 2026", detail: "Finalist", type: "Hackathon" },
  { label: "TECKATHON ’26 · PSG", detail: "Participant", type: "Hackathon" },
  { label: "STRIDE 61", detail: "Participant", type: "Event" },
] as const;

const certifications = [
  "Cisco Packet Tracer",
  "MATLAB Statistics Onramp",
  "NSE Level 1",
  "NSE Level 2",
] as const;

export function nextTheme(theme: "dark" | "light"): "dark" | "light" {
  return theme === "dark" ? "light" : "dark";
}

const styles = `
  .portfolio {
    --page: oklch(0.15 0.035 278);
    --panel: oklch(0.195 0.036 278);
    --panel-raised: oklch(0.23 0.038 278);
    --ink: oklch(0.96 0.012 275);
    --soft-ink: oklch(0.76 0.025 275);
    --line: oklch(0.34 0.035 278 / 65%);
    --purple: oklch(0.72 0.18 294);
    --teal: oklch(0.78 0.13 188);
    --wash: color-mix(in oklab, var(--purple) 12%, transparent);
    --gradient: linear-gradient(115deg, var(--purple), var(--teal));
    min-height: 100vh;
    overflow: clip;
    background: var(--page);
    color: var(--ink);
    font-family: "DM Sans", sans-serif;
    transition: background 250ms ease, color 250ms ease;
  }
  .portfolio[data-theme="light"] {
    --page: oklch(0.975 0.009 275);
    --panel: oklch(1 0 0);
    --panel-raised: oklch(0.95 0.018 275);
    --ink: oklch(0.2 0.035 278);
    --soft-ink: oklch(0.48 0.035 278);
    --line: oklch(0.85 0.025 278 / 75%);
    --purple: oklch(0.53 0.19 294);
    --teal: oklch(0.55 0.12 188);
    --wash: color-mix(in oklab, var(--purple) 9%, transparent);
  }
  .portfolio * { box-sizing: border-box; }
  .portfolio a { color: inherit; text-decoration: none; }
  .portfolio button { color: inherit; font: inherit; }
  .portfolio .wrap { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
  .portfolio .topbar {
    position: sticky; top: 0; z-index: 20; padding: 14px 0;
    border-bottom: 1px solid var(--line);
    background: color-mix(in oklab, var(--page) 84%, transparent);
    backdrop-filter: blur(18px);
  }
  .portfolio .nav-row { display: flex; align-items: center; justify-content: space-between; gap: 22px; }
  .portfolio .brand { display: inline-flex; align-items: center; gap: 12px; min-width: max-content; }
  .portfolio .brand-mark {
    display: grid; width: 40px; height: 40px; place-items: center; border-radius: 13px;
    background: var(--gradient); color: oklch(0.14 0.025 278); font: 700 14px "Space Grotesk", sans-serif;
  }
  .portfolio .brand-copy { display: grid; gap: 1px; }
  .portfolio .brand-copy strong { font: 600 13px "Space Grotesk", sans-serif; letter-spacing: .07em; }
  .portfolio .brand-copy span { color: var(--soft-ink); font-size: 11px; }
  .portfolio .nav-links { display: flex; align-items: center; gap: 27px; }
  .portfolio .nav-links a { color: var(--soft-ink); font-size: 13px; transition: color 160ms ease; }
  .portfolio .nav-links a:hover, .portfolio .nav-links a:focus-visible { color: var(--ink); }
  .portfolio .nav-actions { display: flex; align-items: center; gap: 9px; }
  .portfolio .icon-button, .portfolio .menu-button {
    display: grid; width: 40px; height: 40px; place-items: center; border: 1px solid var(--line);
    border-radius: 50%; background: var(--panel); cursor: pointer; transition: transform 160ms ease, border-color 160ms ease;
  }
  .portfolio .icon-button:hover, .portfolio .menu-button:hover { transform: translateY(-2px); border-color: var(--purple); }
  .portfolio .menu-button { display: none; }
  .portfolio .hero { display: grid; grid-template-columns: 1.15fr .85fr; align-items: center; gap: 70px; padding: 105px 0 96px; }
  .portfolio .eyebrow { display: inline-flex; align-items: center; gap: 9px; color: var(--teal); font-size: 11px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
  .portfolio .eyebrow-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--teal); box-shadow: 0 0 14px var(--teal); }
  .portfolio h1, .portfolio h2, .portfolio h3, .portfolio p { margin-top: 0; }
  .portfolio h1 { margin: 23px 0 15px; font: 600 clamp(56px, 8.4vw, 104px)/.93 "Space Grotesk", sans-serif; letter-spacing: -.075em; }
  .portfolio .gradient-text { background: var(--gradient); background-clip: text; color: transparent; }
  .portfolio .hero-role { max-width: 580px; color: var(--soft-ink); font-size: clamp(16px, 1.9vw, 21px); line-height: 1.6; }
  .portfolio .hero-copy { max-width: 540px; margin: 20px 0 0; color: var(--soft-ink); font-size: 15px; line-height: 1.8; }
  .portfolio .hero-buttons { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
  .portfolio .button {
    display: inline-flex; min-height: 48px; align-items: center; justify-content: center; gap: 9px;
    padding: 0 18px; border: 1px solid var(--line); border-radius: 999px; background: var(--panel);
    font-size: 13px; font-weight: 600; transition: transform 160ms ease, border-color 160ms ease, background 160ms ease;
  }
  .portfolio .button:hover { transform: translateY(-2px); border-color: var(--purple); }
  .portfolio .button-primary { border-color: transparent; background: var(--gradient); color: oklch(0.13 0.025 278); }
  .portfolio .button-primary:hover { border-color: transparent; filter: saturate(1.12); }
  .portfolio .hero-visual { position: relative; min-height: 410px; display: grid; place-items: center; }
  .portfolio .orb { position: absolute; width: 300px; height: 300px; border-radius: 50%; background: var(--gradient); filter: blur(85px); opacity: .27; }
  .portfolio .route-card {
    position: relative; width: min(100%, 390px); padding: 24px; border: 1px solid var(--line); border-radius: 24px;
    background: color-mix(in oklab, var(--panel) 90%, transparent); box-shadow: 0 26px 90px color-mix(in oklab, var(--purple) 14%, transparent);
    transform: rotate(2deg); animation: card-float 6s ease-in-out infinite;
  }
  .portfolio .card-top, .portfolio .card-title-row, .portfolio .project-head, .portfolio .section-heading, .portfolio .contact-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .portfolio .tiny-label { color: var(--soft-ink); font-size: 10px; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; }
  .portfolio .live-chip { display: inline-flex; align-items: center; gap: 7px; color: var(--teal); font-size: 10px; font-weight: 700; }
  .portfolio .live-chip::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--teal); }
  .portfolio .route-line { position: relative; display: grid; gap: 18px; margin: 29px 0 25px; padding-left: 24px; }
  .portfolio .route-line::before { position: absolute; top: 10px; bottom: 10px; left: 5px; width: 1px; background: linear-gradient(var(--purple), var(--teal)); content: ""; }
  .portfolio .route-stop { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .portfolio .route-stop::before { position: absolute; left: -24px; width: 11px; height: 11px; border: 2px solid var(--purple); border-radius: 50%; background: var(--panel); content: ""; }
  .portfolio .route-stop:last-child::before { border-color: var(--teal); }
  .portfolio .route-stop strong { font-size: 13px; font-weight: 600; }
  .portfolio .route-stop span { color: var(--soft-ink); font-size: 11px; }
  .portfolio .crowd-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .portfolio .crowd-level { padding: 10px 8px; border: 1px solid var(--line); border-radius: 11px; color: var(--soft-ink); text-align: center; font-size: 10px; }
  .portfolio .crowd-level i { display: block; width: 7px; height: 7px; margin: 0 auto 6px; border-radius: 50%; background: var(--teal); }
  .portfolio .crowd-level:nth-child(2) i { background: oklch(0.78 0.14 83); }
  .portfolio .crowd-level:nth-child(3) i { background: var(--purple); }
  .portfolio .route-card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 18px; padding-top: 15px; border-top: 1px solid var(--line); color: var(--soft-ink); font-size: 11px; }
  .portfolio .route-card-footer strong { color: var(--ink); font: 600 13px "Space Grotesk", sans-serif; }
  .portfolio .float-tag { position: absolute; display: inline-flex; align-items: center; gap: 8px; padding: 11px 14px; border: 1px solid var(--line); border-radius: 13px; background: var(--panel); box-shadow: 0 16px 40px color-mix(in oklab, var(--page) 42%, transparent); font-size: 11px; }
  .portfolio .float-tag svg { color: var(--teal); }
  .portfolio .tag-top { top: 42px; right: 0; }
  .portfolio .tag-bottom { bottom: 44px; left: 0; }
  .portfolio .section { padding: 90px 0; border-top: 1px solid var(--line); scroll-margin-top: 86px; }
  .portfolio .section-heading { align-items: end; margin-bottom: 34px; }
  .portfolio .section-kicker { display: block; margin-bottom: 12px; color: var(--teal); font-size: 11px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
  .portfolio h2 { margin-bottom: 0; font: 600 clamp(34px, 5vw, 54px)/1.08 "Space Grotesk", sans-serif; letter-spacing: -.055em; }
  .portfolio .section-intro { max-width: 430px; margin: 0; color: var(--soft-ink); font-size: 14px; line-height: 1.75; }
  .portfolio .about-grid { display: grid; grid-template-columns: 1.2fr .8fr; gap: 22px; }
  .portfolio .panel { border: 1px solid var(--line); border-radius: 20px; background: var(--panel); }
  .portfolio .about-note { padding: 30px; }
  .portfolio .about-note p { max-width: 650px; margin-bottom: 0; color: var(--soft-ink); font-size: 16px; line-height: 1.9; }
  .portfolio .about-note p strong { color: var(--ink); font-weight: 600; }
  .portfolio .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .portfolio .stat { display: flex; min-height: 110px; flex-direction: column; justify-content: space-between; padding: 19px; }
  .portfolio .stat span { color: var(--soft-ink); font-size: 11px; }
  .portfolio .stat strong { font: 600 28px "Space Grotesk", sans-serif; letter-spacing: -.04em; }
  .portfolio .skills-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .portfolio .skill-card { min-height: 190px; padding: 22px; }
  .portfolio .skill-icon { display: grid; width: 40px; height: 40px; place-items: center; margin-bottom: 24px; border-radius: 13px; background: var(--wash); color: var(--purple); }
  .portfolio .skill-card h3 { margin-bottom: 13px; font: 600 16px "Space Grotesk", sans-serif; }
  .portfolio .skill-card p { margin-bottom: 0; color: var(--soft-ink); font-size: 12px; line-height: 1.9; }
  .portfolio .project-card { position: relative; overflow: hidden; padding: 35px; }
  .portfolio .project-card::after { position: absolute; top: -110px; right: -80px; width: 300px; height: 300px; border-radius: 50%; background: var(--wash); filter: blur(25px); content: ""; pointer-events: none; }
  .portfolio .project-head { position: relative; z-index: 1; align-items: start; }
  .portfolio .project-symbol { display: grid; width: 58px; height: 58px; place-items: center; border-radius: 18px; background: var(--gradient); color: oklch(0.13 0.025 278); }
  .portfolio .project-role { padding: 8px 11px; border: 1px solid var(--line); border-radius: 999px; color: var(--soft-ink); font-size: 11px; }
  .portfolio .project-card h3 { position: relative; z-index: 1; margin: 25px 0 9px; font: 600 32px "Space Grotesk", sans-serif; letter-spacing: -.05em; }
  .portfolio .project-lede { position: relative; z-index: 1; max-width: 660px; color: var(--soft-ink); font-size: 15px; line-height: 1.8; }
  .portfolio .feature-grid { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 28px 0; }
  .portfolio .feature { min-height: 82px; padding: 14px; border: 1px solid var(--line); border-radius: 13px; background: color-mix(in oklab, var(--panel) 82%, transparent); }
  .portfolio .feature svg { display: block; margin-bottom: 10px; color: var(--teal); }
  .portfolio .feature span { color: var(--soft-ink); font-size: 11px; }
  .portfolio .project-actions { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 18px; padding-top: 22px; border-top: 1px solid var(--line); }
  .portfolio .project-actions p { margin: 0; color: var(--soft-ink); font-size: 12px; }
  .portfolio .journey-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 22px; }
  .portfolio .journey-card { padding: 25px; }
  .portfolio .journey-card h3 { margin: 17px 0 4px; font: 600 19px "Space Grotesk", sans-serif; }
  .portfolio .journey-card p { margin-bottom: 0; color: var(--soft-ink); font-size: 13px; line-height: 1.75; }
  .portfolio .journey-card .duration { color: var(--teal); font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
  .portfolio .achievement-list { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .portfolio .achievement { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px; padding: 14px; border: 1px solid var(--line); border-radius: 13px; background: var(--panel); }
  .portfolio .achievement strong { display: block; overflow: hidden; font-size: 12px; text-overflow: ellipsis; white-space: nowrap; }
  .portfolio .achievement span { display: block; margin-top: 4px; color: var(--soft-ink); font-size: 10px; }
  .portfolio .achievement em { color: var(--teal); font-size: 10px; font-style: normal; }
  .portfolio .cert-card { margin-top: 22px; padding: 25px; }
  .portfolio .cert-card h3 { margin: 0 0 17px; font: 600 16px "Space Grotesk", sans-serif; }
  .portfolio .cert-list { display: flex; flex-wrap: wrap; gap: 9px; }
  .portfolio .cert { padding: 9px 12px; border: 1px solid var(--line); border-radius: 999px; color: var(--soft-ink); font-size: 11px; }
  .portfolio .contact-box { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 30px; padding: 38px; border: 1px solid var(--line); border-radius: 22px; background: radial-gradient(ellipse at 100% 0%, var(--wash), transparent 55%), var(--panel); }
  .portfolio .contact-box h2 { max-width: 580px; }
  .portfolio .contact-box p { max-width: 470px; margin: 15px 0 0; color: var(--soft-ink); font-size: 14px; line-height: 1.8; }
  .portfolio .contact-links { display: grid; gap: 10px; min-width: 240px; }
  .portfolio .contact-link { display: flex; align-items: center; gap: 11px; color: var(--soft-ink) !important; font-size: 12px; transition: color 160ms ease; }
  .portfolio .contact-link:hover { color: var(--ink) !important; }
  .portfolio .contact-link svg { color: var(--teal); }
  .portfolio footer { padding: 27px 0 32px; border-top: 1px solid var(--line); color: var(--soft-ink); font-size: 11px; }
  .portfolio .footer-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .portfolio .back-top { display: inline-flex; align-items: center; gap: 7px; }
  .portfolio a:focus-visible, .portfolio button:focus-visible { outline: 2px solid var(--teal); outline-offset: 4px; }
  @keyframes card-float { 0%, 100% { transform: translateY(0) rotate(2deg); } 50% { transform: translateY(-9px) rotate(1deg); } }
  @media (max-width: 920px) {
    .portfolio .hero { grid-template-columns: 1fr .8fr; gap: 30px; padding: 80px 0; }
    .portfolio .hero-visual { min-height: 350px; }
    .portfolio .skills-grid { grid-template-columns: repeat(2, 1fr); }
    .portfolio .feature-grid { grid-template-columns: repeat(3, 1fr); }
  }
  @media (max-width: 700px) {
    .portfolio .wrap { width: min(100% - 34px, 540px); }
    .portfolio .topbar { padding: 10px 0; }
    .portfolio .nav-links { position: absolute; top: calc(100% + 1px); right: 17px; left: 17px; display: none; align-items: stretch; gap: 0; padding: 8px 14px; border: 1px solid var(--line); border-radius: 15px; background: var(--panel); box-shadow: 0 18px 40px color-mix(in oklab, var(--page) 40%, transparent); }
    .portfolio .nav-links.is-open { display: grid; }
    .portfolio .nav-links a { padding: 12px 4px; border-bottom: 1px solid var(--line); }
    .portfolio .nav-links a:last-child { border-bottom: 0; }
    .portfolio .menu-button { display: grid; }
    .portfolio .hero { grid-template-columns: 1fr; gap: 28px; padding: 68px 0 62px; }
    .portfolio h1 { font-size: clamp(58px, 15vw, 88px); }
    .portfolio .hero-visual { min-height: 350px; }
    .portfolio .route-card { max-width: 360px; }
    .portfolio .tag-top { right: 1px; }
    .portfolio .tag-bottom { left: 1px; }
    .portfolio .section { padding: 66px 0; }
    .portfolio .section-heading { display: grid; align-items: start; }
    .portfolio .about-grid, .portfolio .journey-grid { grid-template-columns: 1fr; }
    .portfolio .project-card { padding: 24px; }
    .portfolio .project-head { align-items: center; }
    .portfolio .feature-grid { grid-template-columns: repeat(2, 1fr); }
    .portfolio .contact-box { grid-template-columns: 1fr; padding: 26px; }
  }
  @media (max-width: 420px) {
    .portfolio .wrap { width: calc(100% - 28px); }
    .portfolio .brand-copy strong { font-size: 11px; }
    .portfolio .hero-buttons { display: grid; grid-template-columns: 1fr 1fr; }
    .portfolio .hero-buttons .button:first-child { grid-column: span 2; }
    .portfolio .stats { grid-template-columns: 1fr 1fr; }
    .portfolio .skills-grid, .portfolio .achievement-list { grid-template-columns: 1fr; }
    .portfolio .skill-card { min-height: 155px; }
    .portfolio .project-actions { align-items: start; flex-direction: column; }
    .portfolio .feature-grid { gap: 8px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .portfolio *, .portfolio *::before, .portfolio *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
  }
`;

function Index() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setHydrated(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="portfolio" data-theme={theme} data-testid={hydrated ? "portfolio-ready" : undefined}>
      <style>{styles}</style>
      <header className="topbar">
        <div className="wrap nav-row">
          <a className="brand" href="#home" aria-label="Akshayaa B K, home">
            <span className="brand-mark">AK</span>
            <span className="brand-copy">
              <strong>AKSHAYAA B K</strong>
              <span>Portfolio · Information Technology</span>
            </span>
          </a>
          <nav className={`nav-links${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button"
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={() => setTheme(nextTheme(theme))}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              className="menu-button"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div className="wrap" id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <span className="eyebrow"><i className="eyebrow-dot" /> KPRIET · SECOND-YEAR B.TECH IT</span>
            <h1 id="hero-title">Akshayaa<br /><span className="gradient-text">B K.</span></h1>
            <p className="hero-role">IT Student <span aria-hidden="true">|</span> Web Developer <span aria-hidden="true">|</span> AI &amp; Cybersecurity Enthusiast</p>
            <p className="hero-copy">Curious about building useful software and exploring the ideas shaping tomorrow’s technology.</p>
            <div className="hero-buttons">
              <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={15} /></a>
              <a className="button" href="mailto:25it011@kpriet.ac.in?subject=Resume%20request">Resume <ArrowUpRight size={15} /></a>
              <a className="button" href="#contact">Get in touch</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="RouteIQ project preview">
            <div className="orb" />
            <div className="float-tag tag-top"><Sparkles size={14} /> Ideas into impact</div>
            <article className="route-card">
              <div className="card-top"><span className="tiny-label">Featured concept</span><span className="live-chip">RouteIQ</span></div>
              <div className="card-title-row" style={{ marginTop: 18 }}><strong style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: 20 }}>Plan past the rush.</strong><RouteIcon size={20} color="var(--teal)" /></div>
              <div className="route-line">
                <div className="route-stop"><strong>Coimbatore</strong><span>Starting point</span></div>
                <div className="route-stop"><strong>Erode</strong><span>Route destination</span></div>
              </div>
              <div className="crowd-row">
                <div className="crowd-level"><i />Low</div>
                <div className="crowd-level"><i />Medium</div>
                <div className="crowd-level"><i />High</div>
              </div>
              <div className="route-card-footer"><span>Public transport · Tamil Nadu</span><strong>RouteIQ</strong></div>
            </article>
            <div className="float-tag tag-bottom"><Code2 size={14} /> Learn · build · iterate</div>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <div><span className="section-kicker">A little about me</span><h2 id="about-title">Curiosity, meet code.</h2></div>
            <p className="section-intro">A student of technology, motivated by the process of turning questions into practical ideas.</p>
          </div>
          <div className="about-grid">
            <article className="panel about-note">
              <p>I’m <strong>Akshayaa B K</strong>, a second-year B.Tech Information Technology student at <strong>KPRIET</strong>. I enjoy exploring software development and web development, while learning more about cybersecurity and AI/ML. I’m building my skills one project, challenge and new idea at a time.</p>
            </article>
            <div className="stats">
              <article className="panel stat"><span>Current focus</span><strong>IT · Year 2</strong></article>
              <article className="panel stat"><span>Academic CGPA</span><strong className="gradient-text">8.53</strong></article>
              <article className="panel stat"><span>Exploring</span><strong>AI / ML</strong></article>
              <article className="panel stat"><span>Building with</span><strong>Code</strong></article>
            </div>
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <div><span className="section-kicker">My toolkit</span><h2 id="skills-title">Skills in progress.</h2></div>
            <p className="section-intro">The languages, tools and communication skills I’m using as I keep learning.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="panel skill-card" key={group.title}>
                <span className="skill-icon">{index === 0 ? <Code2 size={19} /> : index === 1 ? <Sparkles size={19} /> : index === 2 ? <ShieldCheck size={19} /> : <ArrowRight size={19} />}</span>
                <h3>{group.title}</h3>
                <p>{group.items.join(" · ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div><span className="section-kicker">Selected project</span><h2 id="projects-title">Ideas, put to work.</h2></div>
            <p className="section-intro">A team project exploring how AI could make public transport journeys easier to plan.</p>
          </div>
          <article className="panel project-card">
            <div className="project-head">
              <span className="project-symbol"><RouteIcon size={26} /></span>
              <span className="project-role">Team member</span>
            </div>
            <h3>RouteIQ</h3>
            <p className="project-lede">An AI public-transport crowd prediction concept for Tamil Nadu, designed to help commuters understand busy periods and consider other routes.</p>
            <div className="feature-grid">
              <div className="feature"><Sparkles size={15} /><span>Low / Medium / High crowd levels</span></div>
              <div className="feature"><RouteIcon size={15} /><span>Route prediction</span></div>
              <div className="feature"><MapPin size={15} /><span>Crowd map concept</span></div>
              <div className="feature"><ArrowDown size={15} /><span>Peak-hour insights</span></div>
              <div className="feature"><ArrowRight size={15} /><span>Alternate route suggestions</span></div>
            </div>
            <div className="project-actions">
              <p>Exploring smarter, more informed public transport choices.</p>
              <a className="button" href="https://github.com/akshayaabk29-ui" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15} /></a>
            </div>
          </article>
        </section>

        <section className="section" id="journey" aria-labelledby="journey-title">
          <div className="section-heading">
            <div><span className="section-kicker">Experience &amp; milestones</span><h2 id="journey-title">Learning by doing.</h2></div>
            <p className="section-intro">A few experiences and events that have shaped my journey so far.</p>
          </div>
          <div className="journey-grid">
            <article className="panel journey-card">
              <span className="duration">1 month</span>
              <h3>C Programming Intern</h3>
              <p>CodeAlpha · Internship</p>
              <p style={{ marginTop: 13 }}>A short internship experience focused on C programming.</p>
            </article>
            <div className="achievement-list">
              {milestones.map((item) => (
                <article className="achievement" key={item.label}>
                  <div><strong>{item.label}</strong><span>{item.detail}</span></div>
                  <em>{item.type}</em>
                </article>
              ))}
            </div>
          </div>
          <article className="panel cert-card">
            <h3>Certifications</h3>
            <div className="cert-list">{certifications.map((cert) => <span className="cert" key={cert}>{cert}</span>)}</div>
          </article>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="contact-box">
            <div>
              <span className="section-kicker">Say hello</span>
              <h2 id="contact-title">Let’s connect<br />and make something useful.</h2>
              <p>For a conversation, collaboration or resume request, reach me through any of these links.</p>
            </div>
            <div className="contact-links">
              <a className="contact-link" href="mailto:25it011@kpriet.ac.in"><Mail size={16} />25it011@kpriet.ac.in</a>
              <a className="contact-link" href="https://www.linkedin.com/in/akshayaa-kuppusamy-774100381/" target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn profile <ArrowUpRight size={13} /></a>
              <a className="contact-link" href="https://github.com/akshayaabk29-ui" target="_blank" rel="noreferrer"><Github size={16} />GitHub profile <ArrowUpRight size={13} /></a>
              <span className="contact-link"><MapPin size={16} />Erode, Tamil Nadu</span>
            </div>
          </div>
        </section>
      </div>

      <footer>
        <div className="wrap footer-row">
          <span>© Akshayaa B K · Made with curiosity.</span>
          <a className="back-top" href="#home">Back to top <ArrowUpRight size={13} /></a>
        </div>
      </footer>
    </main>
  );
}
