import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { M3_SPRINGS } from "../data/portfolio";
import { LocalizedSiteCopy, SpringPresetKey } from "../types";

interface ExpressiveLabProps {
  copy: LocalizedSiteCopy;
}

const SHAPE_STEPS = [0, 4, 8, 12, 16, 20, 28, 32, 48, 78];

export const ExpressiveLab: React.FC<ExpressiveLabProps> = ({ copy }) => {
  const [stepIdx, setStepIdx] = React.useState(6);
  const [springKey, setSpringKey] = React.useState<SpringPresetKey>("default");
  const [bounceCount, setBounceCount] = React.useState(0);

  const px = SHAPE_STEPS[stepIdx] ?? 28;
  const radiusLabel = px === 78 ? "Full" : `${px}dp`;
  const activeSpring = M3_SPRINGS[springKey];

  return (
    <section id="lab" className="section-block" aria-labelledby="lab-heading">
      <div className="lab-card">
        <div className="lab-controls">
          <div>
            <div className="section-eyebrow">{copy.labEyebrow}</div>
            <h2 id="lab-heading" className="section-title">
              {copy.labTitle}
            </h2>
            <p className="section-subtitle">{copy.labDesc}</p>
          </div>

          <div className="lab-slider-wrap">
            <div className="lab-slider-label">
              <span>{copy.labRadiusLabel}</span>
              <span>{radiusLabel}</span>
            </div>
            <input
              type="range"
              className="m3-range"
              min={0}
              max={SHAPE_STEPS.length - 1}
              step={1}
              value={stepIdx}
              onChange={(e) => setStepIdx(Number(e.target.value))}
              aria-label={copy.labRadiusLabel}
            />
          </div>

          <div className="lab-slider-wrap">
            <span style={{ fontSize: "0.9rem", fontWeight: 700 }}>{copy.labSpringLabel}</span>
            <div className="filter-group" style={{ alignSelf: "flex-start" }}>
              {(["fast", "default", "slow"] as SpringPresetKey[]).map((key) => {
                const active = springKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    className={`filter-chip ${active ? "is-selected" : ""}`}
                    onClick={() => setSpringKey(key)}
                  >
                    {active && (
                      <motion.span
                        layoutId="lab-spring-pill"
                        className="filter-pill-bg"
                        transition={M3_SPRINGS.fast}
                      />
                    )}
                    {key === "fast" ? "Fast" : key === "default" ? "Default" : "Slow"}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <motion.button
              whileTap={{ scale: 0.94 }}
              transition={M3_SPRINGS.fast}
              type="button"
              className="btn btn-primary"
              onClick={() => setBounceCount((c) => c + 1)}
            >
              <Sparkles size={17} />
              {copy.labBounceBtn}
            </motion.button>
          </div>
        </div>

        <div className="lab-stage">
          <motion.div
            key={bounceCount}
            className="lab-morph-box"
            initial={{ scale: 0.84, rotate: -14 }}
            animate={{
              scale: 1,
              rotate: 0,
              borderRadius: px === 78 ? "9999px" : `${px}px`,
            }}
            whileHover={{ scale: 1.06, rotate: 6 }}
            whileTap={{ scale: 0.9, rotate: -8 }}
            transition={activeSpring}
            onClick={() => setBounceCount((c) => c + 1)}
          >
            {copy.labBoxText}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
