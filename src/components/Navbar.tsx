import React from "react";
import { motion } from "framer-motion";
import { Clock, FolderGit2, Home, Mail, Moon, Sparkles, Sun, User } from "lucide-react";
import { M3_SPRINGS } from "../data/portfolio";
import { ColorSeed, Lang, LocalizedSiteCopy, ThemeMode } from "../types";

interface NavbarProps {
  copy: LocalizedSiteCopy;
  lang: Lang;
  theme: ThemeMode;
  seed: ColorSeed;
  activeSection: string;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onSelectSeed: (seed: ColorSeed) => void;
}

const SEEDS: { id: ColorSeed; label: string }[] = [
  { id: "indigo", label: "Indigo Bloom" },
  { id: "coral", label: "Sunset Coral" },
  { id: "sage", label: "Forest Sage" },
  { id: "plum", label: "Royal Plum" },
];

export const Navbar: React.FC<NavbarProps> = ({
  copy,
  lang,
  theme,
  seed,
  activeSection,
  onToggleLang,
  onToggleTheme,
  onSelectSeed,
}) => {
  const navItems = [
    { id: "top", label: copy.navHome, icon: Home },
    { id: "about", label: copy.navAbout, icon: User },
    { id: "projects", label: copy.navProjects, icon: FolderGit2 },
    { id: "lab", label: copy.navLab, icon: Sparkles },
    { id: "contact", label: copy.navContact, icon: Mail },
  ];

  return (
    <>
      <header className="top-bar-wrap">
        <nav className="top-bar" aria-label="Primary Navigation">
          <a href="#top" className="brand-pill">
            <motion.span
              className="brand-icon"
              whileHover={{ rotate: -10, scale: 1.08 }}
              transition={M3_SPRINGS.fast}
            >
              <img src="./assets/icons/icon-192.png" alt={copy.brandName} width={30} height={30} />
            </motion.span>
            <span>{copy.brandName}</span>
          </a>

          <div className="desktop-nav">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${active ? "is-active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-pill-bg"
                      transition={M3_SPRINGS.fast}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="bar-controls">
            <div className="seed-group" role="group" aria-label="Color Seed">
              {SEEDS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`seed-dot ${seed === s.id ? "is-active" : ""}`}
                  data-seed-btn={s.id}
                  title={s.label}
                  aria-label={s.label}
                  onClick={() => onSelectSeed(s.id)}
                />
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.92 }}
              transition={M3_SPRINGS.fast}
              type="button"
              className="icon-pill-btn"
              onClick={onToggleLang}
              aria-label="Toggle language"
            >
              {lang === "bn" ? "EN" : "বাংলা"}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9, rotate: 18 }}
              transition={M3_SPRINGS.fast}
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </motion.button>
          </div>
        </nav>
      </header>

      {/* Mobile Floating M3 Bottom Navigation Bar */}
      <nav className="mobile-nav" aria-label="Mobile Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-item ${active ? "is-active" : ""}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
};

export const LiveClockChip: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [timeText, setTimeText] = React.useState("BD · --:--");

  React.useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTimeText(`BD · ${formatted}`);
      } catch {
        setTimeText("BD · GMT+6");
      }
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, [lang]);

  return (
    <span className="clock-chip" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <Clock size={13} />
      {timeText}
    </span>
  );
};
