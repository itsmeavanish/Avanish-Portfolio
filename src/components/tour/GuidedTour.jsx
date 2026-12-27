import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { init } from "../../tour/studio.js";
import Byte from "./Byte";

const seen = () => {
  try {
    return localStorage.getItem("avanish-byte-tour-v1");
  } catch {
    return false;
  }
};
const setSeen = () => {
  try {
    localStorage.setItem("avanish-byte-tour-v1", "1");
  } catch {}
};

/**
 * The guided tour: Byte spotlights the real page elements. This component renders the
 * overlay once; studio.js (the layout engine) then drives it imperatively, frame by frame.
 */
const GuidedTour = React.memo(function GuidedTour({ tour, assistant }) {
  const host = useRef(null);

  useEffect(() => {
    const studio = init(host.current, {
      onOpen: () => {
        setSeen();
        assistant.current.tourOpened();
      },
      onClose: () => assistant.current.tourClosed(),
      explore: (section) => {
        const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(section)?.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
      },
      action: (id, question, interests) => assistant.current.tourAction(id, question, interests)
    });
    const beginTour = () => {
      const menu = document.querySelector(".menu-button");
      if (menu?.getAttribute("aria-expanded") === "true") menu.click();
      studio.open();
    };
    tour.current = { studio, beginTour };
    return () => {
      studio.destroy?.();
      tour.current = null;
    };
  }, [tour, assistant]);

  // First-time visitors are offered the tour, unless they start exploring on their own.
  useEffect(() => {
    const explicitTour = new URLSearchParams(location.search).has("tour");
    if (!(explicitTour || (!seen() && !location.hash))) return;
    const abort = new AbortController();
    const auto = setTimeout(() => {
      abort.abort();
      const studio = tour.current?.studio;
      const meetingOpen = document.getElementById("meeting-dialog")?.open;
      const chatHidden = document.getElementById("chat-panel")?.hidden;
      if (!meetingOpen && chatHidden && !studio.isOpen() && !studio.isMinimized() && (explicitTour || (!location.hash && scrollY < 32))) {
        tour.current.beginTour();
      }
    }, explicitTour ? 50 : 650);
    for (const event of ["pointerdown", "keydown", "wheel", "touchstart"]) {
      window.addEventListener(
        event,
        () => {
          clearTimeout(auto);
          abort.abort();
        },
        { signal: abort.signal, passive: true }
      );
    }
    return () => {
      clearTimeout(auto);
      abort.abort();
    };
  }, [tour]);

  return createPortal(
    <div id="byte-tour" ref={host}>
      <button type="button" id="byte-dock" hidden>
        <span aria-hidden="true">▶</span> Resume tour
      </button>
      <div id="byte-scene" hidden>
        <div className="byte-spot" aria-hidden="true" />
        <button type="button" className="byte-bot" title="High five Byte" aria-label="High five Byte">
          <Byte />
        </button>
        <aside className="byte-bubble" aria-label="Guided portfolio tour">
          <div className="byte-row">
            <span className="byte-section" />
            <button type="button" className="byte-voice" aria-label="Byte voice" aria-pressed="true" title="Mute Byte">
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
                <path d="M2 7H5L10 3V17L5 13H2Z" />
                <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none">
                  <path className="b-volume" d="M13 7Q16 10 13 13M15.6 4.5Q21 10 15.6 15.5" />
                  <path className="b-muted" d="M13 7.5L18 12.5M18 7.5L13 12.5" />
                </g>
              </svg>
              <span>Voice on</span>
            </button>
            <button type="button" className="byte-pause" aria-label="Pause tour" title="Pause tour">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="3" y="3" width="3.5" height="10" rx="1" />
                <rect x="9.5" y="3" width="3.5" height="10" rx="1" />
              </svg>
            </button>
            <button type="button" className="byte-skip">
              Skip tour
            </button>
          </div>
          <div className="byte-story" aria-live="polite" aria-atomic="true">
            <h2 id="byte-title" tabIndex="-1" />
            <p id="byte-text" />
          </div>
          <p className="byte-warning" role="status" hidden />
          <div className="byte-choices" />
          <div className="byte-actions">
            <button type="button" className="byte-back">
              Back
            </button>
            <button type="button" className="byte-quick">
              Quick tour
            </button>
            <button type="button" className="byte-replay" aria-label="Replay Byte’s line" title="Replay Byte’s line">
              <svg
                viewBox="0 0 20 20"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 8a6.5 6.5 0 1 1 .6 6M4 3v5h5" />
              </svg>
            </button>
            <button type="button" className="byte-next">
              Start tour
            </button>
          </div>
          <nav className="byte-track" aria-label="Tour stops" />
        </aside>
      </div>
    </div>,
    document.body
  );
});

export default GuidedTour;
