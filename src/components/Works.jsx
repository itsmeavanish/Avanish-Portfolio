import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { textVariant, fadeIn } from "../utils/motion";

/* ───────────────────────────────────────────────
   Case-study project showcase
   Inspired by Dennis Snellenberg & Lusion portfolios
   - Full-width alternating layout
   - Browser-frame image mockup
   - Watermark project numbers
   - Magnetic 3D tilt on hover
   - Scroll-linked parallax
   ─────────────────────────────────────────────── */

// ─── Browser frame mockup around project image ───
const BrowserFrame = ({ image, name }) => (
  <div className="relative rounded-xl overflow-hidden border border-white/[0.06] bg-[#0a0a14] shadow-2xl">
    {/* Browser chrome bar */}
    <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border-b border-white/[0.06]">
      <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
      <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
      <span className="w-3 h-3 rounded-full bg-[#28c840]" />
      <span className="ml-4 text-[11px] text-white/20 font-mono truncate">
        {name.toLowerCase().replace(/[^a-z0-9]/g, "-")}.vercel.app
      </span>
    </div>
    {/* Screenshot */}
    <div className="relative overflow-hidden aspect-[16/10]">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
      />
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </div>
  </div>
);

// ─── Single project card ───
const ProjectCard = ({ index, name, description, tags, image, source_code_link }) => {
  const isEven = index % 2 === 0;
  const cardRef = useRef(null);

  // Magnetic tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3, 3]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Scroll-linked subtle parallax for the image
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="group relative w-full"
    >
      {/* Glow border on hover */}
      <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-[#915EFF]/0 via-[#915EFF]/0 to-[#915EFF]/0 group-hover:from-[#915EFF]/30 group-hover:via-[#6c3ce6]/20 group-hover:to-[#915EFF]/30 transition-all duration-700 blur-[2px] opacity-0 group-hover:opacity-100" />

      <div className="relative rounded-3xl bg-[#0d0a1a]/90 backdrop-blur-sm border border-white/[0.05] group-hover:border-[#915EFF]/20 overflow-hidden transition-all duration-600 group-hover:shadow-[0_30px_80px_-20px_rgba(145,94,255,0.2)]">
        <div
          className={`flex flex-col ${
            isEven ? "lg:flex-row" : "lg:flex-row-reverse"
          } min-h-[400px] lg:min-h-[450px]`}
        >
          {/* ─── Text Content ─── */}
          <div className="flex-1 p-8 sm:p-10 lg:p-14 flex flex-col justify-center relative">
            {/* Watermark number */}
            <span className="absolute top-4 right-6 lg:top-8 lg:right-10 text-[100px] sm:text-[140px] font-black text-white/[0.02] leading-none select-none pointer-events-none">
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* Label */}
            <motion.span
              className="text-[#915EFF]/60 text-[12px] font-mono tracking-[0.2em] uppercase mb-4 inline-block"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Featured Project
            </motion.span>

            {/* Title */}
            <h3 className="text-white font-black text-[28px] sm:text-[34px] leading-[1.15] group-hover:text-[#e0d4ff] transition-all duration-500 group-hover:-translate-y-1">
              {name}
            </h3>

            {/* Description */}
            <p className="mt-5 text-[#8892b0] text-[15px] leading-[1.8] max-w-xl line-clamp-4 group-hover:line-clamp-none transition-all duration-500">
              {description}
            </p>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.slice(0, 6).map((tag, i) => (
                <motion.span
                  key={`${name}-${tag.name}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide border border-white/[0.06] bg-white/[0.03] text-white/60 group-hover:border-[#915EFF]/25 group-hover:bg-[#915EFF]/[0.06] group-hover:text-[#c4b5fd] transition-all duration-400"
                >
                  {tag.name}
                </motion.span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex gap-3">
              <motion.a
                href={source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  y: -3,
                  boxShadow: "0 12px 30px rgba(145,94,255,0.35)",
                }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#915EFF] to-[#7c4ddb] text-white text-[13px] font-bold tracking-wide transition-all duration-300 hover:from-[#7c4ddb] hover:to-[#6432c9]"
              >
                <FaExternalLinkAlt className="text-[11px]" />
                View Project
              </motion.a>
              <motion.a
                href={source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-white/70 text-[13px] font-bold tracking-wide hover:bg-white/[0.06] hover:border-[#915EFF]/30 hover:text-white transition-all duration-300"
              >
                <FaGithub className="text-[14px]" />
                Source Code
              </motion.a>
            </div>
          </div>

          {/* ─── Image Side ─── */}
          <div className="flex-1 relative p-4 sm:p-6 flex items-center">
            <motion.div style={{ y: imageY }} className="w-full">
              <BrowserFrame image={image} name={name} />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Section separator line ───
const Separator = ({ index }) => (
  <motion.div
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className="h-[1px] bg-gradient-to-r from-transparent via-[#915EFF]/20 to-transparent my-8 sm:my-12 origin-left"
  />
);

const Works = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <div>
      {/* Header */}
      <div className="mb-12 sm:mb-16">
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>My work</p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`${styles.sectionHeadText} mt-1`}
        >
          Selected Projects<span className="text-[#915EFF]">.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-[#8892b0] text-[16px] max-w-2xl leading-[1.8]"
        >
          Real-world projects showcasing my skills across full-stack development,
          AI integration, and interactive 3D experiences.
        </motion.p>
      </div>

      {/* Project cards */}
      <div className="flex flex-col">
        {displayedProjects.map((project, index) => (
          <div key={`project-${index}`}>
            <ProjectCard index={index} {...project} />
            {index < displayedProjects.length - 1 && <Separator index={index} />}
          </div>
        ))}
      </div>

      {projects.length > 3 && (
        <div className="flex justify-center mt-12">
          <motion.button
            onClick={() => {
              if (showAll) {
                setShowAll(false);
                const section = document.getElementById("projects");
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
    </div>
  );
};

export default SectionWrapper(Works, "projects");
