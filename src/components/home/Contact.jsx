import React from "react";
import { usePortfolioActions } from "../../context/PortfolioActions";

export default function Contact() {
  const { openMeeting } = usePortfolioActions();
  return (
    <section className="contact-section" id="contact">
      <div className="shell contact-grid">
        <div>
          <p className="eyebrow">
            <span className="tiny-line" />
            {" Let's connect"}
          </p>
          <h2>
            {"Let's build something"}
            <br />
            <span>
              {"that matters."}
            </span>
          </h2>
          <p>
            {"Interested in AI engineering, backend systems or developer infrastructure? I'd love to hear about it."}
          </p>
        </div>
        <div className="contact-actions">
          <button className="button primary" type="button" data-schedule="" onClick={() => openMeeting()}>
            {"Arrange a conversation "}
            <span aria-hidden="true">↗</span>
          </button>
          <a className="button secondary" href="mailto:avanishupadhyay633@gmail.com">
            {"Send an email"}
          </a>
          <a className="button secondary" href="https://www.linkedin.com/in/avanish633/" target="_blank" rel="noopener">
            {"Connect on LinkedIn"}
          </a>
          <a className="text-link" href="https://github.com/itsmeavanish" target="_blank" rel="noopener">
            {"Explore GitHub"}
          </a>
        </div>
      </div>
    </section>
  );
}

