import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

/* ───────────────────────────────────────────────
   Brittany-Chiang-inspired interactive timeline
   Left: glowing vertical line + numbered nodes
   Right: glassmorphic cards with hover elevation
   ─────────────────────────────────────────────── */

const TimelineNode = ({ index, isActive, onClick }) => (
  <motion.button
    onClick={onClick}
    className="relative z-10 flex items-center justify-center"
    whileHover={{ scale: 1.2 }}
    whileTap={{ scale: 0.95 }}
  >
    {/* Outer glow ring */}
    <span
      className={`absolute w-10 h-10 rounded-full transition-all duration-500 ${
        isActive
          ? "bg-[#915EFF]/20 scale-100"
          : "bg-transparent scale-75"
      }`}
    />
    {/* Core dot */}
    <span
      className={`relative w-4 h-4 rounded-full border-2 transition-all duration-500 ${
        isActive
          ? "bg-[#915EFF] border-[#915EFF] shadow-[0_0_16px_rgba(145,94,255,0.6)]"
          : "bg-[#1a1a2e] border-white/20 hover:border-[#915EFF]/60"
      }`}
    />
    {/* Index label */}
    <span
      className={`absolute -left-10 text-[11px] font-mono font-bold transition-colors duration-300 ${
        isActive ? "text-[#915EFF]" : "text-white/20"
      }`}
    >
      {String(index + 1).padStart(2, "0")}
    </span>
  </motion.button>
);

const ExperienceCard = ({ experience, index, isActive, onClick }) => (
  <motion.div
    onClick={onClick}
    initial={{ opacity: 0, x: 60 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{
      duration: 0.7,
      delay: index * 0.12,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={`group relative cursor-pointer rounded-2xl p-[1px] transition-all duration-500 ${
      isActive
        ? "bg-gradient-to-br from-[#915EFF]/50 via-[#915EFF]/20 to-transparent"
        : "bg-gradient-to-br from-white/[0.06] to-transparent hover:from-[#915EFF]/30"
    }`}
  >
    {/* Card inner */}
    <div
      className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-500 ${
        isActive
          ? "bg-[#0d0a1f]/95 shadow-[0_20px_50px_-12px_rgba(145,94,255,0.25)]"
          : "bg-[#0d0a1f]/80 hover:bg-[#0d0a1f]/90"
      }`}
    >
      {/* Top row: icon + meta */}
      <div className="flex items-start gap-4 mb-5">
        {/* Company icon */}
        <div
          className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center border transition-all duration-500 ${
            isActive
              ? "border-[#915EFF]/40 shadow-[0_0_20px_rgba(145,94,255,0.15)]"
              : "border-white/[0.06]"
          }`}
          style={{ background: experience.iconBg }}
        >
          {experience.icon ? (
            <img
              src={experience.icon}
              alt={experience.company_name}
              className="w-8 h-8 object-contain"
            />
          ) : (
            <span className="text-xl">💼</span>
          )}
        </div>

        {/* Title + company */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-[20px] sm:text-[22px] font-bold leading-tight transition-colors duration-300 ${
              isActive ? "text-white" : "text-white/80 group-hover:text-white"
            }`}
          >
            {experience.title}
          </h3>
          <p
            className="text-[14px] font-semibold mt-1"
            style={{ color: experience.companyColor || "#a8b2d1" }}
          >
            {experience.company_name}
          </p>
        </div>

        {/* Date badge */}
        <span
          className={`hidden sm:inline-flex flex-shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.12em] border transition-all duration-500 ${
            isActive
              ? "border-[#915EFF]/30 bg-[#915EFF]/10 text-[#c4b5fd]"
              : "border-white/[0.06] bg-white/[0.02] text-white/40"
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-green-400 animate-pulse" : "bg-white/20"}`} />
          {experience.date}
        </span>
      </div>

      {/* Mobile date */}
      <span
        className={`sm:hidden inline-flex items-center gap-1.5 rounded-full px-3 py-1 mb-4 text-[11px] font-mono font-bold uppercase tracking-[0.12em] border transition-all duration-500 ${
          isActive
            ? "border-[#915EFF]/30 bg-[#915EFF]/10 text-[#c4b5fd]"
            : "border-white/[0.06] bg-white/[0.02] text-white/40"
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-green-400 animate-pulse" : "bg-white/20"}`} />
        {experience.date}
      </span>

      {/* Points with animated reveal */}
      <AnimatePresence>
        {isActive && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden space-y-3 mt-2"
          >
            {experience.points.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex items-start gap-3 text-[14px] text-[#a8b2d1] leading-[1.7]"
              >
                <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#915EFF]/60 flex-shrink-0" />
                <span>{point}</span>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Collapsed hint */}
      {!isActive && (
        <p className="text-[13px] text-white/30 mt-2 line-clamp-2">
          {experience.points[0]}
        </p>
      )}
    </div>
  </motion.div>
);

const Experience = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const displayedExperiences = showAll ? experiences : experiences.slice(0, 3);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience<span className="text-[#915EFF]">.</span>
        </h2>
      </motion.div>

      {/* Timeline layout */}
      <div className="mt-16 sm:mt-20 flex gap-6 sm:gap-10 relative">
        {/* ─── Left: Timeline Track ─── */}
        <div className="hidden md:flex flex-col items-center pt-8 relative">
          {/* Background line */}
          <div className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#915EFF]/30 via-[#915EFF]/10 to-transparent" />

          {/* Active progress line */}
          <motion.div
            className="absolute top-0 w-[2px] bg-gradient-to-b from-[#915EFF] to-[#915EFF]/40"
            animate={{
              height: `${((activeIndex + 1) / displayedExperiences.length) * 100}%`,
            }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          />

          {/* Nodes */}
          <div className="relative flex flex-col justify-between h-full py-4">
            {displayedExperiences.map((_, index) => (
              <TimelineNode
                key={index}
                index={index}
                isActive={index <= activeIndex}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>

        {/* ─── Right: Cards ─── */}
        <div className="flex-1 flex flex-col gap-5 sm:gap-6">
          {displayedExperiences.map((experience, index) => (
            <ExperienceCard
              key={index}
              experience={experience}
              index={index}
              isActive={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      {experiences.length > 3 && (
        <div className="flex justify-center mt-10">
          <motion.button
            onClick={() => {
              if (showAll) {
                setShowAll(false);
                setActiveIndex(0);
                const section = document.getElementById("work");
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              } else {
                setShowAll(true);
              }
            }}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-[#915EFF]/30 bg-[#915EFF]/10 text-[#c4b5fd] font-bold text-[14px] hover:bg-[#915EFF]/20 hover:border-[#915EFF]/50 transition-all duration-300 shadow-[0_4px_20px_rgba(145,94,255,0.15)]"
          >
            {showAll ? "See Less" : "See More"}
          </motion.button>
        </div>
      )}
    </>
  );
};

export default SectionWrapper(Experience, "work");
