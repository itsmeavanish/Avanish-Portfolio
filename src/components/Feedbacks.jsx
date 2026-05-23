import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant, staggerItem } from "../utils/motion";
import { testimonials } from "../constants";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
}) => (
  <motion.div
    variants={staggerItem}
    whileHover={{ y: -6, boxShadow: "0 20px 40px -15px rgba(99,102,241,0.2)" }}
    className="bg-slate-900/40 backdrop-blur-md p-8 sm:p-10 rounded-3xl xs:w-[320px] w-full border border-white/5 hover:border-indigo-500/30 transition-all duration-300 flex flex-col justify-between"
  >
    <div>
      <span className="text-indigo-400 font-serif text-[60px] leading-none select-none">“</span>
      <p className="text-slate-300 tracking-wide text-[15px] sm:text-[16px] leading-[1.7] -mt-4 italic">{testimonial}</p>
    </div>

    <div className="mt-8 flex justify-between items-center gap-4 border-t border-white/5 pt-4">
      <div className="flex-1 flex flex-col">
        <p className="text-white font-semibold text-[15px]">
          <span className="text-indigo-400">@</span> {name}
        </p>
        <p className="mt-0.5 text-slate-400 text-[11px] uppercase tracking-wider">
          {designation} / {company}
        </p>
      </div>

      <img
        src={image}
        alt={`feedback_by-${name}`}
        className="w-10 h-10 rounded-full object-cover border border-white/10"
      />
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <div className="mt-12 bg-glass border-glass rounded-3xl overflow-hidden shadow-2xl relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(99,102,241,0.04),transparent_50%)] pointer-events-none" />
      <div
        className={`bg-slate-950/40 backdrop-blur-sm rounded-t-3xl ${styles.padding} min-h-[260px] border-b border-white/5 flex flex-col justify-center`}
      >
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What others say</p>
          <h2 className={styles.sectionHeadText}>Testimonials.</h2>
        </motion.div>
      </div>
      <div className={`-mt-16 pb-14 ${styles.paddingX} flex flex-wrap gap-6 justify-center sm:justify-start relative z-10`}>
        {testimonials.map((testimonial, index) => (
          <FeedbackCard key={testimonial.name} index={index} {...testimonial} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
