import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import { navLinks, personalInfo } from '../data';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      const currentSection = sections.reduce((current, section) => {
        if (window.scrollY + 140 >= section.offsetTop) {
          return section.id;
        }
        return current;
      }, 'home');

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'border-b border-white/10 bg-[#08090d]/95 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4 md:px-12">
        <a href="#home" className="text-2xl font-black tracking-tight text-white">
          {personalInfo.name.split(' ')[0]}
          <span className="ml-1 text-[#f05b56]">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`relative text-sm font-medium uppercase tracking-[0.16em] transition ${
                    activeSection === sectionId ? 'text-white' : 'text-[#aaa7a4] hover:text-white'
                  }`}
                >
                  <span className="after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-[#B8791A] after:to-[#D9B57C] after:transition-transform after:duration-300 hover:after:scale-x-100">
                    {link.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="theme-toggle flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-[#f05b56]"
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <FaSun size={15} /> : <FaMoon size={15} />}
          </button>

          <a
            href="#contact"
            className="hidden rounded-full bg-[#f05b56] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#ff6b66] md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            className="rounded-full border border-amber-200/50 bg-white/90 p-2 text-[#4A2E17] transition hover:border-amber-300 hover:text-[#4A2E17] md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="glass border-t border-amber-200/40 md:hidden"
          >
            <ul className="flex flex-col space-y-4 px-6 py-5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-base font-medium text-[#4A2E17] transition hover:text-[#B8791A]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
