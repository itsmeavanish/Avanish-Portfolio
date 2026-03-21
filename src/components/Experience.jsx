import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background:
          "linear-gradient(160deg, rgba(16,13,37,0.98) 0%, rgba(22,18,48,0.96) 100%)",
        color: "#fff",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 16px 35px rgba(0,0,0,0.35)",
        borderRadius: "16px",
      }}
      contentArrowStyle={{ borderRight: "7px solid #915EFF" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          <img
            src={experience.icon}
            alt={experience.company_name}
            className='w-[60%] h-[60%] object-contain'
          />
        </div>
      }
    >
      <div>
        <h3
          className='text-[24px] font-bold tracking-tight'
          style={{ color: experience.titleColor || "#ffffff" }}
        >
          {experience.title}
        </h3>
        <p
          className='text-[16px] font-semibold'
          style={{
            color: experience.companyColor || "#a8b2d1",
            margin: 0,
          }}
        >
          {experience.company_name}
        </p>
        <span
          className='mt-3 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]'
          style={{ color: experience.dateColor || "#cbd5e1" }}
        >
          {experience.date}
        </span>
      </div>

      <ul className='mt-5 list-disc ml-5 space-y-2'>
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className='text-white-100 text-[14px] pl-1 leading-[1.65] tracking-wide'
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Work Experience.
        </h2>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline lineColor="rgba(145,94,255,0.3)">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
