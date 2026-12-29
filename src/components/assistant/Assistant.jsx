import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useReducer, useRef } from "react";
import { flushSync } from "react-dom";
import * as conversation from "../../lib/conversation.js";
import { canSendEmail, sendConversationRequest } from "../../lib/email.js";
import { isFuture } from "../../lib/knowledge.js";
import * as voice from "../../lib/voice.js";

const EMAIL = "avanishupadhyay633@gmail.com";
const GREETING =
  "Hi, happy to help. You can ask about Avanish’s projects, actual production engineering, background or technical skills. I can help compare projects, look up specific details, and take you directly to the relevant material.";
const THINKING = "Retrieving professional context…";
const MODEL_ACTIVE_MESSAGE =
  "The browser’s local language model is now active. I’ll use retrieved profile evidence to synthesize answers, with direct actions to the portfolio.";
const DEFAULT_SUGGESTIONS = ["What has he built?", "Production experience", "Open resume", "Arrange a call"];
const FOLLOWUPS = {
  uday: ["How does the agent runtime work?", "What reliability problems did he solve?", "How did he optimise AWS costs?"],
  flakedx: ["How does the benchmark work?", "What makes it different from TellGap?", "Show the FlakeDx GitHub repository"],
  tellgap: ["Why does telemetry matter?", "Try the guided tour", "Show the TellGap repository"],
  neo: ["How does remote execution stay secure?", "Explain model failover", "Open Neo DevPilot GitHub"],
  skills: ["Which skills fit a backend role?", "What did he build in production?", "Open resume"],
  hiring: ["What makes him a strong candidate?", "Tell me about his leadership", "Arrange a call"],
  education: ["What did he build outside college?", "What leadership experience does he have?", "Open resume"]
};
const DEFAULT_NOTE =
  "Grounded profile search. Dictation uses your browser’s speech service; the site does not store audio or chats.";
const MODEL_NOTE =
  "Local model synthesizes verified profile information; generated wording may be imperfect. No chat sent to site servers.";
const MODEL_UNAVAILABLE_NOTE = "On-device AI is unavailable here. Grounded profile retrieval remains active.";
const TIME_ZONES = [
  ["Asia/Kolkata", "India • Kolkata (IST)"],
  ["Asia/Singapore", "Singapore"],
  ["Asia/Dubai", "Dubai"],
  ["Europe/London", "London"],
  ["Europe/Berlin", "Central Europe"],
  ["America/New_York", "New York (ET)"],
  ["America/Chicago", "Chicago (CT)"],
  ["America/Los_Angeles", "Los Angeles (PT)"],
  ["Australia/Sydney", "Sydney"],
  ["UTC", "UTC"]
];
const LAUNCHER_LABELS = {
  default: ["Ask about Avanish", "Portfolio assistant"],
  resumed: ["Resume assistant", "Conversation preserved"]
};
const speechSynthesisAvailable = typeof window !== "undefined" && !!window.speechSynthesis;

let nextMessageId = 0;
const message = (who, text, extra = {}) => ({ id: ++nextMessageId, who, text, kind: "profile", sources: [], actions: [], ...extra });
const greeting = () => message("assistant", GREETING);

const initialState = {
  launcherHidden: false,
  launcherExpanded: false,
  launcherLabel: "default",
  chatOpen: false,
  chatStarted: false,
  messages: [],
  suggestions: [],
  mode: "Professional profile guide",
  note: DEFAULT_NOTE,
  model: { hidden: true, disabled: false, text: "Enable on-device AI", title: "" },
  meetingStatus: "",
  meetingSending: false,
  copyFallback: "",
  listeningId: null
};

function reducer(state, action) {
  switch (action.type) {
    case "OPEN_CHAT":
      return {
        ...state,
        launcherHidden: true,
        launcherExpanded: true,
        chatOpen: true,
        chatStarted: true,
        messages: state.chatStarted ? state.messages : [greeting()],
        suggestions: state.chatStarted ? state.suggestions : DEFAULT_SUGGESTIONS
      };
    case "MINIMIZE_CHAT":
      if (!state.chatOpen) return state;
      return {
        ...state,
        chatOpen: false,
        launcherExpanded: false,
        launcherLabel: "resumed",
        launcherHidden: action.studioOpen ? state.launcherHidden : false
      };
    case "CLOSE_CHAT":
      if (!state.chatOpen) return state;
      return { ...state, chatOpen: false, launcherExpanded: false, launcherLabel: "default", launcherHidden: false };
    // The tour takes over the page: minimize the chat without moving focus, then hide the launcher.
    case "TOUR_OPEN":
      return {
        ...state,
        chatOpen: false,
        launcherExpanded: false,
        launcherLabel: state.chatOpen ? "resumed" : state.launcherLabel,
        launcherHidden: true
      };
    case "TOUR_CLOSE":
      return { ...state, launcherHidden: state.chatOpen ? state.launcherHidden : false };
    case "SEND_START":
      return {
        ...state,
        messages: [...state.messages, message("visitor", action.text), message("assistant", THINKING, { thinking: true })],
        suggestions: []
      };
    case "SEND_DONE":
      return {
        ...state,
        messages: state.messages.map((item) =>
          item.thinking
            ? message("assistant", action.result.text, {
                kind: action.result.mode,
                sources: action.result.sources || [],
                actions: action.result.actions
              })
            : item
        )
      };
    case "SET_SUGGESTIONS":
      return { ...state, suggestions: FOLLOWUPS[action.topic] || DEFAULT_SUGGESTIONS };
    case "RESET":
      return { ...state, messages: [greeting()], suggestions: DEFAULT_SUGGESTIONS };
    case "MODEL_AVAILABLE":
      return { ...state, model: { ...state.model, hidden: false, title: "Optional browser-native AI. May require a model download." } };
    case "MODEL_START":
      return { ...state, model: { ...state.model, disabled: true, text: "Preparing model…" }, mode: "Starting on-device model" };
    case "MODEL_PROGRESS":
      return { ...state, mode: action.text };
    case "MODEL_ENABLED":
      return {
        ...state,
        model: { ...state.model, text: "On-device AI active" },
        mode: "On-device AI · profile grounded",
        note: MODEL_NOTE,
        messages: [...state.messages, message("assistant", MODEL_ACTIVE_MESSAGE)]
      };
    case "MODEL_FAILED":
      return {
        ...state,
        model: { ...state.model, text: "AI unavailable" },
        mode: "Professional profile guide",
        note: MODEL_UNAVAILABLE_NOTE
      };
    case "MEETING_SENDING":
      return { ...state, meetingSending: true, meetingStatus: "", copyFallback: "" };
    case "MEETING_STATUS":
      return { ...state, meetingSending: false, meetingStatus: action.text, copyFallback: "" };
    case "COPY_FALLBACK":
      return { ...state, meetingSending: false, meetingStatus: "", copyFallback: action.text };
    case "LISTEN":
      return { ...state, listeningId: action.id };
    default:
      return state;
  }
}

// A field plus its dictation button. voice.attach() wires the button to the field.
function MicField({ children }) {
  return (
    <span className="voice-field">
      {children}
      <button type="button" className="mic-control" aria-pressed="false">
        <span className="mic-glyph" aria-hidden="true" />
      </button>
    </span>
  );
}

function ActionChip({ id, actions, isResume, minimizeChat }) {
  const action = actions[id];
  if (!action) return null;
  if (action.url) {
    return (
      <a
        className="action-chip"
        href={action.url}
        target={action.external ? "_blank" : undefined}
        rel={action.external ? "noopener noreferrer" : undefined}
        download={action.download ? "Avanish_Upadhyay_Resume.pdf" : undefined}
        onClick={action.section && !isResume ? () => minimizeChat() : undefined}
      >
        {action.label}
      </a>
    );
  }
  return (
    <button type="button" className="action-chip" onClick={action.run}>
      {action.label}
    </button>
  );
}

function ChatMessage({ message: item, listening, onListen, actions, isResume, minimizeChat }) {
  if (item.who === "visitor") {
    return (
      <div className="chat-message visitor">
        <p>{item.text}</p>
      </div>
    );
  }
  return (
    <div className={"chat-message assistant" + (item.thinking ? " thinking" : "")}>
      <div className="message-by">
        {item.kind === "on-device" ? "On-device AI · profile grounded" : "Portfolio guide"}
        {speechSynthesisAvailable && (
          <button
            type="button"
            className="read-answer"
            title="Read this answer aloud"
            aria-label="Listen to answer"
            data-playing={listening ? "true" : undefined}
            onClick={() => onListen(item.id, item.text)}
          >
            {listening ? "Stop" : "Listen"}
          </button>
        )}
      </div>
      <p>{item.text}</p>
      {item.sources.length > 0 && (
        <details className="answer-sources">
          <summary>Profile evidence ({item.sources.length})</summary>
          {item.sources.map((source, index) => (
            <div key={index}>
              <strong>{source.title}</strong>
              <p>{source.text}</p>
            </div>
          ))}
        </details>
      )}
      {item.actions.length > 0 && (
        <div className="chat-actions">
          {item.actions.map((id, index) => (
            <ActionChip key={index} id={id} actions={actions} isResume={isResume} minimizeChat={minimizeChat} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Byte, the recruiter assistant: chat launcher, chat panel and the "request a call" dialog.
 * Answers come from the local retrieval engine (conversation.js); nothing is sent to a server.
 */
const Assistant = forwardRef(function Assistant({ isResume = false, tour }, ref) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const app = useRef(null);
  const chat = useRef(null);
  const thread = useRef(null);
  const input = useRef(null);
  const launcher = useRef(null);
  const meeting = useRef(null);
  const meetingForm = useRef(null);
  const status = useRef(null);
  const copyText = useRef(null);
  const history = useRef([]);
  const pending = useRef(false);
  const generation = useRef(0);
  const modelEnabled = useRef(false);
  const previousFocus = useRef(null);
  const meetingPreviousFocus = useRef(null);

  const minimizeChat = useCallback(
    (restore = true) => {
      voice.cancel();
      voice.stopSpeaking();
      // Flush now: the launcher can only take focus once it is visible in the DOM.
      flushSync(() => dispatch({ type: "MINIMIZE_CHAT", studioOpen: !!tour.current?.studio?.isOpen() }));
      if (restore) launcher.current?.focus({ preventScroll: true });
    },
    [tour]
  );

  const openChat = useCallback(() => {
    if (tour.current?.studio?.isOpen()) tour.current.studio.minimize();
    previousFocus.current = document.activeElement;
    dispatch({ type: "OPEN_CHAT" });
    setTimeout(() => {
      input.current?.focus({ preventScroll: true });
      if (thread.current) thread.current.scrollTop = thread.current.scrollHeight;
    }, 60);
  }, [tour]);

  const closeChat = useCallback(() => {
    voice.cancel();
    voice.stopSpeaking();
    flushSync(() => dispatch({ type: "CLOSE_CHAT" }));
    const target = previousFocus.current;
    if (target?.isConnected && !target.closest("[hidden]")) target.focus({ preventScroll: true });
  }, []);

  const send = useCallback((question) => {
    const text = question.trim().slice(0, 500);
    if (!text || pending.current) return;
    pending.current = true;
    const currentGeneration = generation.current;
    const earlier = history.current.slice();
    dispatch({ type: "SEND_START", text });
    if (input.current) input.current.value = "";
    history.current.push({ who: "visitor", text });
    conversation
      .ask(text, earlier)
      .catch(() => conversation.answer(text, earlier))
      .then((result) => {
        // "New chat" invalidates anything still in flight.
        if (currentGeneration !== generation.current) return;
        history.current.push({ who: "assistant", text: result.text, topic: result.topic });
        pending.current = false;
        // Same order as the original: the answer is appended and scrolled into view while the
        // thread is still chip-free, then the follow-up chips appear and the thread shrinks.
        flushSync(() => dispatch({ type: "SEND_DONE", result }));
        dispatch({ type: "SET_SUGGESTIONS", topic: result.topic });
        if (!chat.current?.hidden) input.current?.focus({ preventScroll: true });
      });
  }, []);

  const reset = useCallback(() => {
    generation.current++;
    pending.current = false;
    history.current = [];
    voice.stopSpeaking();
    dispatch({ type: "RESET" });
  }, []);

  const listen = (id, text) => {
    if (state.listeningId === id) {
      voice.stopSpeaking();
      return;
    }
    voice.speak(text, { onEnd: () => dispatch({ type: "LISTEN", id: null }) });
    dispatch({ type: "LISTEN", id });
  };

  const enableModel = async () => {
    if (modelEnabled.current) return;
    dispatch({ type: "MODEL_START" });
    try {
      modelEnabled.current = await conversation.enableModel((progress) => {
        if (typeof progress === "number") {
          dispatch({ type: "MODEL_PROGRESS", text: "Downloading local model · " + Math.round(progress * 100) + "%" });
        }
      });
      if (!modelEnabled.current) throw new Error("not available");
      dispatch({ type: "MODEL_ENABLED" });
    } catch {
      dispatch({ type: "MODEL_FAILED" });
    }
  };

  // ---- request a call -------------------------------------------------------
  const field = (name) => meetingForm.current?.elements.namedItem(name);

  const openMeeting = useCallback((interests) => {
    meetingPreviousFocus.current = document.activeElement;
    voice.cancel();
    voice.stopSpeaking();
    dispatch({ type: "MEETING_STATUS", text: "" });
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: field("timezone").value,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      })
        .formatToParts(new Date())
        .map((part) => [part.type, part.value])
    );
    if (!field("date").value) field("date").value = parts.year + "-" + parts.month + "-" + parts.day;
    if (!field("time").value) field("time").value = "14:00";
    if (Array.isArray(interests) && interests.length && !field("purpose").value) {
      field("purpose").value = "I would like to discuss " + interests.join(", ") + ".";
    }
    if (!meeting.current.open) meeting.current.showModal();
  }, []);

  const closeMeeting = useCallback(() => {
    voice.cancel();
    if (meeting.current?.open) meeting.current.close();
    const previous = meetingPreviousFocus.current;
    if (previous?.isConnected) previous.focus({ preventScroll: true });
  }, []);

  const requestText = () => {
    if (!meetingForm.current.reportValidity()) return null;
    const name = field("name").value.trim();
    const email = field("email").value.trim();
    const date = field("date").value;
    const time = field("time").value;
    const zone = field("timezone").value;
    const purpose = field("purpose").value.trim();
    if (!isFuture(date, time, zone)) {
      dispatch({ type: "MEETING_STATUS", text: "Please choose a future date and time in the selected time zone." });
      field("date").focus();
      return null;
    }
    dispatch({ type: "MEETING_STATUS", text: "" });
    return (
      "Hi Avanish,\n\nI would like to arrange a conversation with you.\n\nName: " +
      name +
      "\nEmail: " +
      email +
      "\nProposed date: " +
      date +
      "\nProposed time: " +
      time +
      " (" +
      zone +
      ")\nPurpose: " +
      (purpose || "Discuss an opportunity") +
      "\n\nPlease let me know if this time works for you.\n\nBest regards,\n" +
      name
    );
  };

  const submitMeeting = async (event) => {
    event.preventDefault();
    const body = requestText();
    if (!body || state.meetingSending) return;
    if (canSendEmail) {
      dispatch({ type: "MEETING_SENDING" });
      const sent = await sendConversationRequest({
        name: field("name").value.trim(),
        email: field("email").value.trim(),
        message: body
      });
      if (sent) {
        meetingForm.current.reset();
        dispatch({ type: "MEETING_STATUS", text: "Request sent. Avanish will confirm availability by email." });
        return;
      }
    }
    // Direct delivery is unavailable or failed: hand over a prepared email instead.
    location.href =
      "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Portfolio — conversation request") + "&body=" + encodeURIComponent(body);
    dispatch({
      type: "MEETING_STATUS",
      text: canSendEmail
        ? "The request could not be sent automatically. An email draft was opened instead; send it from your email application to complete the request."
        : "Email draft requested. Send it from your email application to complete the request."
    });
  };

  const copyRequest = async () => {
    const body = requestText();
    if (!body) return;
    try {
      await navigator.clipboard.writeText(body);
      dispatch({ type: "MEETING_STATUS", text: "Meeting request copied." });
    } catch {
      dispatch({ type: "COPY_FALLBACK", text: body });
    }
  };

  // ---- actions offered by answers and by the tour ---------------------------
  const runDemo = useCallback(() => {
    minimizeChat();
    if (isResume) {
      location.href = "index.html#work";
      return;
    }
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(".trace-demo")?.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "center" });
    document.querySelector('[data-policy="candidate"]')?.focus({ preventScroll: true });
  }, [isResume, minimizeChat]);

  const actions = useMemo(() => {
    const home = isResume ? "index.html" : "";
    return {
      resume: { label: "Web resume", url: "resume.html" },
      pdf: { label: "Original PDF", url: "assets/Avanish_Resume.pdf", external: true },
      download: { label: "Download PDF", url: "assets/Avanish_Resume.pdf", download: true },
      github: { label: "GitHub profile", url: "https://github.com/itsmeavanish", external: true },
      linkedin: { label: "LinkedIn profile", url: "https://www.linkedin.com/in/avanish633/", external: true },
      email: { label: "Email Avanish", url: "mailto:" + EMAIL },
      work: { label: "Explore projects", url: home + "#work", section: true },
      experience: { label: "Production experience", url: home + "#experience", section: true },
      stack: { label: "Tech stack", url: home + "#stack", section: true },
      about: { label: "Background", url: home + "#about", section: true },
      flakedx: { label: "FlakeDx repo", url: "https://github.com/itsmeavanish/flakedx", external: true },
      tellgap: { label: "TellGap repo", url: "https://github.com/itsmeavanish/tellgap", external: true },
      neo: { label: "Neo DevPilot", url: "https://github.com/itsmeavanish/Neo--DevPilot-Agent", external: true },
      monitor: { label: "Model Usage Monitor", url: "https://github.com/itsmeavanish/Model-Usage-Track", external: true },
      avotangi: { label: "Avotangi", url: "https://github.com/itsmeavanish/WhatsApp-Bot-Agent", external: true },
      schedule: { label: "Request a call", run: () => openMeeting() },
      tour: { label: "Guided tour", run: () => tour.current.beginTour() },
      demo: { label: "Try TellGap demo", run: runDemo }
    };
  }, [isResume, openMeeting, runDemo, tour]);

  const tourAction = useCallback(
    (id, question, interests) => {
      if (id === "chat") {
        openChat();
        if (question) send(question);
        return;
      }
      if (id === "schedule") {
        openMeeting(interests);
        return;
      }
      const action = actions[id];
      if (action?.url) {
        if (action.external) window.open(action.url, "_blank", "noopener,noreferrer");
        else location.href = action.url;
      }
    },
    [actions, openChat, send, openMeeting]
  );

  useImperativeHandle(
    ref,
    () => ({
      openChat,
      openMeeting,
      tourAction,
      tourOpened: () => {
        voice.cancel();
        voice.stopSpeaking();
        dispatch({ type: "TOUR_OPEN" });
      },
      tourClosed: () => dispatch({ type: "TOUR_CLOSE" })
    }),
    [openChat, openMeeting, tourAction]
  );

  // ---- side effects ---------------------------------------------------------
  // Keep the newest message in view, as the original did after every append.
  useLayoutEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight;
  }, [state.messages]);

  // Dictation buttons for every field in the assistant.
  useEffect(() => {
    voice.attach(app.current);
  }, []);

  // Clipboard can be unavailable; the fallback shows the request for manual copying.
  useEffect(() => {
    if (!state.copyFallback) return;
    voice.attach(status.current);
    copyText.current.value = state.copyFallback;
    copyText.current.focus();
    copyText.current.select();
  }, [state.copyFallback]);

  // The optional browser-native model is only offered when the browser supports it.
  useEffect(() => {
    let alive = true;
    conversation.checkModel().then((availability) => {
      if (alive && ["available", "downloadable", "downloading"].includes(availability)) dispatch({ type: "MODEL_AVAILABLE" });
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape" && !meeting.current?.open && !tour.current?.studio?.isOpen() && !chat.current?.hidden) {
        minimizeChat();
      }
    };
    const onHide = () => {
      voice.cancel();
      voice.stopSpeaking();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("pagehide", onHide);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("pagehide", onHide);
    };
  }, [minimizeChat, tour]);

  const [labelTitle, labelSubtitle] = LAUNCHER_LABELS[state.launcherLabel];

  return (
    <div id="recruiter-app" ref={app}>
      <button
        type="button"
        className="chat-launch"
        id="chat-launch"
        aria-controls="chat-panel"
        aria-expanded={state.launcherExpanded}
        hidden={state.launcherHidden}
        onClick={openChat}
        ref={launcher}
      >
        <span className="chat-launch-icon" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span id="launcher-label">
          {labelTitle}
          <small>{labelSubtitle}</small>
        </span>
        <span aria-hidden="true" className="chat-arrow">
          ＋
        </span>
      </button>

      <aside id="chat-panel" className="chat-panel" aria-label="Portfolio assistant" hidden={!state.chatOpen} ref={chat}>
        <header className="chat-header">
          <div className="guide-identity">
            <img src="assets/avanish.jpg" alt="" />
            <div>
              <strong>Avanish's assistant</strong>
              <span id="assistant-mode">{state.mode}</span>
            </div>
          </div>
          <div className="chat-header-controls">
            <button type="button" id="chat-min" className="plain-icon" aria-label="Minimize assistant" title="Minimize" onClick={() => minimizeChat()}>
              −
            </button>
            <button id="chat-close" className="plain-icon" type="button" aria-label="Close assistant" title="Close" onClick={closeChat}>
              ×
            </button>
          </div>
        </header>
        <div className="chat-quick-actions">
          <a href="resume.html">Resume</a>
          <a href="https://github.com/itsmeavanish" target="_blank" rel="noopener">
            GitHub
          </a>
          <button type="button" data-schedule="" onClick={() => openMeeting()}>
            Request a call
          </button>
          <button type="button" id="chat-model" hidden={state.model.hidden} disabled={state.model.disabled} title={state.model.title || undefined} onClick={enableModel}>
            {state.model.text}
          </button>
        </div>
        <div className="chat-thread" id="chat-thread" role="log" aria-live="polite" aria-atomic="false" ref={thread}>
          {state.messages.map((item) => (
            <ChatMessage
              key={item.id}
              message={item}
              listening={state.listeningId === item.id}
              onListen={listen}
              actions={actions}
              isResume={isResume}
              minimizeChat={minimizeChat}
            />
          ))}
        </div>
        <div id="chat-suggestions" className="chat-suggestions" aria-label="Suggested questions">
          {state.suggestions.map((question) => (
            <button key={question} type="button" onClick={() => send(question)}>
              {question}
            </button>
          ))}
        </div>
        <form
          id="chat-form"
          className="chat-form"
          onSubmit={(event) => {
            event.preventDefault();
            voice.cancel();
            send(input.current.value);
          }}
        >
          <label className="sr-only" htmlFor="chat-input">
            Ask about Avanish
          </label>
          <MicField>
            <input id="chat-input" name="question" placeholder="Ask anything about Avanish…" maxLength={500} autoComplete="off" required ref={input} />
          </MicField>
          <button type="submit" aria-label="Send question">
            ↑
          </button>
          <p className="voice-status" data-voice-status="" role="status" hidden />
        </form>
        <div className="chat-bottom">
          <p className="chat-note" id="chat-note">
            {state.note}
          </p>
          <button type="button" className="chat-reset" id="chat-reset" onClick={reset}>
            New chat
          </button>
        </div>
      </aside>

      <dialog
        className="meeting-dialog"
        id="meeting-dialog"
        aria-labelledby="meeting-title"
        ref={meeting}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMeeting();
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeMeeting();
        }}
      >
        <div className="meeting-head">
          <div>
            <p className="eyebrow">
              <span className="tiny-line" /> Let's connect
            </p>
            <h2 id="meeting-title">Request a conversation.</h2>
          </div>
          <button type="button" className="plain-icon" id="meeting-close" aria-label="Close meeting request" onClick={closeMeeting}>
            ×
          </button>
        </div>
        <p className="meeting-intro">Propose a time and Avanish will receive your request by email. He will confirm availability directly.</p>
        <form id="meeting-form" ref={meetingForm} onSubmit={submitMeeting}>
          <div className="form-grid">
            <label>
              Name
              <MicField>
                <input name="name" required maxLength={80} autoComplete="name" placeholder="Your name" />
              </MicField>
            </label>
            <label>
              Work email
              <MicField>
                <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@company.com" />
              </MicField>
            </label>
          </div>
          <div className="form-grid">
            <label>
              Preferred date
              <MicField>
                <input name="date" type="date" required />
              </MicField>
            </label>
            <label>
              Preferred time
              <MicField>
                <input name="time" type="time" required />
              </MicField>
            </label>
          </div>
          <label>
            Time zone
            <MicField>
              <select name="timezone" required>
                {TIME_ZONES.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </MicField>
          </label>
          <label>
            What would you like to discuss?
            <MicField>
              <textarea name="purpose" rows={3} maxLength={600} placeholder="Role, company or project..." />
            </MicField>
          </label>
          <p className="voice-status" data-voice-status="" role="status" hidden />
          <p id="meeting-status" className="meeting-status" role="status" ref={status}>
            {state.copyFallback ? (
              <>
                Copy this meeting request:
                <MicField>
                  <textarea rows={5} ref={copyText} />
                </MicField>
              </>
            ) : (
              state.meetingStatus
            )}
          </p>
          <div className="form-actions">
            <button className="button primary" type="submit" disabled={state.meetingSending}>
              {state.meetingSending ? "Sending…" : "Send request"}
            </button>
            <button className="button secondary" type="button" id="copy-request" onClick={copyRequest}>
              Copy request
            </button>
          </div>
          <p className="meeting-note">
            No booking is confirmed. Microphone access and transcription depend on your browser. Your details are used only to
            email this request and are not stored on the site.
          </p>
        </form>
      </dialog>

      <p id="voice-global-status" className="voice-global-status" role="status" hidden />
    </div>
  );
});

export default Assistant;
