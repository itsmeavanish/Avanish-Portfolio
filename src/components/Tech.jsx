import React from "react";
import { motion } from "framer-motion";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { staggerItem } from "../utils/motion";

const Tech = () => {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-16 py-10">
      {technologies.map((technology, i) => (
        <motion.div
          key={technology.name}
          variants={staggerItem}
          whileHover={{
            scale: 1.12,
            transition: { type: "spring", stiffness: 300, damping: 15 },
          }}
          className="w-28 h-28 hover:drop-shadow-[0_0_20px_rgba(145,94,255,0.35)] transition-all duration-300 cursor-pointer"
        >
          <BallCanvas icon={technology.icon} />
        </motion.div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
