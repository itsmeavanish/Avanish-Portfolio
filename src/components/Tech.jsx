import React, { useState } from "react";
import { motion } from "framer-motion";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { staggerItem } from "../utils/motion";

// Beautiful CSS-shaded 3D-like sphere fallback for non-hovered state
const StaticBall = ({ icon, name }) => (
  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#fff8eb] via-[#dfd9ff] to-[#b8a3e6] shadow-[inset_-6px_-6px_15px_rgba(0,0,0,0.15),6px_6px_15px_rgba(0,0,0,0.25)] flex items-center justify-center relative hover:scale-105 transition-all duration-300 border border-white/[0.04]">
    {/* Inner shadow/specular highlight circle for 3D depth */}
    <div className="absolute top-2.5 left-4.5 w-6 h-3 rounded-full bg-white/25 blur-[0.5px] rotate-[-15deg] pointer-events-none" />
    {/* Logo decal, slightly rotated to match the 3D Ball look */}
    <img
      src={icon}
      alt={name}
      className="w-10 h-10 sm:w-12 sm:h-12 object-contain select-none opacity-80 rotate-[-12deg]"
      loading="lazy"
    />
  </div>
);

const TechCard = ({ technology }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={staggerItem}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center justify-center gap-3 cursor-pointer group w-24 sm:w-28"
    >
      <div className="w-24 h-24 sm:w-28 sm:h-28 relative flex items-center justify-center">
        {hovered ? (
          <BallCanvas icon={technology.icon} />
        ) : (
          <StaticBall icon={technology.icon} name={technology.name} />
        )}
      </div>

      <span className="text-[12px] sm:text-[13px] font-medium tracking-wide text-slate-400 group-hover:text-indigo-300 font-mono transition-colors duration-300 text-center select-none truncate max-w-full">
        {technology.name}
      </span>
    </motion.div>
  );
};

const Tech = () => {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-x-12 gap-y-16 py-10 max-w-5xl mx-auto">
      {technologies.map((technology) => (
        <TechCard key={technology.name} technology={technology} />
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
