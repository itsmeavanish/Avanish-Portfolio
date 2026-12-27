import React from "react";

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="tiny-line" />
              {" Experience"}
            </p>
            <h2>
              {"Engineering in production."}
            </h2>
          </div>
          <p>
            {"My work spans AI agents at Prossima Labs, real-time dispatch at Winkget and web interfaces at arcAI."}
          </p>
        </div>
        <div className="featured-exp">
          <div className="experience-main">
            <div className="prossima-photo">
              <img src="assets/avanish-prossima.webp" alt="Avanish Upadhyay in a blue shirt" width="1536" height="864" decoding="async" loading="lazy" />
            </div>
            <div className="exp-label">
              <span className="company-icon">P.</span>
              <span>
                {"Prossima Labs"}
              </span>
            </div>
            <p className="exp-period">
              {"Jun 2026 — Present"}
            </p>
            <h3>
              {"AI Engineer Intern"}
            </h3>
            <p>
              {"I built and deployed "}
              <strong>UDAY</strong>
              {", an AI workspace that "}
              <strong>
                {"10+ organisations"}
              </strong>
              {" use to automate document workflows."}
            </p>
            <div className="exp-tech">
              <span>Temporal</span>
              <span>MCP</span>
              <span>AWS</span>
              <span>Terraform</span>
            </div>
          </div>
          <div className="exp-points">
            <div>
              <span className="exp-point-symbol" aria-hidden="true">⌘</span>
              <div>
                <h4>
                  {"Agent orchestration"}
                </h4>
                <p>
                  {"I designed a Temporal runtime that lets agents call "}
                  <strong>
                    {"80+ MCP tools"}
                  </strong>
                  {" on a schedule or in response to webhooks."}
                </p>
              </div>
            </div>
            <div>
              <span className="exp-point-symbol" aria-hidden="true">⌗</span>
              <div>
                <h4>
                  {"AWS infrastructure"}
                </h4>
                <p>
                  {"I resized eight Fargate services and consolidated data stores, helping cut projected monthly AWS costs by "}
                  <strong>40%</strong>
                  .
                </p>
              </div>
            </div>
            <div>
              <span className="exp-point-symbol" aria-hidden="true">✓</span>
              <div>
                <h4>
                  {"Production debugging"}
                </h4>
                <p>
                  {"I fixed a parser that dropped tool calls during seven scheduling attempts. "}
                  <strong>
                    {"All three live replays passed."}
                  </strong>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="experience-list">
          <article>
            <div className="exp-label">
              <span className="company-icon alternate">W.</span>
              <span>
                {"Winkget Express"}
              </span>
            </div>
            <div>
              <p className="exp-period">
                {"Oct 2025 — Jan 2026"}
              </p>
              <h3>
                {"Software Development Intern"}
              </h3>
              <p>
                {"Real-time dispatch, Redis GEO matching, reliable trip allocation, and the React Native driver application."}
              </p>
            </div>
          </article>
          <article>
            <div className="exp-label">
              <span className="company-icon alternate">a.</span>
              <span>
                {"arcAI engineers"}
              </span>
            </div>
            <div>
              <p className="exp-period">
                {"May 2025 — Aug 2025"}
              </p>
              <h3>
                {"Web Development Intern"}
              </h3>
              <p>
                {"Reusable interfaces, web application development, interactive 3D experiences and database performance improvements."}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

