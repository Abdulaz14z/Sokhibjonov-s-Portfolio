import { useEffect, useState } from "react";
import { translations } from "./i18n/translations.js";
import { skills } from "./data/constants.js";
import { AnimatedSection } from "./components/AnimatedSection.jsx";
import { HeroPhoto3D } from "./components/HeroPhoto3D.jsx";
import { Scene3D } from "./components/Scene3D.jsx";
import { TiltCard } from "./components/TiltCard.jsx";
import "./styles/portfolio.css";

export default function Portfolio() {
  const [lang, setLang] = useState("uz");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", surname: "", age: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const t = translations[lang];

  const handleSend = async () => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 1400));
    const subject = encodeURIComponent(`Yangi xabar: ${formData.name} ${formData.surname}`);
    const body = encodeURIComponent(
      `Ism: ${formData.name}\nFamiliya: ${formData.surname}\nYosh: ${formData.age}\nTelefon: ${formData.phone}\n\nXabar:\n${formData.message}`
    );
    window.open(`mailto:abdulazizsokhibjonov@gmail.com?subject=${subject}&body=${body}`);
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="portfolio-3d">
      <Scene3D />
      {/* NAV */}
      <nav className="site-nav site-nav--3d">
        <div className="nav-inner">
          <div className="nav-logo">
            <span style={{ color: "#c9a96e" }}>A.</span>
            <span style={{ color: "#e8e0d4" }}>Sohibjonov</span>
          </div>

          {/* Desktop nav */}
          <div className="desktop-nav">
            {["about", "projects", "contact"].map((s) => (
              <button key={s} className="nav-link" onClick={() => scrollTo(s)}>{t.nav[s]}</button>
            ))}
            <div style={{ display: "flex", gap: 4 }}>
              {["uz", "en", "ru"].map((l) => (
                <button key={l} className={`lang-btn ${lang === l ? "active" : ""}`} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
              ))}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className={`hamburger${menuOpen ? " is-open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={menuOpen}
          >
            <span className="hamburger__bar" />
            <span className="hamburger__bar" />
            <span className="hamburger__bar" />
          </button>
        </div>
        <div className={`mobile-menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
          {["about", "projects", "contact"].map((s) => (
            <button key={s} type="button" className="nav-link mobile-menu__link" onClick={() => scrollTo(s)}>
              {t.nav[s]}
            </button>
          ))}
          <div className="mobile-menu__langs">
            {["uz", "en", "ru"].map((l) => (
              <button
                key={l}
                type="button"
                className={`lang-btn${lang === l ? " active" : ""}`}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="section-3d hero-section-3d">
        <div className="section-inner">
          <div className="hero-grid hero-grid--3d">
            <AnimatedSection className="hero-copy-3d">
              <div className="mono hero-eyebrow">◆ {t.hero.greeting}</div>
              <h1 className="hero-title hero-title--3d hero-title--bold">Abdulaziz</h1>
              <h1 className="hero-title hero-title--3d hero-title--light">Sohibjonov</h1>
              <div className="hero-role-row">
                <div className="section-line" />
                <span className="mono hero-role">{t.hero.title}</span>
              </div>
              <p className="mono hero-sub">{t.hero.subtitle}</p>
              <div className="hero-actions">
                <button type="button" className="btn-primary btn-3d" onClick={() => scrollTo("projects")}>
                  {t.hero.cta} →
                </button>
                <button type="button" className="btn-secondary btn-3d" onClick={() => scrollTo("contact")}>
                  {t.hero.contactBtn}
                </button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="hero-visual-3d">
              <HeroPhoto3D />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-3d section-3d--alt">
        <div className="section-inner">
          <AnimatedSection>
            <div style={{ marginBottom: 64 }}>
              <div className="section-line" />
              <span className="mono" style={{ color: "#c9a96e", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>01 / {t.about.title}</span>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 600, marginTop: 12, letterSpacing: "-0.02em" }}>{t.about.title}</h2>
            </div>
          </AnimatedSection>

          <div className="about-grid">
            <AnimatedSection delay={0.1} className="about-main">
              <p style={{ fontSize: "1.2rem", lineHeight: 1.8, color: "#c4baa8", marginBottom: 40, fontStyle: "italic" }}>
                {t.about.description}
              </p>

              {/* Stats */}
              <div className="stats-grid">
                {[
                  { val: t.about.exp, label: t.about.expLabel },
                  { val: t.about.projects, label: t.about.projectsLabel },
                  { val: t.about.clients, label: t.about.clientsLabel },
                ].map((s, i) => (
                  <AnimatedSection key={i} delay={0.2 + i * 0.1}>
                    <TiltCard className="stat-box stat-box--3d">
                      <div className="stat-val">{s.val}</div>
                      <div className="mono stat-label">{s.label}</div>
                    </TiltCard>
                  </AnimatedSection>
                ))}
              </div>

              {/* Skills */}
              <div className="about-skills">
                <div className="mono" style={{ color: "#a09880", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>{t.about.skills}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {skills.map((skill, i) => (
                    <AnimatedSection key={skill} delay={0.3 + i * 0.05}>
                      <span className="skill-tag">{skill}</span>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="about-info">
              <TiltCard className="card-box about-info-card card-box--3d">
                <div style={{ position: "absolute", top: -1, left: 40, right: 40, height: 2, background: "linear-gradient(90deg, transparent, #c9a96e, transparent)" }} />
                <div className="mono" style={{ color: "#c9a96e", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24 }}>{t.about.info.title}</div>
                {[
                  [t.about.info.name, t.about.info.values.name],
                  [t.about.info.role, t.about.info.values.role],
                  [t.about.info.location, t.about.info.values.location],
                  [t.about.info.email, t.about.info.values.email],
                  [t.about.info.experience, t.about.info.values.experience],
                ].map(([k, v]) => (
                  <div key={k} className="info-row">
                    <span className="mono" style={{ color: "#a09880", fontSize: "0.7rem", letterSpacing: "0.05em" }}>{k}</span>
                    <span style={{ color: "#e8e0d4", fontSize: "0.9rem", textAlign: "right", wordBreak: "break-all" }}>{v}</span>
                  </div>
                ))}
              </TiltCard>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-3d section-3d--grid">
        <div className="section-inner">
          <AnimatedSection>
            <div style={{ marginBottom: 64 }}>
              <div className="section-line" />
              <span className="mono" style={{ color: "#c9a96e", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>02 / {t.projects.title}</span>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 600, marginTop: 12, letterSpacing: "-0.02em" }}>{t.projects.title}</h2>
              <p style={{ color: "#a09880", marginTop: 12, fontStyle: "italic" }}>{t.projects.subtitle}</p>
            </div>
          </AnimatedSection>

          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {t.projects.cards.map((card, i) => (
              <AnimatedSection key={i} delay={0.1 * (i % 3)}>
                <TiltCard className="project-card project-card--3d">
                  <div className="project-card__head">
                    <div className="project-icon-3d">{["⚡", "🤖", "🎨", "📋", "📊", "📚"][i]}</div>
                    <div className="mono project-num">Project {String(i + 1).padStart(2, "0")}</div>
                    <h3 className="project-title">{card.title}</h3>
                  </div>
                  <div className="project-tags">
                    {card.tech.split(" · ").map((tech) => (
                      <span key={tech} className="mono project-tag">{tech}</span>
                    ))}
                  </div>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-3d section-3d--alt">
        <div className="section-inner">
          <AnimatedSection>
            <div style={{ marginBottom: 64 }}>
              <div className="section-line" />
              <span className="mono" style={{ color: "#c9a96e", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>03 / {t.contact.title}</span>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 600, marginTop: 12, letterSpacing: "-0.02em" }}>{t.contact.title}</h2>
              <p style={{ color: "#a09880", marginTop: 12, fontStyle: "italic" }}>{t.contact.subtitle}</p>
            </div>
          </AnimatedSection>

          <div className="contact-grid">
            {/* Social */}
            <AnimatedSection delay={0.1} className="contact-social">
              <div className="contact-social-head">
                <div className="mono contact-social-title">
                  {t.contact.social}
                </div>

                <div className="social-icons contact-social-icons">
                {/* Telegram */}
                <a href="#" className="social-icon" title="Telegram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="#" className="social-icon" title="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                {/* Facebook */}
                <a href="#" className="social-icon" title="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                </div>
              </div>

              <div className="contact-social-email" style={{ background: "rgba(201,169,110,0.04)", border: "1px solid rgba(201,169,110,0.15)", padding: 32, position: "relative" }}>
                <div style={{ position: "absolute", top: -1, left: 20, right: 20, height: 1, background: "linear-gradient(90deg, transparent, #c9a96e, transparent)" }} />
                <div className="mono" style={{ color: "#c9a96e", fontSize: "0.65rem", letterSpacing: "0.15em", marginBottom: 16 }}>// email</div>
                <a href="mailto:abdulazizsokhibjonov@gmail.com" style={{ color: "#e8e0d4", textDecoration: "none", fontSize: "0.95rem", wordBreak: "break-all", transition: "color 0.3s" }}
                  onMouseEnter={e => e.target.style.color = "#c9a96e"}
                  onMouseLeave={e => e.target.style.color = "#e8e0d4"}>
                  abdulazizsokhibjonov@gmail.com
                </a>
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection delay={0.2} className="contact-form-wrap">
              <TiltCard className="card-box contact-form-card card-box--3d">
                <div className="card-box__accent card-box__accent--wide" />

                <div className="contact-form-row">
                  <input className="input-field" placeholder={t.contact.form.name} value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                  <input className="input-field" placeholder={t.contact.form.surname} value={formData.surname} onChange={e => setFormData({ ...formData, surname: e.target.value })} />
                </div>
                <div className="contact-form-row">
                  <input className="input-field" placeholder={t.contact.form.age} type="number" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} />
                  <input className="input-field" placeholder={t.contact.form.phone} type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                </div>
                <textarea className="input-field contact-form-message" placeholder={t.contact.form.message} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />

                <button
                  className="btn-primary contact-form-submit"
                  onClick={handleSend}
                  disabled={sending}
                  style={{ width: "100%", justifyContent: "center", opacity: sending ? 0.7 : 1 }}
                >
                  {sending ? "⏳ Sending..." : sent ? "✓ Sent!" : t.contact.form.send}
                </button>

                <p className="mono contact-form-note">{t.contact.form.note}</p>
              </TiltCard>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-3d">
        <div className="mono" style={{ color: "#a09880", fontSize: "0.65rem", letterSpacing: "0.15em" }}>
          © 2024 Abdulaziz Sohibjonov · Full Stack Developer with AI
        </div>
      </footer>
    </div>
  );
}
