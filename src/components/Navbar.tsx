import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, FolderGit2, Home, Mail, Moon, Sparkles, Sun, User, Wand2 } from "lucide-react";
import { M3_SPRINGS } from "../data/portfolio";
import { ColorSeed, Lang, LocalizedSiteCopy, ThemeMode } from "../types";

export interface MagicPaletteOption {
  id: ColorSeed;
  nameBn: string;
  nameEn: string;
  recommendedMode: ThemeMode;
  swatches: [string, string, string];
}

export const MAGIC_PALETTES: MagicPaletteOption[] = [
  {
    id: "indigo",
    nameBn: "ইন্ডিগো ব্লুম",
    nameEn: "Indigo Bloom",
    recommendedMode: "light",
    swatches: ["#4B46A2", "#E3E0FF", "#A6523C"],
  },
  {
    id: "blush",
    nameBn: "কোরাল ও ল্যাভেন্ডার",
    nameEn: "Coral & Lavender",
    recommendedMode: "light",
    swatches: ["#DF4A32", "#E9C7FF", "#FFF0F3"],
  },
  {
    id: "cyber",
    nameBn: "সাইবার লাইম ও ভায়োলেট",
    nameEn: "Cyber Lime & Violet",
    recommendedMode: "dark",
    swatches: ["#85F45D", "#D4B5FF", "#0B0C0E"],
  },
  {
    id: "amber",
    nameBn: "সোলার অ্যাম্বার",
    nameEn: "Solar Amber",
    recommendedMode: "light",
    swatches: ["#FDB827", "#E25B14", "#FFF4E6"],
  },
  {
    id: "goldnight",
    nameBn: "অবসিডিয়ান গোল্ড",
    nameEn: "Obsidian Gold",
    recommendedMode: "dark",
    swatches: ["#F7D100", "#E6F06A", "#0E0D07"],
  },
  {
    id: "matcha",
    nameBn: "মাচা লাইম",
    nameEn: "Matcha Lime",
    recommendedMode: "light",
    swatches: ["#4E9F1D", "#F7EC77", "#F4FBE0"],
  },
  {
    id: "coral",
    nameBn: "সানসেট কোরাল",
    nameEn: "Sunset Coral",
    recommendedMode: "light",
    swatches: ["#BA1A20", "#FFDAD6", "#735B2E"],
  },
];

interface NavbarProps {
  copy: LocalizedSiteCopy;
  lang: Lang;
  theme: ThemeMode;
  seed: ColorSeed;
  activeSection: string;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onMagicCycle: () => void;
  onPickPalette: (palette: MagicPaletteOption) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  copy,
  lang,
  theme,
  seed,
  activeSection,
  onToggleLang,
  onToggleTheme,
  onMagicCycle,
  onPickPalette,
}) => {
  const [pickerOpen, setPickerOpen] = React.useState(false);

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

          <div className="bar-controls" style={{ position: "relative" }}>
            {/* Expressive Magic Button (Cycles through curated multi-color palettes) */}
            <motion.button
              type="button"
              className="magic-pill-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.92 }}
              transition={M3_SPRINGS.fast}
              onClick={() => {
                onMagicCycle();
                setPickerOpen(true);
              }}
              aria-label={copy.magicBtn}
              title={copy.magicBtn}
            >
              <Wand2 size={16} />
              <span>{copy.magicBtn}</span>
            </motion.button>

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

            {/* Magic Palette Popover */}
            <AnimatePresence>
              {pickerOpen && (
                <motion.div
                  className="magic-popover"
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.94 }}
                  transition={M3_SPRINGS.fast}
                >
                  <div className="magic-popover-head">
                    <span>{lang === "bn" ? "ম্যাজিক কালার থিম" : "Magic Color Themes"}</span>
                    <button
                      type="button"
                      className="magic-close-mini"
                      onClick={() => setPickerOpen(false)}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="magic-palette-list">
                    {MAGIC_PALETTES.map((p) => {
                      const active = seed === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          className={`magic-palette-row ${active ? "is-active" : ""}`}
                          onClick={() => onPickPalette(p)}
                        >
                          <span className="magic-swatches" aria-hidden="true">
                            {p.swatches.map((hex) => (
                              <span key={hex} style={{ background: hex }} />
                            ))}
                          </span>
                          <span className="magic-name">{lang === "bn" ? p.nameBn : p.nameEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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
