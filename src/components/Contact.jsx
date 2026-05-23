import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn, fadeIn } from "../utils/motion";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail, HiArrowRight } from "react-icons/hi";

/* ───────────────────────────────────────────────
   Premium split-screen Contact section
   Left:  Bold CTA + gradient text + socials
   Right: Glassmorphic form with floating labels
   ─────────────────────────────────────────────── */

// ─── Floating label input component ───
const FloatingInput = ({ label, type = "text", name, value, onChange, isTextarea = false }) => {
  const Tag = isTextarea ? "textarea" : "input";
  const hasValue = value && value.length > 0;

  return (
    <div className="relative group">
      <Tag
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        rows={isTextarea ? 5 : undefined}
        placeholder=" "
        className={`peer w-full bg-transparent border-b-2 border-white/10 focus:border-[#915EFF] outline-none text-white text-[15px] pt-6 pb-3 px-0 transition-all duration-300 placeholder-transparent ${
          isTextarea ? "resize-none min-h-[140px]" : ""
        }`}
      />
      <label
        className={`absolute left-0 text-[14px] transition-all duration-300 pointer-events-none ${
          hasValue
            ? "top-0 text-[11px] text-[#915EFF] font-semibold tracking-wider uppercase"
            : "top-6 text-white/40 peer-focus:top-0 peer-focus:text-[11px] peer-focus:text-[#915EFF] peer-focus:font-semibold peer-focus:tracking-wider peer-focus:uppercase"
        }`}
      >
        {label}
      </label>
      {/* Animated underline */}
      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#915EFF] to-[#6366f1] peer-focus:w-full transition-all duration-500" />
    </div>
  );
};

// ─── Social link button ───
const SocialButton = ({ href, icon: Icon, label, delay }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -4, scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="w-14 h-14 rounded-2xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center text-white/40 hover:text-[#915EFF] hover:border-[#915EFF]/30 hover:bg-[#915EFF]/[0.06] hover:shadow-[0_8px_30px_-8px_rgba(145,94,255,0.25)] transition-all duration-400"
  >
    <Icon className="text-[20px]" />
  </motion.a>
);

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [showFallbackModal, setShowFallbackModal] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  // EmailJS config
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const isValidEmail = (val) => /.+@.+\..+/.test(val);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      alert("Please fill out all fields.");
      return;
    }
    if (!isValidEmail(form.email)) {
      alert("Please enter a valid email address.");
      return;
    }
    setLoading(true);

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            to_name: "Avanish",
            from_email: form.email,
            to_email: "avanishupadhyay633@gmail.com",
            message: form.message,
          },
          publicKey
        );
        setSendSuccess(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSendSuccess(false), 4000);
      } catch (error) {
        console.error("EmailJS failed:", error);
        setShowFallbackModal(true);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
      setShowFallbackModal(true);
    }
  };

  const mailtoLink = `mailto:avanishupadhyay633@gmail.com?subject=${encodeURIComponent(
    `Contact from ${form.name}`
  )}&body=${encodeURIComponent(
    `Hi Avanish,\n\nMy name is ${form.name}.\n\n${form.message}\n\nReply to: ${form.email}`
  )}`;

  return (
    <div className="relative overflow-hidden py-12 sm:py-20">
      {/* ─── Background decorative elements ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large gradient orb */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#915EFF]/[0.04] blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#6366f1]/[0.03] blur-[100px]" />
        {/* Dot grid */}
        <div className="absolute inset-0 dot-grid opacity-40" />
      </div>

      {/* ─── Fallback Modal ─── */}
      <AnimatePresence>
        {showFallbackModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-md w-full rounded-3xl overflow-hidden"
            >
              {/* Gradient header bar */}
              <div className="h-1.5 bg-gradient-to-r from-[#915EFF] via-[#6366f1] to-[#06b6d4]" />

              <div className="bg-[#0d0a1f]/95 backdrop-blur-xl border border-white/[0.06] p-8 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#915EFF]/10 border border-[#915EFF]/20 flex items-center justify-center text-3xl mb-5">
                  📬
                </div>
                <h3 className="text-white text-[22px] font-bold tracking-tight">
                  Setup EmailJS
                </h3>
                <p className="text-[#8892b0] text-[14px] leading-relaxed mt-3">
                  Configure your inbox delivery by adding these keys to your{" "}
                  <code className="text-[#915EFF] bg-[#915EFF]/10 px-1.5 py-0.5 rounded text-[12px]">.env</code> file:
                </p>

                <div className="mt-5 bg-[#050816] rounded-xl border border-white/[0.04] p-4 text-left font-mono text-[12px] text-[#8892b0] space-y-1.5 select-all">
                  <div>
                    <span className="text-[#915EFF]">VITE_EMAILJS_SERVICE_ID</span>=...
                  </div>
                  <div>
                    <span className="text-[#915EFF]">VITE_EMAILJS_TEMPLATE_ID</span>=...
                  </div>
                  <div>
                    <span className="text-[#915EFF]">VITE_EMAILJS_PUBLIC_KEY</span>=...
                  </div>
                </div>

                <p className="text-[#8892b0] text-[13px] leading-relaxed mt-5 mb-6">
                  Meanwhile, your message is pre-filled — send it instantly via your email client!
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={mailtoLink}
                    onClick={() => {
                      setShowFallbackModal(false);
                      setForm({ name: "", email: "", message: "" });
                    }}
                    className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#915EFF] to-[#6366f1] hover:from-[#7c4ddb] hover:to-[#5b52e0] text-white font-bold text-[13px] transition-all duration-300 text-center shadow-lg shadow-[#915EFF]/20"
                  >
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowFallbackModal(false)}
                    className="flex-1 py-3.5 px-6 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-white/70 hover:text-white font-bold text-[13px] transition-all duration-300"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Main Content Grid ─── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* ─── Left Pane: CTA + Info ─── */}
        <motion.div
          variants={slideIn("left", "tween", 0.1, 0.7)}
          className="relative"
        >
          {/* Pulsing background orb */}
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#915EFF]/[0.06] blur-[80px] animate-pulse" />

          <div className="relative">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[13px] font-mono font-bold tracking-[0.2em] uppercase text-[#915EFF]/60 mb-4"
            >
              Get in touch
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[42px] sm:text-[56px] lg:text-[64px] font-black leading-[1.05] tracking-tight"
            >
              <span className="text-white">Let's work</span>
              <br />
              <span className="bg-gradient-to-r from-[#915EFF] via-[#6366f1] to-[#06b6d4] bg-clip-text text-transparent">
                together.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-[#8892b0] text-[16px] leading-[1.8] max-w-md"
            >
              From sleek frontend to reliable backend — I create experiences that
              feel premium and perform fast.
            </motion.p>

            {/* Email link */}
            <motion.a
              href="mailto:avanishupadhyay633@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ x: 4 }}
              className="mt-8 inline-flex items-center gap-3 text-[18px] sm:text-[20px] font-semibold text-white hover:text-[#915EFF] transition-colors duration-300 group"
            >
              <span className="w-10 h-10 rounded-xl bg-[#915EFF]/10 border border-[#915EFF]/20 flex items-center justify-center group-hover:bg-[#915EFF]/20 transition-all duration-300">
                <HiOutlineMail className="text-[#915EFF] text-[18px]" />
              </span>
              avanishupadhyay633@gmail.com
            </motion.a>

            {/* Status badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.05] px-4 py-2 text-[12px] font-semibold text-green-400">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available for projects
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] px-4 py-2 text-[12px] font-semibold text-white/50">
                ⚡ Usually responds within 24h
              </span>
            </motion.div>

            {/* Social links */}
            <div className="mt-10 flex gap-3">
              <SocialButton
                href="https://github.com/itsmeavanish"
                icon={FaGithub}
                label="GitHub"
                delay={0.5}
              />
              <SocialButton
                href="https://www.linkedin.com/in/avanish633/"
                icon={FaLinkedin}
                label="LinkedIn"
                delay={0.6}
              />
              <SocialButton
                href="https://www.instagram.com/theycallmeavanish/?hl=en"
                icon={FaInstagram}
                label="Instagram"
                delay={0.7}
              />
            </div>
          </div>
        </motion.div>

        {/* ─── Right Pane: Form ─── */}
        <motion.div
          variants={slideIn("right", "tween", 0.15, 0.7)}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden">
            {/* Top gradient accent */}
            <div className="h-[2px] bg-gradient-to-r from-transparent via-[#915EFF]/40 to-transparent" />

            <div className="bg-[#0d0a1f]/80 backdrop-blur-xl border border-white/[0.05] rounded-b-3xl p-8 sm:p-10">
              {/* Success message */}
              <AnimatePresence>
                {sendSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl border border-green-500/20 bg-green-500/[0.05] text-green-400 text-[14px] font-semibold text-center"
                  >
                    ✅ Message sent successfully! I'll get back to you soon.
                  </motion.div>
                )}
              </AnimatePresence>

              <h3 className="text-white text-[24px] font-bold tracking-tight mb-2">
                Send a message
              </h3>
              <p className="text-[#8892b0] text-[14px] mb-10">
                Share your idea, timeline, and goal — I'll reply with a clear plan.
              </p>

              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8">
                <FloatingInput
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
                <FloatingInput
                  label="Email Address"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
                <FloatingInput
                  label="Your Message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  isTextarea
                />

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{
                    y: -3,
                    boxShadow: "0 16px 40px -8px rgba(145,94,255,0.4)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="relative group/btn w-full sm:w-auto sm:self-start px-10 py-4 rounded-xl bg-gradient-to-r from-[#915EFF] to-[#6366f1] text-white font-bold text-[14px] tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2 justify-center">
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <HiArrowRight className="text-[16px] transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </>
                    )}
                  </span>
                  {/* Shine sweep */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-700" />
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
