import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { styles } from "../styles";
import { navLinks } from "../constants";
import { menu, close, Avanish } from "../assets";

const sectionIds = ["home", "about", "work", "projects", "contact"];

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll-spy: detect which section is in view using bounding client rects
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 100);

    // If we've scrolled to the very bottom, highlight Contact
    const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 30;
    if (isAtBottom) {
      setActive("Contact");
      return;
    }

    const scrollY = window.scrollY + 180; // offset for navbar height + buffer
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const section = document.getElementById(sectionIds[i]);
      if (section) {
        const rect = section.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        if (absoluteTop <= scrollY) {
          const matchedNav = navLinks.find((n) => n.id === sectionIds[i]);
          if (matchedNav) {
            setActive(matchedNav.title);
            break;
          }
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl rounded-2xl md:rounded-full transition-all duration-500 py-3.5 px-6 sm:px-8 bg-glass border-glass shadow-xl shadow-black/15 ${scrolled ? "bg-slate-950/80 border-white/15 shadow-black/30" : "bg-slate-900/40 border-white/5"}`}>
      <div className='w-full flex justify-between items-center mx-auto'>
        <Link to='/' className='flex items-center gap-3.5 group' onClick={() => { setActive("Home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <img src={Avanish} alt='logo' className='w-9 h-9 object-cover rounded-full border-2 border-indigo-500 group-hover:border-white transition-colors duration-300' />
          <p className='text-white text-[16px] sm:text-[18px] font-bold tracking-tight cursor-pointer group-hover:text-indigo-300 transition-colors duration-200'>Avanish</p>
        </Link>

        <ul className='list-none hidden sm:flex flex-row gap-8 lg:gap-10'>
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`relative text-[15px] sm:text-[16px] font-medium transition-colors duration-300 cursor-pointer ${active === nav.title ? "text-white" : "text-slate-400"} hover:text-white`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
              {/* Active indicator dot with elegant pulse */}
              <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400 transition-all duration-300 ${active === nav.title ? "opacity-100 scale-100" : "opacity-0 scale-0"}`} />
            </li>
          ))}
        </ul>

        <div className='sm:hidden flex items-center'>
          <button
            type='button'
            onClick={() => setToggle((prev) => !prev)}
            aria-label='Toggle navigation menu'
            className='p-2 rounded-xl border border-white/10 bg-white/5 active:scale-95 transition-transform'
          >
            <img src={toggle ? close : menu} alt='menu' className='w-[18px] h-[18px] object-contain filter invert opacity-80' />
          </button>

          <div className={`${!toggle ? "opacity-0 pointer-events-none translate-y-2 scale-95" : "opacity-100 pointer-events-auto translate-y-0 scale-100"} transition-all duration-300 p-6 absolute top-16 right-0 min-w-[200px] z-50 rounded-2xl bg-slate-950/95 backdrop-blur-xl border border-white/10 shadow-2xl origin-top-right`}>
            <ul className='list-none flex flex-col gap-4 w-full'>
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-semibold cursor-pointer text-[15px] py-1 rounded-lg px-2 transition-all duration-200 ${active === nav.title ? "text-white bg-white/10" : "text-slate-400"} hover:text-white hover:bg-white/5`}
                  onClick={() => {
                    setToggle(false);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`} className="block w-full">{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
