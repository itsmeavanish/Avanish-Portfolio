// ─── Smooth scroll-reveal variant (used by SectionWrapper) ───
export const sectionReveal = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      ease: [0.25, 0.1, 0.25, 1],
      duration: 0.6,
      delay,
    },
  },
});

// ─── Stagger container for child animations ───
export const staggerContainer = (staggerChildren, delayChildren) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: staggerChildren || 0.12,
      delayChildren: delayChildren || 0,
    },
  },
});

// ─── Stagger item (children inside stagger container) ───
export const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      ease: [0.25, 0.1, 0.25, 1],
      duration: 0.5,
    },
  },
};

// ─── Text reveal variant (section headings) ───
export const textVariant = (delay) => ({
  hidden: { y: -30, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      ease: [0.25, 0.1, 0.25, 1],
      duration: 0.6,
      delay: delay || 0,
    },
  },
});

// ─── Directional fade-in ───
export const fadeIn = (direction, type, delay, duration) => ({
  hidden: {
    x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
    y: direction === "up" ? 60 : direction === "down" ? -60 : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type: type || "tween",
      delay: delay || 0,
      duration: duration || 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

// ─── Zoom in ───
export const zoomIn = (delay, duration) => ({
  hidden: { scale: 0.85, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "tween",
      delay: delay || 0,
      duration: duration || 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

// ─── Slide in (panels, contact sections) ───
export const slideIn = (direction, type, delay, duration) => ({
  hidden: {
    x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
    y: direction === "up" ? "100%" : direction === "down" ? "100%" : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type: type || "tween",
      delay: delay || 0,
      duration: duration || 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

// ─── Card hover spring (for whileHover on project cards) ───
export const cardHover = {
  y: -6,
  transition: { type: "spring", stiffness: 300, damping: 20 },
};

// ─── Scale up on hover (for images) ───
export const imageHover = {
  scale: 1.04,
  transition: { type: "tween", duration: 0.35, ease: "easeOut" },
};

// ─── Premium project card stagger (large cards, delayed stagger) ───
export const projectCardVariant = (index) => ({
  hidden: { opacity: 0, y: 60, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "tween",
      ease: [0.25, 0.1, 0.25, 1],
      duration: 0.7,
      delay: index * 0.15,
    },
  },
});

// ─── Word-by-word reveal container ───
export const wordRevealContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

// ─── Single word reveal ───
export const wordRevealChild = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      ease: [0.25, 0.1, 0.25, 1],
      duration: 0.35,
    },
  },
};

// ─── Tag badge pop-in ───
export const tagPopIn = (index) => ({
  hidden: { opacity: 0, scale: 0.7, y: 10 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      delay: 0.3 + index * 0.05,
    },
  },
});
