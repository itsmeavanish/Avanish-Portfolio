import React, { useMemo, useRef } from "react";
import SiteHeader from "./components/home/SiteHeader";
import Hero from "./components/home/Hero";
import Work from "./components/home/Work";
import Experience from "./components/home/Experience";
import Stack from "./components/home/Stack";
import About from "./components/home/About";
import Contact from "./components/home/Contact";
import { HomeFooter } from "./components/SiteFooter";
import Assistant from "./components/assistant/Assistant";
import GuidedTour from "./components/tour/GuidedTour";
import { PortfolioActions } from "./context/PortfolioActions";

const App = () => {
  // The assistant and the tour call into each other; each registers its API after mounting.
  const assistant = useRef(null);
  const tour = useRef(null);
  const actions = useMemo(
    () => ({
      beginTour: () => tour.current?.beginTour(),
      openMeeting: () => assistant.current?.openMeeting(),
      openChat: () => assistant.current?.openChat()
    }),
    []
  );

  return (
    <PortfolioActions.Provider value={actions}>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <About />
        <Contact />
      </main>
      <HomeFooter />
      <Assistant ref={assistant} tour={tour} />
      <GuidedTour tour={tour} assistant={assistant} />
    </PortfolioActions.Provider>
  );
};

export default App;
