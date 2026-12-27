import React, { useEffect, useState } from "react";
import { usePortfolioActions } from "../../context/PortfolioActions";

export default function SiteHeader() {
  const { beginTour } = usePortfolioActions();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <a className="brand" href="#home" aria-label="Avanish Upadhyay, homepage">
          <span className="brand-icon">av<span>.</span></span>
          <span className="brand-name">Avanish<br /><small>Upadhyay</small></span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#stack">Stack</a>
          <a href="#about">About</a>
        </nav>
        <div className="nav-actions">
          <button className="nav-tour" type="button" data-tour="" onClick={beginTour}>Guided tour</button>
          <a className="nav-contact" href="resume.html">Resume <span aria-hidden="true">↗</span></a>
        </div>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav className="mobile-nav" hidden={!open} aria-label="Mobile navigation">
        <a href="#work" onClick={close}>Projects</a>
        <a href="#experience" onClick={close}>Experience</a>
        <a href="#stack" onClick={close}>Tech stack</a>
        <a href="#about" onClick={close}>About</a>
        <a href="#contact" onClick={close}>Contact</a>
        <a href="resume.html" onClick={close}>Resume ↗</a>
        <button type="button" data-tour="" onClick={beginTour}>Guided tour</button>
      </nav>
    </header>
  );
}
