import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false); // Close mobile menu after clicking a link
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-12 xl:px-24 pointer-events-none"
    >
      <div className="flex justify-between items-baseline max-w-[1920px] mx-auto">
        {/* Logo */}
        <div className="pointer-events-auto">
          <a
            href="#home"
            onClick={(e) => handleScroll(e, '#home')}
            className="text-3xl font-black uppercase tracking-tighter text-[#ff4d00] hover:scale-110 transition-transform duration-500 inline-block"
          >
            AN.
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-16 pointer-events-auto">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-[10px] uppercase tracking-[0.4em] font-black text-zinc-900 hover:text-[#ff4d00] transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#ff4d00] transition-all duration-700 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden pointer-events-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[10px] uppercase tracking-[0.4em] font-black border-b-2 border-[#ff4d00] pb-1"
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 w-full bg-[#fcfaf7] shadow-2xl md:hidden pointer-events-auto"
        >
          <div className="flex flex-col items-center py-12 space-y-8 px-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-2xl font-black uppercase tracking-tighter text-zinc-900 hover:text-[#ff4d00] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;