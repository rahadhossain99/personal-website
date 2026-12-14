import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Code2,
  Copy,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  Mail,
  Monitor,
  PenTool,
  Send,
  Smartphone,
  Smile,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ExpressiveLab } from "./components/ExpressiveLab";
import { LiveClockChip, MAGIC_PALETTES, MagicPaletteOption, Navbar } from "./components/Navbar";
import { ProjectsSection } from "./components/ProjectsSection";
import { M3_SPRINGS, SITE_CONFIG, SITE_COPY } from "./data/portfolio";
import { ColorSeed, Lang, ThemeMode } from "./types";

export function App() {
  const [lang, setLang] = React.useState<Lang>(() => (localStorage.getItem("m3_react_lang") as Lang) || "bn");
  const [theme, setTheme] = React.useState<ThemeMode>(
    () => (localStorage.getItem("m3_react_theme") as ThemeMode) || "light"
  );
  const [seed, setSeed] = React.useState<ColorSeed>(
    () => (localStorage.getItem("m3_react_seed") as ColorSeed) || "indigo"
  );
  const [activeSection, setActiveSection] = React.useState("top");
  const [showFab, setShowFab] = React.useState(false);
  const [snack, setSnack] = React.useState<string | null>(null);

  const [formName, setFormName] = React.useState("");
  const [formEmail, setFormEmail] = React.useState("");
  const [formMsg, setFormMsg] = React.useState("");

  const copy = SITE_COPY[lang];

  React.useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("m3_react_lang", lang);
  }, [lang]);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("m3_react_theme", theme);
  }, [theme]);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-seed", seed);
    localStorage.setItem("m3_react_seed", seed);
  }, [seed]);

  React.useEffect(() => {
    const ids = ["top", "about", "projects", "lab", "contact"];
    const onScroll = () => {
      setShowFab(window.scrollY > 360);
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 165) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const triggerSnack = React.useCallback((message: string) => {
    setSnack(message);
    window.setTimeout(() => {
      setSnack((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SITE_CONFIG.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    triggerSnack(copy.copiedEmail);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMsg.trim()) {
      triggerSnack(copy.formError);
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formName.trim()}`);
    const body = encodeURIComponent(`Name: ${formName.trim()}\nEmail: ${formEmail.trim()}\n\n${formMsg.trim()}`);
    triggerSnack(copy.formSuccess);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setFormName("");
    setFormEmail("");
    setFormMsg("");
  };

  return (
    <>
      <svg className="sr-svg-defs" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="m3-shape-cookie" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.015 C0.56,0.015,0.59,0.068,0.648,0.083 C0.706,0.098,0.758,0.066,0.802,0.11 C0.846,0.154,0.814,0.206,0.829,0.264 C0.844,0.322,0.897,0.352,0.897,0.412 C0.897,0.472,0.985,0.44,0.985,0.5 C0.985,0.56,0.932,0.59,0.917,0.648 C0.902,0.706,0.934,0.758,0.89,0.802 C0.846,0.846,0.794,0.814,0.736,0.829 C0.678,0.844,0.648,0.897,0.588,0.897 C0.528,0.897,0.56,0.985,0.5,0.985 C0.44,0.985,0.41,0.932,0.352,0.917 C0.294,0.902,0.242,0.934,0.198,0.89 C0.154,0.846,0.186,0.794,0.171,0.736 C0.156,0.678,0.103,0.648,0.103,0.588 C0.103,0.528,0.015,0.56,0.015,0.5 C0.015,0.44,0.068,0.41,0.083,0.352 C0.098,0.294,0.066,0.242,0.11,0.198 C0.154,0.154,0.206,0.186,0.264,0.171 C0.322,0.156,0.352,0.103,0.412,0.103 C0.472,0.103,0.44,0.015,0.5,0.015 Z" />
          </clipPath>
        </defs>
      </svg>

      <Navbar
        copy={copy}
        lang={lang}
        theme={theme}
        seed={seed}
        activeSection={activeSection}
        onToggleLang={() => setLang((l) => (l === "bn" ? "en" : "bn"))}
        onToggleTheme={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        onMagicCycle={() => {
          const idx = MAGIC_PALETTES.findIndex((p) => p.id === seed);
          const next = MAGIC_PALETTES[(idx + 1) % MAGIC_PALETTES.length];
          setSeed(next.id);
          setTheme(next.recommendedMode);
          triggerSnack(lang === "bn" ? `ম্যাজিক থিম: ${next.nameBn}` : `Magic Theme: ${next.nameEn}`);
        }}
        onPickPalette={(palette: MagicPaletteOption) => {
          setSeed(palette.id);
          setTheme(palette.recommendedMode);
          triggerSnack(lang === "bn" ? `ম্যাজিক থিম: ${palette.nameBn}` : `Magic Theme: ${palette.nameEn}`);
        }}
      />

      <main id="top" className="page-shell">
        {/* SECTION 1: HERO MOMENT */}
        <motion.section
          className="hero-card"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={M3_SPRINGS.slow}
          aria-labelledby="hero-heading"
        >
          <div className="hero-grid">
            <div>
              <div className="status-row">
                <span className="status-badge">
                  <span className="pulse-dot" aria-hidden="true" />
                  {copy.statusText}
                </span>
                <LiveClockChip lang={lang} />
              </div>

              <h1 id="hero-heading" className="hero-title">
                <span className="hero-greeting">{copy.greeting}</span>
                <span className="hero-name">{copy.fullName}</span>
              </h1>

              <p className="hero-bio">{copy.heroBio}</p>

              <div className="action-group">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={M3_SPRINGS.fast}
                  href="#projects"
                  className="btn btn-primary"
                >
                  <LayoutGrid size={18} />
                  {copy.ctaProjects}
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={M3_SPRINGS.fast}
                  href="#contact"
                  className="btn btn-tonal"
                >
                  <Mail size={18} />
                  {copy.ctaContact}
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={M3_SPRINGS.fast}
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outlined"
                >
                  <Github size={18} />
                  GitHub
                </motion.a>
              </div>
            </div>

            <div className="hero-visual">
              <motion.div
                className="avatar-stage"
                whileHover={{ scale: 1.05, rotate: 6 }}
                whileTap={{ scale: 0.94, rotate: -6 }}
                transition={M3_SPRINGS.default}
              >
                <div className="avatar-halo" aria-hidden="true" />
                <div className="avatar-mask">
                  <img src="./assets/images/avatar.jpg" alt={copy.fullName} width={720} height={720} />
                </div>
                <div className="floating-tag" aria-hidden="true">
                  <Sparkles size={14} />
                  <span>M3 Expressive</span>
                </div>
              </motion.div>
            </div>
          </div>

          <figure className="hero-banner">
            <img src="./assets/images/hero-art.jpg" alt="M3 Expressive 3D Studio" width={1600} height={900} />
            <figcaption className="banner-caption">
              <span className="caption-dot" aria-hidden="true" />
              <span>{copy.bannerCaption}</span>
            </figcaption>
          </figure>

          <div className="highlights-strip">
            <div className="highlight-tile">
              <div className="tile-icon tone-primary"><Smile size={20} /></div>
              <div><h3>{copy.hl1Title}</h3><p>{copy.hl1Desc}</p></div>
            </div>
            <div className="highlight-tile">
              <div className="tile-icon tone-tertiary"><Smartphone size={20} /></div>
              <div><h3>{copy.hl2Title}</h3><p>{copy.hl2Desc}</p></div>
            </div>
            <div className="highlight-tile">
              <div className="tile-icon tone-secondary"><Code2 size={20} /></div>
              <div><h3>{copy.hl3Title}</h3><p>{copy.hl3Desc}</p></div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 2: ABOUT & PROCESS */}
        <motion.section
          id="about"
          className="section-block"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={M3_SPRINGS.slow}
          aria-labelledby="about-heading"
        >
          <div className="about-bento">
            <article className="tonal-card">
              <div className="section-eyebrow">{copy.aboutEyebrow}</div>
              <h2 id="about-heading" className="section-title">{copy.aboutTitle}</h2>
              <p>{copy.aboutP1}</p>
              <p>{copy.aboutP2}</p>
            </article>

            <figure className="studio-visual-card">
              <div className="studio-img-frame">
                <img src="./assets/images/studio-craft.jpg" alt="Design Studio" width={1600} height={900} loading="lazy" />
              </div>
              <figcaption className="studio-caption">{copy.studioCaption}</figcaption>
            </figure>
          </div>

          <div className="process-grid">
            {[
              { step: "01", title: copy.step1Title, desc: copy.step1Desc },
              { step: "02", title: copy.step2Title, desc: copy.step2Desc },
              { step: "03", title: copy.step3Title, desc: copy.step3Desc },
            ].map((item) => (
              <motion.article
                key={item.step}
                className="process-card"
                whileHover={{ y: -4 }}
                transition={M3_SPRINGS.fast}
              >
                <span className="step-badge">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* SECTION 3: SKILLS MATRIX */}
        <section id="skills" className="section-block" aria-labelledby="skills-heading">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">{copy.skillsEyebrow}</div>
              <h2 id="skills-heading" className="section-title">{copy.skillsTitle}</h2>
              <p className="section-subtitle">{copy.skillsSub}</p>
            </div>
          </div>

          <div className="skills-grid">
            {[
              {
                title: copy.sg1Title,
                tone: "tone-primary",
                icon: <Globe size={20} />,
                items: ["React 18", "TypeScript", "Vite 5", "HTML5 & CSS3", "Tailwind CSS", "WebRTC"],
              },
              {
                title: copy.sg2Title,
                tone: "tone-tertiary",
                icon: <Smartphone size={20} />,
                items: ["Kotlin", "Jetpack Compose", "Material You / M3", "App Widgets", "Flutter", "Gradle CI"],
              },
              {
                title: copy.sg3Title,
                tone: "tone-secondary",
                icon: <PenTool size={20} />,
                items: ["Framer Motion", "M3 Expressive Springs", "Shape Morphing", "Bengali Typography", "Dynamic HCT"],
              },
              {
                title: copy.sg4Title,
                tone: "tone-primary",
                icon: <Terminal size={20} />,
                items: ["GitHub Actions", "GitHub Pages", "Git Data API", "Python", "PWA & SEO"],
              },
            ].map((group) => (
              <div key={group.title} className="skill-group-card">
                <div className="skill-group-head">
                  <div className={`tile-icon ${group.tone}`}>{group.icon}</div>
                  <h3>{group.title}</h3>
                </div>
                <ul className="skill-chip-list">
                  {group.items.map((chip) => (
                    <motion.li
                      key={chip}
                      className="skill-chip"
                      whileHover={{ y: -2, borderRadius: "9999px" }}
                      transition={M3_SPRINGS.fast}
                    >
                      {chip}
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: INTERACTIVE PROJECTS */}
        <ProjectsSection copy={copy} lang={lang} />

        {/* SECTION 5: SERVICES */}
        <section className="section-block" aria-labelledby="services-heading">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">{copy.servicesEyebrow}</div>
              <h2 id="services-heading" className="section-title">{copy.servicesTitle}</h2>
            </div>
          </div>

          <div className="services-grid">
            {[
              { icon: <Monitor size={20} />, tone: "tone-primary", title: copy.srv1Title, desc: copy.srv1Desc },
              { icon: <Smartphone size={20} />, tone: "tone-tertiary", title: copy.srv2Title, desc: copy.srv2Desc },
              { icon: <Layers size={20} />, tone: "tone-secondary", title: copy.srv3Title, desc: copy.srv3Desc },
            ].map((srv) => (
              <motion.article
                key={srv.title}
                className="service-card"
                whileHover={{ y: -4 }}
                transition={M3_SPRINGS.fast}
              >
                <div className={`tile-icon ${srv.tone}`}>{srv.icon}</div>
                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SECTION 6: JOURNEY TIMELINE */}
        <section className="section-block" aria-labelledby="journey-heading">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">{copy.journeyEyebrow}</div>
              <h2 id="journey-heading" className="section-title">{copy.journeyTitle}</h2>
            </div>
          </div>

          <div className="timeline">
            {[
              { badge: copy.j1Badge, title: copy.j1Title, desc: copy.j1Desc },
              { badge: copy.j2Badge, title: copy.j2Title, desc: copy.j2Desc },
              { badge: copy.j3Badge, title: copy.j3Title, desc: copy.j3Desc },
            ].map((item) => (
              <article key={item.badge} className="timeline-item">
                <span className="timeline-pill">{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 7: INTERACTIVE M3 EXPRESSIVE LAB */}
        <ExpressiveLab copy={copy} />

        {/* SECTION 8: CONTACT HUB */}
        <section id="contact" className="section-block" aria-labelledby="contact-heading">
          <div className="contact-grid">
            <div className="contact-info-card">
              <div>
                <div className="section-eyebrow">{copy.contactEyebrow}</div>
                <h2 id="contact-heading" className="section-title">{copy.contactTitle}</h2>
                <p style={{ marginTop: 10 }}>{copy.contactDesc}</p>
                <p style={{ marginTop: 14, fontWeight: 700 }}>{SITE_CONFIG.email}</p>
              </div>

              <div className="social-stack">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  transition={M3_SPRINGS.fast}
                  type="button"
                  className="btn btn-primary"
                  onClick={copyEmail}
                >
                  <Copy size={17} />
                  {copy.copyEmail}
                </motion.button>

                <motion.a
                  whileTap={{ scale: 0.95 }}
                  transition={M3_SPRINGS.fast}
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="btn btn-outlined"
                >
                  <Mail size={17} />
                  {copy.directEmail}
                </motion.a>

                <motion.a
                  whileTap={{ scale: 0.95 }}
                  transition={M3_SPRINGS.fast}
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outlined"
                >
                  <Github size={17} />
                  {SITE_CONFIG.githubHandle}
                </motion.a>
              </div>
            </div>

            <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <label htmlFor="fieldName">{copy.formName}</label>
                <input
                  id="fieldName"
                  type="text"
                  className="m3-input"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="fieldEmail">{copy.formEmail}</label>
                <input
                  id="fieldEmail"
                  type="email"
                  className="m3-input"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label htmlFor="fieldMsg">{copy.formMessage}</label>
                <textarea
                  id="fieldMsg"
                  className="m3-input"
                  value={formMsg}
                  onChange={(e) => setFormMsg(e.target.value)}
                  required
                />
              </div>
              <div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  transition={M3_SPRINGS.fast}
                  type="submit"
                  className="btn btn-primary"
                >
                  <Send size={17} />
                  {copy.formSend}
                </motion.button>
              </div>
            </form>
          </div>
        </section>

        <footer className="site-footer">
          <p>{copy.footerText}</p>
        </footer>
      </main>

      {/* Scroll-to-Top FAB */}
      <AnimatePresence>
        {showFab && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            whileHover={{ borderRadius: "9999px", y: -3 }}
            transition={M3_SPRINGS.fast}
            type="button"
            className="scroll-fab"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
          >
            <ArrowUp size={21} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* M3 Inverse Snackbar */}
      <AnimatePresence>
        {snack && (
          <motion.div
            className="snackbar"
            initial={{ opacity: 0, x: "-50%", y: 40, scale: 0.94 }}
            animate={{ opacity: 1, x: "-50%", y: 0, scale: 1 }}
            exit={{ opacity: 0, x: "-50%", y: 30, scale: 0.94 }}
            transition={M3_SPRINGS.fast}
            role="status"
            aria-live="polite"
          >
            {snack}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
