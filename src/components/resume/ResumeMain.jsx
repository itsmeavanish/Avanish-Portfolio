import React from "react";
import { usePortfolioActions } from "../../context/PortfolioActions";

export default function ResumeMain() {
  const { openMeeting, openChat } = usePortfolioActions();
  return (
    <main id="main" className="shell resume-shell">
      <a className="back-link" href="index.html">
        {"← Back to portfolio"}
      </a>
      <div className="resume-hero">
        <div>
          <p className="eyebrow">
            <span className="tiny-line" />
            {" Interactive resume"}
          </p>
          <h1>
            Avanish
            <br />
            Upadhyay
            <span>.</span>
          </h1>
          <p>
            {"AI & Backend Systems Engineer · Final-year B.Tech, MMMUT"}
          </p>
          <div className="resume-meta">
            <a href="https://github.com/itsmeavanish" target="_blank" rel="noopener">
              {"GitHub ↗"}
            </a>
            <a href="https://www.linkedin.com/in/avanish633/" target="_blank" rel="noopener">
              {"LinkedIn ↗"}
            </a>
            <a href="mailto:avanishupadhyay633@gmail.com">
              {"Email ↗"}
            </a>
          </div>
        </div>
        <div className="resume-actions">
          <img src="assets/avanish.jpg" alt="Avanish Upadhyay" />
          <a className="button primary" href="assets/Avanish_Resume.pdf" target="_blank" rel="noopener">
            {"Open original PDF ↗"}
          </a>
          <a className="button secondary" href="assets/Avanish_Resume.pdf" download="Avanish_Upadhyay_Resume.pdf">
            {"Download PDF ↓"}
          </a>
        </div>
      </div>
      <div className="resume-welcome">
        <div>
          <strong>
            {"Prefer a walkthrough?"}
          </strong>
          <p>
            {"Meet Avanish through a guided tour of his work, experience and engineering background."}
          </p>
        </div>
        <a className="button primary" href="index.html?tour=1">
          {"Start portfolio tour ↗"}
        </a>
      </div>
      <div className="resume-grid">
        <article className="resume-content">
          <section id="resume-experience">
            <h2>Experience</h2>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <h3>
                  {"Prossima Technologies / Labs"}
                </h3>
                <span>
                  {"Jun 2026 – Present"}
                </span>
              </div>
              <h4>
                {"AI Engineer Intern · Founding engineer role"}
              </h4>
              <ul>
                <li>
                  {"Built and deployed UDAY, a multi-tenant AI workspace automating document workflows for 10+ organisations."}
                </li>
                <li>
                  {"Designed a Temporal agent runtime supporting scheduled and webhook-triggered execution with 80+ MCP tools."}
                </li>
                <li>
                  {"Fixed a production tool-call parser and validated the fix through three successful live replays."}
                </li>
                <li>
                  {"Resized 8 ECS Fargate services using CloudWatch evidence, cutting CPU allocation by 60%; consolidated resources, reducing projected monthly AWS costs by 40%."}
                </li>
              </ul>
            </div>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <h3>
                  {"Winkget Express"}
                </h3>
                <span>
                  {"Oct 2025 – Jan 2026"}
                </span>
              </div>
              <h4>
                {"Software Development Intern"}
              </h4>
              <ul>
                <li>
                  {"Built a 10-screen React Native driver app and a Node.js dispatch service using Socket.IO."}
                </li>
                <li>
                  {"Implemented Redis GEO matching across six service categories, atomic trip claims, and hashed OTP login with rate limiting."}
                </li>
              </ul>
            </div>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <h3>
                  {"arcAI engineers"}
                </h3>
                <span>
                  {"May – Aug 2025"}
                </span>
              </div>
              <h4>
                {"Web Development Intern"}
              </h4>
              <p>
                {"Standardised reusable React components across five production apps."}
              </p>
            </div>
          </section>
          <section>
            <h2>
              {"Selected projects"}
            </h2>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <h3>FlakeDx</h3>
                <a href="https://github.com/itsmeavanish/flakedx" target="_blank" rel="noopener">
                  {"Repository ↗"}
                </a>
              </div>
              <p>
                {"Agent reliability: controlled replay and differential diagnosis of flaky agent runs."}
              </p>
            </div>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <h3>TellGap</h3>
                <a href="https://github.com/itsmeavanish/tellgap" target="_blank" rel="noopener">
                  {"Repository ↗"}
                </a>
              </div>
              <p>
                {"Pre-merge telemetry regression checking to protect diagnosability."}
              </p>
            </div>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <h3>
                  {"Neo DevPilot"}
                </h3>
                <a href="https://github.com/itsmeavanish/Neo--DevPilot-Agent" target="_blank" rel="noopener">
                  {"Repository ↗"}
                </a>
              </div>
              <p>
                {"Secure remote coding control plane, HMAC-signed WebSockets, command allowlists and automatic LLM provider failover."}
              </p>
            </div>
            <div className="resume-entry">
              <h3>
                {"AI Job Application Agent"}
              </h3>
              <p>
                {"Automated resume parsing, matching job retrieval and tailored document generation with n8n."}
              </p>
            </div>
          </section>
        </article>
        <aside className="resume-sidebar">
          <section>
            <h2>Education</h2>
            <h3>
              {"Madan Mohan Malaviya University of Technology"}
            </h3>
            <p>
              {"B.Tech Mechanical Engineering"}
            </p>
            <p>
              {"Minor: Data Science & Analytics"}
            </p>
            <small>
              {"Sep 2023 – May 2027 (expected)"}
            </small>
          </section>
          <section id="resume-skills">
            <h2>
              {"Technical skills"}
            </h2>
            <h3>
              {"AI engineering"}
            </h3>
            <p>
              {"Temporal, MCP, RAG, LangGraph, LiteLLM, Amazon Bedrock"}
            </p>
            <h3>
              {"Backend & data"}
            </h3>
            <p>
              {"Python, TypeScript, Java, FastAPI, Node.js, Kafka, PostgreSQL, Redis, MongoDB, Qdrant"}
            </p>
            <h3>Infrastructure</h3>
            <p>
              {"AWS, Terraform, Docker, Linux, GitHub Actions"}
            </p>
          </section>
          <section>
            <h2>
              {"Leadership & achievements"}
            </h2>
            <h3>
              {"Reliance Undergraduate Scholar"}
            </h3>
            <p>
              {"Top 1% nationally among 100,000+ applicants."}
            </p>
            <h3>
              {"GDG on Campus · MMMUT"}
            </h3>
            <p>
              {"Organiser; previous Co-Lead. Mentored 100+ students and directed a 10-person website team."}
            </p>
            <h3>
              {"Competitive programming"}
            </h3>
            <p>
              {"LeetCode rating 1863 · 200+ problems solved (resume snapshot)."}
            </p>
          </section>
          <section>
            <h2>
              {"Next step"}
            </h2>
            <button className="button primary" type="button" data-schedule="" onClick={() => openMeeting()}>
              {"Request a call ↗"}
            </button>
            <button className="button secondary" type="button" data-chat="" onClick={openChat}>
              {"Ask about Avanish"}
            </button>
          </section>
        </aside>
      </div>
      <p className="resume-footnote">
        {"Web resume summarises verified profile information and selected current projects. The original PDF remains unchanged; its project links and attached evidence are preserved."}
      </p>
    </main>
  );
}

