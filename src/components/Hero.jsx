import { motion } from "framer-motion";
import { styles } from "../styles";
import Neo from "../Neo/Neo";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { wordRevealContainer, wordRevealChild } from "../utils/motion";

// Staggered hero entrance
const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const heroChild = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "tween", ease: [0.25, 0.1, 0.25, 1], duration: 0.6 },
  },
};

const neoReveal = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "tween", ease: [0.25, 0.1, 0.25, 1], duration: 0.8, delay: 0.5 },
  },
};

// Word reveal for the hero heading
const HeroHeading = () => (
  <motion.h1
    variants={wordRevealContainer}
    initial="hidden"
    animate="show"
    className={`${styles.heroHeadText} text-white`}
  >
    {"Hi, I'm ".split(" ").map((word, i) => (
      <motion.span key={i} variants={wordRevealChild} className="inline-block mr-[0.3em]">
        {word}
      </motion.span>
    ))}
    <motion.span variants={wordRevealChild} className="inline-block text-[#915EFF]">
      Avanish
    </motion.span>
  </motion.h1>
);

const Hero = () => {
  const neoColor = "#915EFF";

  return (
    <section className="relative w-full min-h-screen mx-auto overflow-hidden bg-primary pt-28 pb-16 md:pt-32 md:pb-20">
      <div
        className={`${styles.paddingX} relative z-10 max-w-7xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between gap-10 md:gap-14`}
      >
        {/* LEFT SIDE: TEXT CONTENT */}
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="show"
          className="flex flex-row items-start gap-5 flex-1 z-20"
        >
          {/* Vertical Line Graphic */}
          <motion.div
            variants={heroChild}
            className="flex flex-col justify-center items-center mt-5"
          >
            <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
            <div className="w-1 sm:h-80 h-40 violet-gradient" />
          </motion.div>

          <div>
            <HeroHeading />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className={`${styles.heroSubText} mt-2 text-white-100 max-w-lg`}
            >
              I develop 3D visuals, user <br className="sm:block hidden" />
              interfaces and web applications.
            </motion.p>

            {/* Social Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex gap-4 mt-10"
            >
              <motion.a
                href="https://www.linkedin.com/in/avanish633/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, boxShadow: "0 10px 30px rgba(10,102,194,0.3)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0A66C2] text-white transition-all duration-200 shadow-lg"
              >
                <FaLinkedin className="w-5 h-5" /> LinkedIn
              </motion.a>
              <motion.a
                href="https://github.com/itsmeavanish"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, borderColor: "rgba(145,94,255,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-tertiary border border-white/10 text-white transition-all duration-200"
              >
                <FaGithub className="w-5 h-5" /> GitHub
              </motion.a>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: NEO ANIMATION */}
        <motion.div
          variants={neoReveal}
          initial="hidden"
          animate="show"
          className="flex-1 w-full h-[320px] sm:h-[420px] md:h-[560px] z-10 flex justify-center items-center"
        >
          <Neo color={neoColor} />
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="hidden md:flex absolute bottom-8 w-full justify-center items-center z-20"
      >
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
