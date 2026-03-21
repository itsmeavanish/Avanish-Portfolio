import React from "react";
import { motion } from "framer-motion";

export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/avanish633/",
    icon: "/icons/linkedin.svg",
  },
  {
    name: "GitHub",
    url: "https://github.com/itsmeavanish",
    icon: "/icons/github.svg",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/theycallmeavanish",
    icon: "/icons/instagram.svg",
  },
];

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-primary py-8 px-4 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-secondary text-sm">
          &copy; {new Date().getFullYear()} Avanish Upadhyay. All rights reserved.
        </p>

        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              whileHover={{ y: -2, scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <img
                src={link.icon}
                alt={link.name}
                className="w-6 h-6 opacity-70 hover:opacity-100 transition-opacity duration-200"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
