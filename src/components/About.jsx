import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, staggerItem, wordRevealContainer, wordRevealChild } from "../utils/motion";
import { Download } from "lucide-react";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full' tiltMaxAngleX={12} tiltMaxAngleY={12} scale={1.03} transitionSpeed={400}>
    <motion.div variants={staggerItem} className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'>
      <div className='bg-tertiary/90 backdrop-blur-sm rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col border border-white/5 hover:border-[#915EFF]/30 transition-colors duration-300'>
        <img src={icon} alt={title} className='w-16 h-16 object-contain' />
        <h3 className='text-white text-[20px] font-bold text-center'>{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  const quickStats = [
    "10+ production-ready builds",
    "MERN + 3D interactive interfaces",
    "Performance-first frontend architecture",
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

      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        <div>
          <motion.p variants={fadeIn("", "", 0.1, 0.6)} className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'>
            I design and build immersive, high-performance web experiences with React, Node.js, and modern 3D tooling. My focus is combining visual storytelling with clean architecture so products feel premium, load fast, and scale reliably.
          </motion.p>

          <motion.div variants={fadeIn("", "", 0.25, 0.5)} className="mt-6 flex flex-wrap gap-3">
            {quickStats.map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                viewport={{ once: true }}
                className="px-4 py-2 rounded-full text-[13px] border border-white/10 bg-white/5 text-white/90 hover:bg-white/10 hover:border-[#915EFF]/40 transition-all duration-300 cursor-default"
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <motion.a
          variants={fadeIn("left", "tween", 0.3, 0.6)}
          href="https://drive.google.com/file/d/1KXjAc_Y50maz5WpdnbEp0_reEmPyiT7k/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -3, boxShadow: "0 10px 30px rgba(145,94,255,0.25)" }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary font-bold hover:bg-[#915EFF] hover:text-white transition-colors duration-300 shadow-xl shrink-0"
        >
          <Download className="w-5 h-5" /> Resume
        </motion.a>
      </div>

      <div className='mt-20 flex flex-wrap gap-10 justify-center'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};
export default SectionWrapper(About, "about");
