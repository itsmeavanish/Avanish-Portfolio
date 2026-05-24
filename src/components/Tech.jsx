import React from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { staggerItem, fadeIn, wordRevealContainer, wordRevealChild } from "../utils/motion";
import { styles } from "../styles";

const categories = [
  {
    title: "AI & LLM Orchestration",
    skills: ["LangChain", "LangGraph", "RAG Pipelines", "LLMs", "n8n", "Agentic AI"],
    color: "indigo"
  },
  {
    title: "Backend & Systems",
    skills: ["Node JS", "PostgreSQL", "MongoDB", "Redis", "Apache Kafka", "AWS", "Docker", "WebSockets"],
    color: "emerald"
  },
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "Java"],
    color: "blue"
  },
  {
    title: "Frontend & UI",
    skills: ["React JS", "Next.js", "Three JS", "Tailwind CSS", "git"],
    color: "amber"
  }
];

const Tech = () => {
  const getSkillData = (name) => {
    const tech = technologies.find((t) => t.name.toLowerCase() === name.toLowerCase());
    if (tech) return tech;
    return { name, icon: null };
  };

  const getGlowClass = (color) => {
    switch (color) {
      case "indigo": return "hover:border-indigo-500/30 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.15)]";
      case "blue": return "hover:border-blue-500/30 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)]";
      case "emerald": return "hover:border-emerald-500/30 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.15)]";
      case "amber": return "hover:border-amber-500/30 hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.15)]";
      default: return "hover:border-white/20";
    }
  };

  const getBadgeClass = (color) => {
    switch (color) {
      case "indigo": return "hover:border-indigo-500/40 hover:bg-indigo-500/[0.04] hover:text-indigo-200";
      case "blue": return "hover:border-blue-500/40 hover:bg-blue-500/[0.04] hover:text-blue-200";
      case "emerald": return "hover:border-emerald-500/40 hover:bg-emerald-500/[0.04] hover:text-emerald-200";
      case "amber": return "hover:border-amber-500/40 hover:bg-amber-500/[0.04] hover:text-amber-200";
      default: return "hover:border-white/20 hover:bg-white/5";
    }
  };

  return (
    <div className="py-10 max-w-6xl mx-auto">
      <div>
        <motion.p
          variants={fadeIn("", "", 0, 0.4)}
          className={styles.sectionSubText}
        >
          My Technical Arsenal
        </motion.p>
        <motion.h2
          variants={wordRevealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className={`${styles.sectionHeadText} mt-1 mb-10`}
        >
          {"Skills.".split(" ").map((word, i) => (
            <motion.span key={i} variants={wordRevealChild} className="inline-block mr-[0.3em]">
              {word}
            </motion.span>
          ))}
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat) => (
          <motion.div
            key={cat.title}
            variants={staggerItem}
            className={`group relative rounded-3xl p-6 sm:p-8 bg-[#0d0a1f]/60 border border-white/[0.06] backdrop-blur-md transition-all duration-500 ${getGlowClass(cat.color)}`}
          >
            {/* Ambient Background Glow Orb */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] pointer-events-none opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-500 ${
              cat.color === "indigo" ? "bg-indigo-500" :
              cat.color === "blue" ? "bg-blue-500" :
              cat.color === "emerald" ? "bg-emerald-500" : "bg-amber-500"
            }`} />

            <h3 className="text-white text-[16px] sm:text-[18px] font-bold tracking-tight mb-6 flex items-center gap-2 select-none">
              <span className={`w-2.5 h-2.5 rounded-full ${
                cat.color === "indigo" ? "bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)]" :
                cat.color === "blue" ? "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" :
                cat.color === "emerald" ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]" : 
                "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.6)]"
              }`} />
              {cat.title}
            </h3>

            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skillName) => {
                const skill = getSkillData(skillName);
                if (!skill) return null;

                return (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl border border-white/[0.05] bg-white/[0.02] text-slate-300 text-[13px] sm:text-[14px] font-medium transition-all duration-300 ${getBadgeClass(cat.color)}`}
                  >
                    {skill.icon ? (
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-5 h-5 object-contain select-none"
                        loading="lazy"
                      />
                    ) : (
                      <span className={`w-2 h-2 rounded-full shrink-0 ${
                        cat.color === "indigo" ? "bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.6)]" :
                        cat.color === "emerald" ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" :
                        cat.color === "blue" ? "bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]" : 
                        "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
                      }`} />
                    )}
                    <span className="select-none">{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "");
