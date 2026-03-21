import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import {
  textVariant,
  fadeIn,
  wordRevealContainer,
  wordRevealChild,
} from "../utils/motion";

// ─── Word-by-word animated heading ───
const AnimatedHeading = ({ text, className }) => (
  <motion.h3
    variants={wordRevealContainer}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className={className}
  >
    {text.split(" ").map((word, i) => (
      <motion.span
        key={i}
        variants={wordRevealChild}
        className="inline-block mr-[0.3em]"
      >
        {word}
      </motion.span>
    ))}
  </motion.h3>
);

// ─── Image collage layout ───
const ImageCollage = ({ image, name }) => (
  <div className="grid grid-cols-3 grid-rows-2 gap-2 w-full h-full min-h-[240px] lg:min-h-full">
    {/* Main large image — spans 2 cols, 2 rows */}
    <div className="col-span-2 row-span-2 relative overflow-hidden rounded-lg">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
      />
    </div>
    {/* Top-right slot */}
    <div className="relative overflow-hidden rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
      <img
        src={image}
        alt={`${name} detail 1`}
        className="w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:opacity-90 group-hover:scale-110"
      />
    </div>
    {/* Bottom-right slot */}
    <div className="relative overflow-hidden rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
      <img
        src={image}
        alt={`${name} detail 2`}
        className="w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:opacity-90 group-hover:scale-110"
      />
    </div>
  </div>
);

// ─── Premium stacking project card ───
const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  const isEven = index % 2 === 0;
  const cardRef = useRef(null);

  // Scroll-linked scale: card shrinks slightly as next card stacks over it
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const shadowOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.4]);

  // Magnetic 3D tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [2, -2]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2, 2]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Sticky top offset — each card sticks a bit lower so they stack visually
  const stickyTop = 80 + index * 24;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      style={{
        position: "sticky",
        top: `${stickyTop}px`,
        zIndex: index + 1,
        scale,
      }}
      className="group relative w-full origin-top"
    >
      {/* Shadow overlay that appears as card gets scrolled under */}
      <motion.div
        style={{ opacity: shadowOpacity }}
        className="absolute inset-0 rounded-3xl bg-black/40 pointer-events-none z-50"
      />

      {/* Card inner with 3D tilt */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        className="relative w-full"
      >
        {/* Animated glow border */}
        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-[#915EFF]/0 via-[#915EFF]/0 to-[#915EFF]/0 group-hover:from-[#915EFF]/40 group-hover:via-[#6c3ce6]/30 group-hover:to-[#915EFF]/40 transition-all duration-700 blur-[1px] opacity-0 group-hover:opacity-100" />

        <div className="relative bg-[#0d0a1a] backdrop-blur-md border border-white/[0.06] group-hover:border-[#915EFF]/30 rounded-3xl overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_60px_-15px_rgba(145,94,255,0.2)]">
          <div
            className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} min-h-[380px] lg:min-h-[420px]`}
          >
            {/* ─── Text Content Side ─── */}
            <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
              {/* Project number */}
              <span className="text-[#915EFF]/50 text-[13px] font-mono tracking-wider uppercase mb-3">
                Project {String(index + 1).padStart(2, "0")}
              </span>

              {/* Title — shifts up on hover */}
              <h3 className="text-white font-bold text-[26px] sm:text-[32px] leading-tight group-hover:text-[#c9a8ff] group-hover:-translate-y-1 transition-all duration-500">
                {name}
              </h3>

              {/* Description */}
              <p className="mt-4 text-[#aaa6c3] text-[15px] leading-[1.7] line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                {description}
              </p>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2 opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                {tags.slice(0, 5).map((tag) => (
                  <span
                    key={`${name}-${tag.name}`}
                    className="px-3 py-1.5 rounded-full text-[12px] font-medium border border-white/10 bg-white/[0.04] text-white/80 group-hover:border-[#915EFF]/30 group-hover:bg-[#915EFF]/10 transition-all duration-300"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="mt-8 flex gap-3">
                <motion.button
                  type="button"
                  onClick={() => window.open(source_code_link, "_blank")}
                  whileHover={{
                    y: -2,
                    boxShadow: "0 8px 25px rgba(145,94,255,0.3)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 py-3 rounded-xl bg-[#915EFF] text-white text-[14px] font-semibold hover:bg-[#7c4ddb] transition-colors duration-200"
                >
                  View Project
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => window.open(source_code_link, "_blank")}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 py-3 rounded-xl border border-white/15 bg-white/[0.03] text-white text-[14px] font-semibold hover:bg-white/10 hover:border-[#915EFF]/40 transition-all duration-200 flex items-center gap-2"
                >
                  <img
                    src={github}
                    alt="github"
                    className="w-4 h-4 object-contain"
                  />
                  Source Code
                </motion.button>
              </div>
            </div>

            {/* ─── Image Side — Collage ─── */}
            <div className="flex-1 relative overflow-hidden lg:min-h-full min-h-[240px] p-3">
              {/* Gradient overlay */}
              <div
                className={`absolute inset-0 z-10 pointer-events-none ${isEven ? "bg-gradient-to-r" : "bg-gradient-to-l"} from-[#0d0a1a]/80 via-transparent to-transparent opacity-50 group-hover:opacity-20 transition-opacity duration-700`}
              />
              <ImageCollage image={image} name={name} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Section heading with word reveal ───
const SectionHeading = () => (
  <div className="mb-16">
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>My work</p>
    </motion.div>
    <AnimatedHeading
      text="Selected Projects"
      className={`${styles.sectionHeadText} mt-1`}
    />
    <motion.p
      variants={fadeIn("", "", 0.1, 0.6)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="mt-4 text-secondary text-[17px] max-w-2xl leading-[30px]"
    >
      Real-world projects showcasing my skills across full-stack development, AI
      integration, and interactive 3D experiences.
    </motion.p>
  </div>
);

const Works = () => {
  return (
    <div id="projects">
      <SectionHeading />

      {/* Stacking cards container */}
      <div className="flex flex-col">
        {projects.map((project, index) => (
          <div
            key={`project-${index}`}
            className="min-h-[460px] lg:min-h-[500px]"
          >
            <ProjectCard index={index} {...project} />
          </div>
        ))}
        {/* Extra space so last card can be scrolled past */}
        <div className="h-[20vh]" />
      </div>
    </div>
  );
};

export default SectionWrapper(Works, "");
