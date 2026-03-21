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

  // Scroll-spy: detect which section is in view
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 100);

    const scrollY = window.scrollY + 150; // offset for navbar height
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const section = document.getElementById(sectionIds[i]);
      if (section && section.offsetTop <= scrollY) {
        const matchedNav = navLinks.find((n) => n.id === sectionIds[i]);
        if (matchedNav) setActive(matchedNav.title);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <nav className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-50 transition-all duration-300 ${scrolled ? "bg-primary/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/10" : "bg-transparent"}`}>
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link to='/' className='flex items-center gap-2 group' onClick={() => { setActive("Home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <img src={Avanish} alt='logo' className='w-10 h-10 object-cover rounded-full border-2 border-[#915EFF] group-hover:border-white transition-colors duration-200' />
          <p className='text-white text-[18px] font-bold cursor-pointer'>Avanish</p>
        </Link>

        <ul className='list-none hidden sm:flex flex-row gap-10'>
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`relative text-[18px] font-medium transition-colors duration-200 cursor-pointer ${active === nav.title ? "text-white" : "text-secondary"} hover:text-[#915EFF]`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
              {/* Active indicator dot */}
              <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#915EFF] transition-all duration-300 ${active === nav.title ? "opacity-100 scale-100" : "opacity-0 scale-0"}`} />
            </li>
          ))}
        </ul>

        <div className='sm:hidden flex items-center'>
          <button
            type='button'
            onClick={() => setToggle((prev) => !prev)}
            aria-label='Toggle navigation menu'
            className='p-2 rounded-lg border border-white/20 bg-white/5 active:scale-95 transition-transform'
          >
            <img src={toggle ? close : menu} alt='menu' className='w-[20px] h-[20px] object-contain' />
          </button>

          <div className={`${!toggle ? "opacity-0 pointer-events-none translate-y-2" : "opacity-100 pointer-events-auto translate-y-0"} transition-all duration-200 p-6 absolute top-20 right-6 min-w-[180px] z-30 rounded-xl bg-primary/95 backdrop-blur-md border border-white/10 shadow-xl`}>
            <ul className='list-none flex flex-col gap-4 w-full'>
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-medium cursor-pointer text-[16px] ${active === nav.title ? "text-white" : "text-secondary"} hover:text-[#915EFF] transition-colors duration-200`}
                  onClick={() => {
                    setToggle(false);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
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
