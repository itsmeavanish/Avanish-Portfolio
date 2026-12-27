import React from "react";

export default function ResumeHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <a className="brand" href="index.html">
          <span className="brand-icon">
            av
            <span>.</span>
          </span>
          <span className="brand-name">
            {"Avanish "}
            <br />
            <small>Upadhyay</small>
          </span>
        </a>
        <nav className="nav" aria-label="Resume navigation">
          <a href="index.html#work">Projects</a>
          <a href="#resume-experience">Experience</a>
          <a href="#resume-skills">Skills</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-tour" href="index.html?tour=1">
            {"Portfolio tour"}
          </a>
          <a className="nav-contact" href="assets/Avanish_Resume.pdf" target="_blank" rel="noopener">
            {"PDF ↗"}
          </a>
        </div>
      </div>
    </header>
  );
}

