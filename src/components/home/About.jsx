import React from "react";

export default function About() {
  return (
    <section className="section shell about-section" id="about">
      <div className="about-photo">
        <img src="assets/avanish-gdg.webp" width="946" height="1600" alt="Avanish smiling in front of students at a GDG event" loading="lazy" decoding="async" />
      </div>
      <div className="about-copy">
        <p className="eyebrow">
          <span className="tiny-line" />
          {" About me"}
        </p>
        <h2>
          {"Curiosity is the starting point."}
          <br />
          {"Engineering is the discipline."}
        </h2>
        <p>
          {"I'm a final-year Mechanical Engineering student at MMMUT, with a minor in Data Science & Analytics. My work sits where AI infrastructure, distributed systems, and reliability meet."}
        </p>
        <div className="about-achievements">
          <div>
            <strong>
              {"Reliance Undergraduate Scholar"}
            </strong>
            <p>
              {"Selected among the top 1% of applicants."}
            </p>
          </div>
          <div>
            <strong>
              {"GDG on Campus · MMMUT Organiser"}
            </strong>
            <p>
              {"Previously Co-Lead, mentoring 100+ students and helping build the developer community."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

