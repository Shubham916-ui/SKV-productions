import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import PricingSection from "../components/PricingSection";
import "./Home.css";
import {
  IconMonitor,
  IconCode,
  IconSmartphone,
  IconTerminal,
  IconShoppingBag,
  IconCpu,
  IconMapPin
} from "../components/Icons";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), i * 90);
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useCounter() {
  useEffect(() => {
    const stats = document.querySelectorAll("[data-count]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const targetStr = el.dataset.count;
            const target = parseFloat(targetStr);
            const isFloat = targetStr.includes(".");
            let start = 0;
            const step = target / 60;
            const timer = setInterval(() => {
              start += step;
              if (start >= target) {
                el.textContent = isFloat ? target.toFixed(1) : target;
                clearInterval(timer);
              } else {
                el.textContent = isFloat
                  ? start.toFixed(1)
                  : Math.floor(start);
              }
            }, 25);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    stats.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function use3DTilt() {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.04, 1.04, 1.04)`;
    card.style.transition = "transform 0.08s ease-out";
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    card.style.transition = "transform 0.5s ease-out";
  };

  return { cardRef, handleMouseMove, handleMouseLeave };
}

const featuredServices = [
  {
    icon: <IconMonitor size={24} />,
    title: "Website Design",
    desc: "Pixel-perfect, responsive websites that look stunning on every screen and device.",
    tags: ["HTML/CSS", "React", "Next.js"],
  },
  {
    icon: <IconCode size={24} />,
    title: "Web App Development",
    desc: "Custom web applications built to solve real business problems with high performance.",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    icon: <IconSmartphone size={24} />,
    title: "Mobile App Development",
    desc: "Modern mobile applications for Android & iOS with smooth, intuitive performance.",
    tags: ["React Native", "Node.js", "REST APIs"],
  },
  {
    icon: <IconTerminal size={24} />,
    title: "Custom Software & Desktop Apps",
    desc: "Tailored business software and desktop apps built around your exact workflow.",
    tags: ["Electron", "TypeScript", "SQLite"],
  },
  {
    icon: <IconShoppingBag size={24} />,
    title: "E-Commerce Stores",
    desc: "Fast, secure online stores designed to deliver seamless shopping experiences.",
    tags: ["Shopify", "WooCommerce", "Custom"],
  },
  {
    icon: <IconCpu size={24} />,
    title: "AI & Automation",
    desc: "Practical AI features, automated workflows, and intelligent assistants for your business.",
    tags: ["AI Automation", "Chatbots", "APIs"],
  },
];

const featuredProjects = [
  {
    title: "Shree Shyam Polymers",
    type: "Web Apps",
    desc: "Full corporate website & product showcase for Nepal's leading plastic manufacturer.",
    image: "/shyampoly.png",
    liveUrl: "https://shyampoly.com",
    location: "Nepal",
  },
  {
    title: "Six Sigma Engineers",
    type: "Engineering / Web Apps",
    desc: "Professional corporate website for Six Sigma Engineers showcasing HVAC and engineering services.",
    image: "/SSE_image.png",
    liveUrl: "https://six-sigma-engineers.vercel.app/",
    location: "Lucknow, India",
  },
  {
    title: "EduNexus — Gamified Learning Quest",
    type: "EdTech",
    desc: "Interactive gamified learning platform with boss quizzes, XP progression, and Math Duels.",
    image: "/edunexus.png",
    liveUrl: "https://edu-nexus-v2-frontend-5zzz.vercel.app/",
    location: "India",
  },
];

const marqueeItems = [
  "Website Design",
  "Web Applications",
  "Mobile Apps",
  "Desktop Software",
  "E-Commerce",
  "AI Integration",
  "SEO Optimization",
  "UI/UX Design",
];

export default function Home() {
  useReveal();
  useCounter();
  const { cardRef, handleMouseMove, handleMouseLeave } = use3DTilt();

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Available for New Projects
          </div>
          <h1 className="hero-title">
            <span className="line l1">We Design & Build</span>
            <span className="line l2 gradient-text">Digital Products</span>
            <span className="line l3">That Actually <em>Convert.</em></span>
          </h1>
          <p className="hero-desc">
            SKV Productions crafts premium websites, web apps, mobile apps, and custom software — fast, modern, and visually stunning digital solutions for your business.
          </p>
          <div className="hero-actions">
            <Link to="/work" className="btn-primary">View Our Work →</Link>
            <Link to="/contact" className="btn-ghost">Start a Project</Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-val">
                <span data-count="15">0</span>
                <span>+</span>
              </div>
              <p>Projects Done</p>
            </div>
            <div className="stat-bar" />
            <div className="stat">
              <div className="stat-val">
                <span data-count="10">0</span>
                <span>+</span>
              </div>
              <p>Happy Clients</p>
            </div>
            <div className="stat-bar" />
            <div className="stat">
              <div className="stat-val">
                <span data-count="1.5">0</span>
                <span>+</span>
              </div>
              <p>Years Active</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div
            ref={cardRef}
            className="hero-showcase-card glass"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="showcase-header">
              <div className="showcase-status">
                <span className="status-live-dot" />
                <span className="status-live-text">SKV Production Studio</span>
              </div>
              <span className="showcase-build-tag">Verified Builds</span>
            </div>

            <div className="showcase-body">
              <div className="showcase-spotlight">
                <div className="spotlight-badge">Featured Client Deployment</div>
                <h3 className="spotlight-title">Shree Shyam Polymers Pvt. Ltd.</h3>
                <p className="spotlight-desc">Corporate portal & enterprise showcase engineered for Nepal's premier manufacturer.</p>
                <div className="spotlight-tags">
                  <span className="spotlight-tag">React / Vite</span>
                  <span className="spotlight-tag">High Performance</span>
                  <span className="spotlight-tag">Custom Domain</span>
                </div>
              </div>

              <div className="showcase-metrics-grid">
                <div className="metric-box">
                  <span className="metric-num">100%</span>
                  <span className="metric-label">Code Ownership</span>
                </div>
                <div className="metric-box">
                  <span className="metric-num">&lt; 1.2s</span>
                  <span className="metric-label">Load Speed</span>
                </div>
                <div className="metric-box">
                  <span className="metric-num">99.9%</span>
                  <span className="metric-label">Uptime Record</span>
                </div>
              </div>

              <div className="showcase-footer-status">
                <span className="footer-status-pill">
                  <span className="tick-icon">✓</span> Free 1-Yr Hosting & Domain Included
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-strip">
        <div className="marquee-track">
          <div className="marquee-inner">
            {marqueeItems.concat(marqueeItems).map((t, i) => (
              <span key={i}>
                {t}
                <span className="sep"> • </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Services Preview */}
      <section className="home-services">
        <div className="container">
          <div className="section-header">
            <div className="section-label">What We Do</div>
            <h2 className="section-title">
              Services Built for <span className="gradient-text">Impact</span>
            </h2>
            <p className="section-desc">
              Everything you need to dominate your digital presence — under one roof.
            </p>
          </div>
          <div className="services-grid">
            {featuredServices.map((s, i) => (
              <div key={i} className="svc-card glass reveal hover-lift">
                <div className="svc-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="center-cta" style={{ marginTop: "40px" }}>
            <Link to="/services" className="btn-ghost">
              See All 15 Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work Showcase */}
      <section className="home-work" style={{ padding: "80px 0" }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">Selected Work</div>
            <h2 className="section-title">
              Featured Client <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-desc">
              Explore real client projects crafted with precision, speed, and modern aesthetics.
            </p>
          </div>

          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px"
            }}
          >
            {featuredProjects.map((p, i) => (
              <div key={i} className="svc-card glass reveal hover-lift">
                <div
                  style={{
                    height: "180px",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                    marginBottom: "16px",
                    position: "relative"
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top"
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: "10px",
                      right: "10px",
                      padding: "4px 10px",
                      borderRadius: "100px",
                      background: "rgba(10,10,10,0.68)",
                      backdropFilter: "blur(10px) saturate(130%)",
                      WebkitBackdropFilter: "blur(10px) saturate(130%)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      fontSize: "10.5px",
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-mono)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    <IconMapPin size={11} /> {p.location}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: "10.5px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "6px"
                  }}
                >
                  {p.type}
                </div>
                <h3 style={{ fontSize: "18px", marginBottom: "8px", color: "#ffffff" }}>{p.title}</h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "16px" }}>
                  {p.desc}
                </p>
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "13px",
                    color: "#ffffff",
                    textDecoration: "none",
                    fontWeight: 500,
                    fontFamily: "var(--font-display)"
                  }}
                >
                  Visit Live Site ↗
                </a>
              </div>
            ))}
          </div>

          <div className="center-cta" style={{ marginTop: "40px" }}>
            <Link to="/work" className="btn-primary">
              View All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection showHeader={true} />

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-inner glass reveal">
            <div className="cta-text">
              <h2>
                Ready to build something <span className="gradient-text">extraordinary?</span>
              </h2>
              <p>
                Let us craft a website or digital product that truly represents your brand and drives real results.
              </p>
            </div>
            <Link to="/contact" className="btn-primary">
              Get Started Today →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
