import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  ExternalLink,
  FileText,
  Music,
  Phone,
  Search,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import { M3_SPRINGS, PROJECTS_DATA } from "../data/portfolio";
import { Lang, LocalizedSiteCopy, ProjectCategory, ProjectItem } from "../types";

interface ProjectsSectionProps {
  copy: LocalizedSiteCopy;
  lang: Lang;
}

const PROJECT_ICONS: Record<ProjectItem["icon"], React.ReactNode> = {
  music: <Music size={21} />,
  bell: <Bell size={21} />,
  upload: <UploadCloud size={21} />,
  file: <FileText size={21} />,
  phone: <Phone size={21} />,
  sparkles: <Sparkles size={21} />,
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ copy, lang }) => {
  const [filter, setFilter] = React.useState<ProjectCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<ProjectItem | null>(null);

  const filters: { id: ProjectCategory; label: string }[] = [
    { id: "all", label: copy.filterAll },
    { id: "android", label: copy.filterAndroid },
    { id: "web", label: copy.filterWeb },
  ];

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS_DATA.filter((p) => {
      const catOk = filter === "all" || p.category === filter;
      if (!catOk) return false;
      if (!q) return true;
      const text = `${p.title} ${p.tag} ${p.stack.join(" ")} ${p[lang].summary}`.toLowerCase();
      return text.includes(q);
    });
  }, [filter, query, lang]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <div className="section-header">
        <div>
          <div className="section-eyebrow">{copy.projectsEyebrow}</div>
          <h2 id="projects-heading" className="section-title">
            {copy.projectsTitle}
          </h2>
          <p className="section-subtitle">{copy.projectsSub}</p>
        </div>

        <div className="projects-toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
            />
          </div>

          <div className="filter-group" role="tablist" aria-label="Project Filter">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-chip ${active ? "is-selected" : ""}`}
                  onClick={() => setFilter(f.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-active-pill"
                      className="filter-pill-bg"
                      transition={M3_SPRINGS.fast}
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="tonal-card" style={{ textAlign: "center" }}>
          <p>{copy.noResults}</p>
        </div>
      ) : (
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj) => {
              const localized = proj[lang];
              return (
                <motion.button
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  whileHover={{ y: -5, borderRadius: "20px" }}
                  whileTap={{ scale: 0.97 }}
                  transition={M3_SPRINGS.default}
                  type="button"
                  className="project-card"
                  onClick={() => setSelected(proj)}
                >
                  <div className="project-top">
                    <div className={`project-icon ${proj.tone}`}>{PROJECT_ICONS[proj.icon]}</div>
                    <span className="project-tag">{proj.tag}</span>
                  </div>
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-desc">{localized.summary}</p>
                  <span className="project-cta">
                    {copy.viewDetails}
                    <ArrowRight size={15} />
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Animated M3 Expressive Modal Sheet */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={M3_SPRINGS.effects}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
          >
            <motion.div
              className="modal-sheet"
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={M3_SPRINGS.default}
            >
              <div className="modal-head">
                <div>
                  <span className="project-tag">{selected.tag}</span>
                  <h3 id="modalTitle" className="section-title" style={{ marginTop: 8 }}>
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSelected(null)}
                  aria-label={copy.modalClose}
                >
                  <X size={18} />
                </button>
              </div>

              <p style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
                {selected[lang].details}
              </p>

              <ul className="modal-features">
                {selected[lang].features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <ul className="skill-chip-list">
                {selected.stack.map((tech) => (
                  <li key={tech} className="skill-chip">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-tonal"
                  onClick={() => setSelected(null)}
                >
                  {copy.modalClose}
                </button>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} />
                  {copy.modalGithub}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
