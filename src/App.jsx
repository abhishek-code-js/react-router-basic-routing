import {
  Routes,
  Route,
  Link,
  useLocation,
  BrowserRouter,
} from "react-router-dom";

function Home() {
  const s = {
    hero: { padding: "40px 0" },
    h1: {
      fontSize: 32,
      fontWeight: 700,
      margin: "0 0 12px",
      letterSpacing: -1,
    },
    p: { fontSize: 14, color: "#666", lineHeight: 1.7, margin: "0 0 24px" },
    card: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 },
    c: { border: "1px solid #eee", borderRadius: 8, padding: "14px" },
    ct: { fontSize: 13, fontWeight: 600, margin: "0 0 4px" },
    cs: { fontSize: 12, color: "#888", margin: 0 },
  };
  return (
    <div style={s.hero}>
      <h1 style={s.h1}>Welcome Home</h1>
      <p style={s.p}>
        React Router maps URLs to components. Navigate using the links above.
      </p>
      <div style={s.card}>
        {[
          ["⚛️", "React", "UI Library"],
          ["🛣️", "Router", "Navigation"],
          ["📦", "Vite", "Build Tool"],
        ].map(([e, t, d]) => (
          <div key={t} style={s.c}>
            <p style={s.ct}>
              {e} {t}
            </p>
            <p style={s.cs}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  const s = {
    h1: {
      fontSize: 28,
      fontWeight: 700,
      margin: "40px 0 16px",
      letterSpacing: -0.5,
    },
    p: { fontSize: 14, color: "#555", lineHeight: 1.7, marginBottom: 12 },
    tag: {
      display: "inline-block",
      fontSize: 12,
      padding: "3px 10px",
      background: "#f0f0f0",
      borderRadius: 4,
      color: "#555",
      marginRight: 6,
      marginBottom: 6,
    },
  };
  const skills = [
    "React",
    "Node.js",
    "MongoDB",
    "TypeScript",
    "JIRA",
    "SQL",
    "Docker",
  ];
  return (
    <div>
      <h1 style={s.h1}>About</h1>
      <p style={s.p}>
        Technical Product Manager with 5+ years of experience delivering SaaS
        implementations, managing roadmaps, and leading technical consulting.
      </p>
      <p style={s.p}>
        Skilled in fullstack development — React, Node, and MERN stack.
      </p>
      <div>
        {skills.map((s) => (
          <span key={s} style={s.tag}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const s = {
    h1: {
      fontSize: 28,
      fontWeight: 700,
      margin: "40px 0 20px",
      letterSpacing: -0.5,
    },
    card: {
      border: "1px solid #eee",
      borderRadius: 8,
      padding: "14px 18px",
      marginBottom: 10,
      display: "flex",
      gap: 14,
      alignItems: "center",
    },
    icon: { fontSize: 20, width: 32 },
    label: { fontSize: 12, color: "#aaa", margin: "0 0 2px" },
    val: { fontSize: 14, color: "#111", margin: 0 },
  };
  const contacts = [
    { icon: "📧", label: "Email", val: "abhishekshah2018@gmail.com" },
    { icon: "📱", label: "Phone", val: "+91 9167264501" },
    {
      icon: "💼",
      label: "LinkedIn",
      val: "linkedin.com/in/abhishekshah060893",
    },
    { icon: "📍", label: "Location", val: "Mumbai 400071" },
  ];
  return (
    <div>
      <h1 style={s.h1}>Contact</h1>
      {contacts.map((c) => (
        <div key={c.label} style={s.card}>
          <span style={s.icon}>{c.icon}</span>
          <div>
            <p style={s.label}>{c.label}</p>
            <p style={s.val}>{c.val}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Navbar() {
  const location = useLocation();
  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];
  const s = {
    nav: {
      display: "flex",
      gap: 4,
      borderBottom: "1px solid #eee",
      paddingBottom: 16,
      marginBottom: 0,
    },
    link: (active) => ({
      padding: "6px 14px",
      fontSize: 13,
      borderRadius: 6,
      textDecoration: "none",
      background: active ? "#111" : "transparent",
      color: active ? "#fff" : "#666",
    }),
  };
  return (
    <nav style={s.nav}>
      {links.map(({ to, label }) => (
        <Link key={to} to={to} style={s.link(location.pathname === to)}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default function BasicRouting() {
  const s = {
    page: {
      fontFamily: "monospace",
      maxWidth: 480,
      margin: "40px auto",
      padding: "0 24px",
      color: "#111",
    },
    tag: { fontSize: 12, color: "#aaa", marginBottom: 16 },
  };
  return (
    <BrowserRouter>
      <div style={s.page}>
        <p style={s.tag}>Basic Routing</p>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
