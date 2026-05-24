import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, staggerItem, wordRevealContainer, wordRevealChild } from "../utils/motion";
import { Download } from "lucide-react";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='w-full' tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.02} transitionSpeed={450}>
    <motion.div 
      variants={fadeIn("up", "spring", index * 0.15, 0.75)} 
      className='w-full h-full bg-glass border-glass p-8 rounded-3xl flex flex-col justify-between items-start min-h-[260px] hover-glow shadow-xl relative overflow-hidden group cursor-pointer'
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all duration-500" />
      
      {/* Decorative Index Number */}
      <span className="text-[12px] font-mono tracking-widest text-slate-500 group-hover:text-indigo-400 transition-colors duration-300 font-semibold uppercase">
        Service // 0{index + 1}
      </span>

      <div className="mt-8 flex flex-col gap-4">
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 w-fit group-hover:bg-indigo-500/15 group-hover:border-indigo-500/30 transition-all duration-300">
          <img src={icon} alt={title} className='w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300' />
        </div>
        <h3 className='text-white text-[19px] font-bold tracking-tight leading-snug group-hover:text-indigo-200 transition-colors duration-200'>{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  const quickStats = [
    "1000+ daily events",
    "PostgreSQL RAG memory",
    "Autonomous agent pipelines",
  ];

  return (
    <>
      <div>
        <motion.p
          variants={fadeIn("", "", 0, 0.4)}
          className={styles.sectionSubText}
        >
          Introduction
        </motion.p>
        <motion.h2
          variants={wordRevealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className={`${styles.sectionHeadText} mt-1`}
        >
          {"Overview.".split(" ").map((word, i) => (
            <motion.span key={i} variants={wordRevealChild} className="inline-block mr-[0.3em]">
              {word}
            </motion.span>
          ))}
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full">
        {/* Bento Cell 1: Large Intro & Stats */}
        <motion.div
          variants={fadeIn("right", "tween", 0.1, 0.6)}
          className="col-span-1 md:col-span-2 bg-glass border-glass p-8 sm:p-10 rounded-3xl flex flex-col justify-between hover-glow shadow-xl relative overflow-hidden group min-h-[300px]"
        >
          <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            <span className="text-[12px] font-mono tracking-widest text-indigo-400 uppercase font-semibold">About Me</span>
            <p className="mt-4 text-slate-300 text-[15px] sm:text-[16px] leading-[28px] max-w-2xl">
              <strong className="text-white text-[17px] block mb-2 font-semibold font-sans">
                Most engineers build tools. I build systems that make other tools unnecessary.
              </strong>
              I'm an AI and Backend Engineer who specializes in turning complex, manual workflows into autonomous execution pipelines—the kind that run without babysitting, scale without breaking, and make you wonder how the team managed before them. Operating at the intersection of LLM infrastructure and backend systems, I build production-grade event streaming, PostgreSQL-backed RAG memory, and multi-agent workflows (n8n/LangChain) that remain highly reliable at scale.
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-2.5">
              {quickStats.map((item, i) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full text-[11px] sm:text-[12px] font-medium border border-white/5 bg-white/5 text-slate-300 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-300 cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>

            <motion.a
              href="https://drive.google.com/file/d/1DmS24MHu59bULDI8eH9-Hmv8ApShZ14a/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, boxShadow: "0 10px 25px rgba(99,102,241,0.25)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 border border-indigo-500/50 text-white font-bold hover:bg-indigo-500 hover:border-indigo-400 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all duration-300 shadow-xl shrink-0 text-[13px] sm:text-[14px]"
            >
              <Download className="w-4 h-4" /> Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Bento Cell 2: Service 1 */}
        <ServiceCard index={0} {...services[0]} />

        {/* Bento Cell 3: Service 2 */}
        <ServiceCard index={1} {...services[1]} />

        {/* Bento Cell 4: Service 3 */}
        <ServiceCard index={2} {...services[2]} />

        {/* Bento Cell 5: Service 4 */}
        <ServiceCard index={3} {...services[3]} />
      </div>
    </>
  );
};
export default SectionWrapper(About, "about");
