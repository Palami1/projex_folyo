import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", title: "Home" },
    { id: "about", title: "About" },
    { id: "skills", title: "Skills" },
    { id: "services", title: "Services" },
    { id: "portfolio", title: "Portfolio" },
    { id: "contact", title: "Contact" }
  ];

  return (
    <nav className={`w-full flex items-center py-5 fixed top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-dark/95 backdrop-blur-sm shadow-xl' : 'bg-transparent'}`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-6 sm:px-16">
        <a href="#home" className="flex items-center gap-2" onClick={() => { setActive("Home"); window.scrollTo(0, 0); }}>
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-2xl text-dark">
            R
          </div>
        </a>

        <ul className="list-none hidden sm:flex flex-row gap-8">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.title ? "text-primary" : "text-light"
              } hover:text-primary transition-colors text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        {/* Mobile menu Button */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <button 
            onClick={() => setToggle(!toggle)} 
            className="text-light z-[100] p-2 hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Toggle Menu"
          >
            {toggle ? <X size={32} className="text-primary" /> : <Menu size={32} />}
          </button>

          <AnimatePresence>
            {toggle && (
              <>
                {/* Backdrop Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setToggle(false)}
                  className="fixed inset-0 bg-dark/60 backdrop-blur-md z-[80]"
                />
                
                {/* Side Menu */}
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-card z-[90] shadow-2xl border-l border-white/5 p-10 flex flex-col pt-24"
                >
                  <div className="flex flex-col gap-8">
                    {navLinks.map((nav, index) => (
                      <motion.div
                        key={nav.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                      >
                        <a
                          href={`#${nav.id}`}
                          className={`text-3xl font-bold transition-all duration-300 ${
                            active === nav.title ? "text-primary pl-4 border-l-4 border-primary" : "text-gray-400 hover:text-light"
                          }`}
                          onClick={() => {
                            setToggle(false);
                            setActive(nav.title);
                          }}
                        >
                          {nav.title}
                        </a>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <div className="w-full h-px bg-white/5 mb-8" />
                    <p className="text-gray-500 text-sm font-medium">© 2026 Fino Portfolio</p>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
