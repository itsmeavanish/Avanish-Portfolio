import { createContext, useContext } from "react";

// Page-level actions shared by the sections, the assistant and the guided tour.
export const PortfolioActions = createContext({
  beginTour() {},
  openMeeting() {},
  openChat() {}
});

export const usePortfolioActions = () => useContext(PortfolioActions);
