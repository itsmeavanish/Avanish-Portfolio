import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { FaGithub, FaInstagram, FaLinkedin, FaRegClock } from "react-icons/fa";
import { HiOutlineSparkles, HiOutlineMail } from "react-icons/hi";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const API_BASE = "https://avanishportfolio.vercel.app";
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/itsmeavanish",
      icon: FaGithub,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/avanish633/",
      icon: FaLinkedin,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/theycallmeavanish/?hl=en",
      icon: FaInstagram,
    },
  ];

  const isValidEmail = (value) => /.+@.+\..+/.test(value);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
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

    try {
      const response = await fetch(`${API_BASE}/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        alert("Failed to send message. Try again later.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`mt-12 grid xl:grid-cols-[1.15fr_0.85fr] grid-cols-1 gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.15, 0.7)}
        className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(251,146,60,0.14),transparent_45%),#100d25] p-8 rounded-2xl border border-white/10 hover:border-cyan-300/30 transition-colors duration-500"
      >
        <div className="pointer-events-none absolute -top-10 -left-10 h-36 w-36 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-8 -right-12 h-44 w-44 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative">
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact.</h3>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-slate-300">
            Let us build something meaningful together. Share your idea,
            timeline, and goal, and I will get back with a clear execution plan.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-500/10 px-4 py-1.5 text-[12px] font-semibold tracking-wide text-cyan-200">
              <HiOutlineSparkles className="text-[14px]" />
              Fast response
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/25 bg-orange-500/10 px-4 py-1.5 text-[12px] font-semibold tracking-wide text-orange-200">
              <FaRegClock className="text-[13px]" />
              Open to freelance and internships
            </span>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-6"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className="bg-primary/80 py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-cyan-400 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] transition-all duration-200"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email address"
              className="bg-primary/80 py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-cyan-400 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] transition-all duration-200"
            />
          </label>
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2">Your Message</span>
            <textarea
              rows={7}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What do you want to say?"
              className="bg-primary/80 py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-white/10 focus:border-cyan-400 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] transition-all duration-200 resize-none"
            />
          </label>

          <motion.button
            type="submit"
            whileHover={{
              y: -2,
              boxShadow: "0 10px 28px rgba(14,165,233,0.35)",
            }}
            whileTap={{ scale: 0.97 }}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 py-3 px-10 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-cyan-900/40 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.15, 0.7)}
        className="xl:h-auto bg-[linear-gradient(170deg,rgba(17,24,39,0.96)_0%,rgba(10,14,28,0.98)_100%)] rounded-2xl p-8 flex flex-col justify-between border border-white/10 hover:border-cyan-300/25 transition-colors duration-500"
      >
        <div>
          <h4 className="text-white text-[30px] font-black tracking-tight mb-3">
            Let&apos;s Build Your Next Big Thing
          </h4>
          <p className="text-slate-300 text-[16px] leading-7 mb-7">
            From sleek frontend to reliable backend, I create experiences that
            feel premium and perform fast.
          </p>

          <div className="rounded-xl border border-cyan-300/20 bg-cyan-500/10 p-4">
            <p className="text-[12px] uppercase tracking-[0.16em] text-cyan-200/90 mb-2">
              Primary Email
            </p>
            <a
              href="mailto:avanishupadhyay633@gmail.com"
              className="inline-flex items-center gap-2 text-[17px] text-cyan-100 font-semibold hover:text-white transition-colors duration-200"
            >
              <HiOutlineMail className="text-[20px]" />
              avanishupadhyay633@gmail.com
            </a>
          </div>

          <div className="mt-7 grid sm:grid-cols-2 grid-cols-1 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[12px] uppercase tracking-[0.14em] text-slate-400">
                Availability
              </p>
              <p className="mt-2 text-[15px] font-semibold text-white">
                Open for projects
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-[12px] uppercase tracking-[0.14em] text-slate-400">
                Response Time
              </p>
              <p className="mt-2 text-[15px] font-semibold text-white">
                Usually within 24 hours
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[12px] uppercase tracking-[0.16em] text-slate-400 mb-4">
            Social Presence
          </p>
          <div className="grid sm:grid-cols-3 grid-cols-3 gap-3">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <motion.a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="h-14 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white hover:border-cyan-300/45 hover:bg-cyan-500/10 transition-colors duration-200"
              >
                <Icon className="text-[20px]" />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
