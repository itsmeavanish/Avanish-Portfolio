import React, { useMemo, useRef } from "react";
import ReactDOM from "react-dom/client";
import ResumeHeader from "./components/resume/ResumeHeader";
import ResumeMain from "./components/resume/ResumeMain";
import { ResumeFooter } from "./components/SiteFooter";
import Assistant from "./components/assistant/Assistant";
import { PortfolioActions } from "./context/PortfolioActions";
import "./index.css";
import "./styles/index.css";

// The assistant and the tour call into each other through this ref-shaped object.
// The resume page has no tour of its own: starting one hands over to the portfolio
// with ?tour=1, exactly like the assistant's "Guided tour" action.
const tour = {
  current: {
    beginTour: () => {
      location.href = "index.html?tour=1";
    },
    studio: { isOpen: () => false, isMinimized: () => false, minimize() {} }
  }
};

const Resume = () => {
  const assistant = useRef(null);
  const actions = useMemo(
    () => ({
      beginTour: tour.current.beginTour,
      openMeeting: () => assistant.current?.openMeeting(),
      openChat: () => assistant.current?.openChat()
    }),
    []
  );

  return (
    <PortfolioActions.Provider value={actions}>
      <a className="skip" href="#main">
        Skip to resume
      </a>
      <ResumeHeader />
      <ResumeMain />
      <ResumeFooter />
      <Assistant ref={assistant} isResume tour={tour} />
    </PortfolioActions.Provider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Resume />
  </React.StrictMode>
);
