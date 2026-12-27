import React, { useRef, useState } from "react";
import { usePortfolioActions } from "../../context/PortfolioActions";

// Stages of the illustrated runtime board. Clicking one inspects it; the guided tour does the same.
const STAGES = [
  { name: "Planner", detail: "Planner: interprets the task and identifies the next action." },
  { name: "Runtime", detail: "Runtime: orchestrates long-running execution, state, retries and model routing." },
  { name: "Tools", detail: "Tools: execute permitted integrations; results return to the agent." }
];

export default function Hero() {
  const { beginTour } = usePortfolioActions();
  const [stage, setStage] = useState(1);
  const detail = useRef(null);
  const inspect = (index) => {
    setStage(index);
    detail.current.textContent = STAGES[index].detail;
  };
  const onStageKey = (event, index) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      inspect(index);
    }
  };
  return (
    <section id="home" className="hero shell">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="tiny-line" />
            {" AI & backend systems engineer"}
          </p>
          <h1>
            {"Building AI that"}
            <br className="desktop-break" />
            {" holds up in "}
            <span>production.</span>
          </h1>
          <p className="intro">
            {"I design the infrastructure behind intelligent systems — agent runtimes, reliable backends, and cloud platforms. From the first tool call to the last failure mode."}
          </p>
          <p className="current">
            <span className="status-mark" aria-hidden="true" />
            {" AI Engineer Intern "}
            <strong>
              {"at Prossima Labs"}
            </strong>
          </p>
          <div className="hero-actions">
            <button className="button primary" type="button" data-tour="" onClick={beginTour}>
              {"Take a guided tour "}
              <span aria-hidden="true">↗</span>
            </button>
            <a className="button secondary" href="resume.html">
              {"View my resume"}
            </a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/itsmeavanish" target="_blank" rel="noopener">GitHub</a>
            <span>·</span>
            <a href="https://www.linkedin.com/in/avanish633/" target="_blank" rel="noopener">LinkedIn</a>
            <span>·</span>
            <a href="mailto:avanishupadhyay633@gmail.com">Email</a>
            <span>·</span>
            <span>
              {"India · MMMUT"}
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-top">
            <div className="visual-copy">
              <div className="visual-kicker">
                <span className="signal" aria-hidden="true" />
                {" engineer / builder"}
              </div>
              <h2>
                Avanish
                <br />
                Upadhyay
                <span>.</span>
              </h2>
              <p>
                {"AI infrastructure"}
                <br />
                {"Distributed systems"}
                <br />
                Reliability
              </p>
            </div>
            <div className="photo-frame">
              <img src="assets/avanish.jpg" alt="Portrait of Avanish Upadhyay" width="960" height="1280" />
            </div>
          </div>
          <div className="runtime-board" aria-label="Illustrative architecture of an AI agent runtime">
            <div className="runtime-title">
              <span className="terminal-dots">
                <i />
                <i />
                <i />
              </span>
              <span>
                {"agent-runtime / architecture"}
              </span>
              <span className="subtle-label">ILLUSTRATIVE</span>
            </div>
            <div className="runtime-flow">
              <div
                className={stage === 0 ? "runtime-node active-node" : "runtime-node"}
                role="button"
                tabIndex={0}
                aria-label="Inspect Planner stage"
                onClick={() => inspect(0)}
                onKeyDown={(event) => onStageKey(event, 0)}
              >
                <span className="node-icon">
                  {"[ ]"}
                </span>
                <b>Planner</b>
                <small>reason</small>
              </div>
              <div className="wire" aria-hidden="true">
                <span />
              </div>
              <div
                className={stage === 1 ? "runtime-node active-node" : "runtime-node"}
                role="button"
                tabIndex={0}
                aria-label="Inspect Runtime stage"
                onClick={() => inspect(1)}
                onKeyDown={(event) => onStageKey(event, 1)}
              >
                <span className="node-icon">⌘</span>
                <b>Runtime</b>
                <small>orchestrate</small>
              </div>
              <div className="wire second" aria-hidden="true">
                <span />
              </div>
              <div
                className={stage === 2 ? "runtime-node active-node" : "runtime-node"}
                role="button"
                tabIndex={0}
                aria-label="Inspect Tools stage"
                onClick={() => inspect(2)}
                onKeyDown={(event) => onStageKey(event, 2)}
              >
                <span className="node-icon">
                  {"{ }"}
                </span>
                <b>Tools</b>
                <small>execute</small>
              </div>
            </div>
            <div className="runtime-status">
              <span className="pulse-dot" />
              <span>
                {"State · retries · observability"}
              </span>
              <span className="cursor" aria-hidden="true">_</span>
            </div>
            <div className="runtime-live-detail" role="status" ref={detail}>Select a runtime stage to inspect it.</div>
          </div>
        </div>
      </div>
      <div className="impact-strip" aria-label="Selected engineering experience">
        <div>
          <strong>10+</strong>
          <span>
            {"organisations supported"}
            <br />
            {"by UDAY workflows"}
          </span>
        </div>
        <div>
          <strong>80+</strong>
          <span>
            {"MCP tool integrations"}
            <br />
            {"in the agent runtime"}
          </span>
        </div>
        <div>
          <strong>223</strong>
          <span>
            {"Terraform resources"}
            <br />
            {"managed across AWS"}
          </span>
        </div>
        <div>
          <strong>12</strong>
          <span>
            {"ECS Fargate services"}
            <br />
            {"in production infrastructure"}
          </span>
        </div>
      </div>
    </section>
  );
}

