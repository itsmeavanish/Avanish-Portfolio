import React from "react";

export default function Stack() {
  return (
    <section className="section shell" id="stack">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="tiny-line" />
            {" Tech stack"}
          </p>
          <h2>
            {"From models to production."}
          </h2>
        </div>
        <p>
          {"I use these tools to train models, connect agents to data and run the services behind them."}
        </p>
      </div>
      <div className="stack-grid">
        <div className="stack-group">
          <h3>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <rect x="8" y="2" width="8" height="6" rx="2" />
              <path d="M12 8v5m-7 3v-3h14v3" />
              <rect x="2" y="16" width="6" height="6" rx="1.5" />
              <rect x="16" y="16" width="6" height="6" rx="1.5" />
            </svg>
            {"Agent systems"}
          </h3>
          <div className="stack-tags">
            <span>Temporal</span>
            <span>MCP</span>
            <span>LangGraph</span>
            <span>LangChain</span>
            <span>RAG</span>
            <span>
              {"LLM routing"}
            </span>
            <span>LiteLLM</span>
            <span>
              {"Amazon Bedrock"}
            </span>
            <span>n8n</span>
            <span>
              {"Agent evaluation"}
            </span>
          </div>
        </div>
        <div className="stack-group" id="machine-learning">
          <h3>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M3 3v18h18M6 16l13-11" />
              <circle cx="7" cy="10" r="1.5" />
              <circle cx="13" cy="5" r="1.5" />
              <circle cx="13" cy="15" r="1.5" />
              <circle cx="19" cy="11" r="1.5" />
            </svg>
            {"Machine learning"}
          </h3>
          <div className="stack-tags">
            <span>scikit-learn</span>
            <span>TensorFlow</span>
            <span>Keras</span>
            <span>Regression</span>
            <span>Classification</span>
            <span>Clustering</span>
            <span>KNN</span>
            <span>CNNs</span>
            <span>
              {"Feature engineering"}
            </span>
            <span>
              {"Model evaluation"}
            </span>
          </div>
        </div>
        <div className="stack-group">
          <h3>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <ellipse cx="12" cy="5" rx="8" ry="3" />
              <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
            </svg>
            {"Backend & data"}
          </h3>
          <div className="stack-tags">
            <span>Python</span>
            <span>TypeScript</span>
            <span>FastAPI</span>
            <span>Node.js</span>
            <span>WebSockets</span>
            <span>Kafka</span>
            <span>PostgreSQL</span>
            <span>pgvector</span>
            <span>MongoDB</span>
            <span>Redis</span>
            <span>Qdrant</span>
          </div>
        </div>
        <div className="stack-group">
          <h3>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M7 19H6a4.5 4.5 0 0 1-.6-9A7 7 0 0 1 19 9a5.1 5.1 0 0 1 0 10h-2M9 16l3-3 3 3m-3-3v9" />
            </svg>
            {"Cloud & reliability"}
          </h3>
          <div className="stack-tags">
            <span>AWS</span>
            <span>Terraform</span>
            <span>Docker</span>
            <span>
              {"ECS Fargate"}
            </span>
            <span>RDS</span>
            <span>CloudWatch</span>
            <span>Linux</span>
            <span>
              {"GitHub Actions"}
            </span>
            <span>Observability</span>
            <span>Vitest</span>
          </div>
        </div>
      </div>
    </section>
  );
}

