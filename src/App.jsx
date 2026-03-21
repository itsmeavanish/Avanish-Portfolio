import { BrowserRouter } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";

import { About, Contact, Experience, Feedbacks, Hero, Navbar, Tech, Works } from "./components";
import Footer from "./components/Footer";

// Animated gradient divider between sections
const SectionDivider = () => (
  <motion.div
    initial={{ scaleX: 0, opacity: 0 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    viewport={{ once: true, amount: 0.5 }}
    className="max-w-7xl mx-auto px-6 sm:px-16"
  >
    <div className="h-[1px] bg-gradient-to-r from-transparent via-[#915EFF]/30 to-transparent" />
  </motion.div>
);

// Floating decorative orbs that parallax on scroll
const FloatingOrbs = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        style={{ y: y1 }}
        className="absolute w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] -top-48 -left-48"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute w-[400px] h-[400px] bg-[#915EFF]/10 rounded-full blur-[100px] top-[40%] -right-32"
      />
      <motion.div
        style={{ y: y3 }}
        className="absolute w-[300px] h-[300px] bg-red-600/10 rounded-full blur-[80px] top-[70%] -left-24"
      />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden' id="home">
        <FloatingOrbs />
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Experience />
          <SectionDivider />
          <Tech />
          <SectionDivider />
          <Works />
          <SectionDivider />
          <Feedbacks />
          <SectionDivider />
          <Contact />
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
