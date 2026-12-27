import React, { useEffect, useRef, useState } from "react";

// Project filters. `visible` lists which of the five project cards (in page order) stay prominent.
const FILTERS = [
  { name: "All work", visible: [0, 1, 2, 3, 4] },
  { name: "AI & agents", visible: [0, 2, 3, 4] },
  { name: "Systems & reliability", visible: [0, 1, 2, 3] },
  { name: "Automation", visible: [2, 4] }
];
const BASELINE_VERDICT = "Distinct failures remain distinguishable.";
const CANDIDATE_VERDICT = "Regression: two failures now appear identical.";

export default function Work() {
  const [filter, setFilter] = useState(0);
  const [candidate, setCandidate] = useState(false);
  const demo = useRef(null);
  const cardClass = (base, index) =>
    FILTERS[filter].visible.includes(index) ? base : base + " filter-muted";

  // The guided tour decorates the demo element too (byte-active), so its class list is
  // toggled in place instead of being rewritten from props on every render.
  useEffect(() => {
    demo.current.classList.toggle("candidate", candidate);
  }, [candidate]);

  return (
    <section className="section shell" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="tiny-line" />
            {" Selected work"}
          </p>
          <h2>
            {"Proof, not promises."}
          </h2>
        </div>
        <p>
          {"Tools for understanding, operating, and improving real systems. Start with the two projects that most closely reflect my engineering interests."}
        </p>
      </div>
      <div className="portfolio-filter" role="group" aria-label="Filter projects by interest">
        {FILTERS.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={filter === index} onClick={() => setFilter(index)}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="flagship-grid">
        <article className={cardClass("project-card flagship", 0)}>
          <div className="project-head">
            <span className="category">
              <span className="category-dot" />
              {" AI agent reliability"}
            </span>
            <a className="code-link" href="https://github.com/itsmeavanish/flakedx" target="_blank" rel="noopener" aria-label="FlakeDx GitHub repository">
              {"</> Code"}
            </a>
          </div>
          <h3>
            FlakeDx
            <span>.</span>
          </h3>
          <p className="project-subtitle">
            {"Differential diagnosis for flaky AI agents."}
          </p>
          <a className="report-preview" href="https://github.com/itsmeavanish/flakedx/blob/main/docs/report-screenshot.png" target="_blank" rel="noopener" aria-label="View the full FlakeDx sample diagnostic report">
            <div className="report-toolbar">
              <span className="terminal-dots">
                <i />
                <i />
                <i />
              </span>
              <span>diagnosis.report</span>
              <span>
                {"OFFLINE EXAMPLE"}
              </span>
            </div>
            <img src="assets/flakedx-report.png" alt="FlakeDx sample offline diagnostic report" width="1280" height="1700" loading="lazy" />
          </a>
          <p>
            {"Repeated executions, checksum-chained traces and controlled replay experiments help distinguish model variability from environmental causes. Every verdict includes evidence and limitations."}
          </p>
          <div className="project-links">
            <a href="https://github.com/itsmeavanish/flakedx#quickstart" target="_blank" rel="noopener">
              {"Run the quickstart"}
            </a>
            <a href="https://github.com/itsmeavanish/flakedx/blob/main/docs/report/report.md" target="_blank" rel="noopener">
              {"Technical report"}
            </a>
          </div>
          <div className="tags">
            <span>TypeScript</span>
            <span>
              {"Agent evaluation"}
            </span>
            <span>Replay</span>
            <span>Experimentation</span>
          </div>
        </article>
        <article className={cardClass("project-card flagship", 1)}>
          <div className="project-head">
            <span className="category">
              <span className="category-dot blue" />
              {" Observability engineering"}
            </span>
            <a className="code-link" href="https://github.com/itsmeavanish/tellgap" target="_blank" rel="noopener" aria-label="TellGap GitHub repository">
              {"</> Code"}
            </a>
          </div>
          <h3>
            TellGap
            <span>.</span>
          </h3>
          <p className="project-subtitle">
            {"A pre-merge regression test for telemetry."}
          </p>
            <div className="trace-demo" ref={demo} aria-label="Interactive illustrative TellGap comparison">
            <div className="trace-toolbar">
              <span className="terminal-dots">
                <i />
                <i />
                <i />
              </span>
              <span>
                {"telemetry / comparison"}
              </span>
              <span>DEMO</span>
            </div>
            <div className="demo-tabs" role="group" aria-label="Telemetry policy">
              <button type="button" data-policy="baseline" aria-pressed={!candidate} onClick={() => setCandidate(false)}>
                Baseline
              </button>
              <button type="button" data-policy="candidate" aria-pressed={candidate} onClick={() => setCandidate(true)}>
                {"Drop provider span"}
              </button>
            </div>
            <div className="traces">
              <div className="trace">
                <span className="trace-name">payment_failure</span>
                <span className="span-pill">checkout</span>
                <span className="span-pill">charge</span>
                <span className="span-pill provider ok">
                  {"provider-call "}
                  <b>OK</b>
                </span>
              </div>
              <div className="trace">
                <span className="trace-name">payment_unreachable</span>
                <span className="span-pill">checkout</span>
                <span className="span-pill">charge</span>
                <span className="span-pill provider error">
                  {"provider-call "}
                  <b>ERR</b>
                </span>
              </div>
            </div>
            <div className="demo-verdict" role="status">
              <span className="verdict-indicator" />
              <span id="verdict-text">{candidate ? CANDIDATE_VERDICT : BASELINE_VERDICT}</span>
            </div>
          </div>
          <p>
            {"Detects when telemetry changes make previously distinct failures indistinguishable. Produces a reproducible witness and a suggested rule to restore."}
          </p>
          <div className="project-links">
            <a href="https://github.com/itsmeavanish/tellgap#quick-start" target="_blank" rel="noopener">
              {"Run tellgap demo"}
            </a>
            <a href="https://github.com/itsmeavanish/tellgap#how-it-works" target="_blank" rel="noopener">
              {"How it works"}
            </a>
          </div>
          <div className="tags">
            <span>Python</span>
            <span>OpenTelemetry</span>
            <span>CI/CD</span>
            <span>Reliability</span>
          </div>
        </article>
      </div>
      <div className="other-work" aria-label="More selected projects">
        <article className={cardClass("compact-project", 2)}>
          <div className="project-icon devpilot" aria-hidden="true">
            <b>
              {"</>"}
            </b>
            <span />
          </div>
          <span className="category">
            {"Agent infrastructure"}
          </span>
          <h3>
            {"Neo DevPilot"}
          </h3>
          <p>
            {"Mobile-to-workstation control plane for AI-assisted developer workflows, paired tools, file access and terminal execution."}
          </p>
          <div className="tags">
            <span>FastAPI</span>
            <span>
              {"React Native"}
            </span>
            <span>WebSockets</span>
          </div>
          <a className="compact-link" href="https://github.com/itsmeavanish/Neo--DevPilot-Agent" target="_blank" rel="noopener">Repository</a>
        </article>
        <article className={cardClass("compact-project", 3)}>
          <div className="project-icon monitor" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="category">
            {"LLM observability"}
          </span>
          <h3>
            {"Model Usage Monitor"}
          </h3>
          <p>
            {"Multi-provider quota windows, request telemetry, token analytics and real-time model usage monitoring."}
          </p>
          <div className="tags">
            <span>FastAPI</span>
            <span>React</span>
            <span>
              {"LLM APIs"}
            </span>
          </div>
          <a className="compact-link" href="https://github.com/itsmeavanish/Model-Usage-Track" target="_blank" rel="noopener">Repository</a>
        </article>
        <article className={cardClass("compact-project", 4)}>
          <div className="project-icon assistant" aria-hidden="true">
            <b />
            <b />
            <b />
          </div>
          <span className="category">
            {"Agent automation"}
          </span>
          <h3>Avotangi</h3>
          <p>
            {"Conversational WhatsApp automation with retrieval, PostgreSQL-backed sessions, voice processing and external integrations."}
          </p>
          <div className="tags">
            <span>n8n</span>
            <span>RAG</span>
            <span>PostgreSQL</span>
          </div>
          <a className="compact-link" href="https://github.com/itsmeavanish/WhatsApp-Bot-Agent" target="_blank" rel="noopener">Repository</a>
        </article>
      </div>
    </section>
  );
}

