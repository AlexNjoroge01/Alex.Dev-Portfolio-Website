
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-12 xl:px-24 pointer-events-none"
    >
      <div className="flex justify-between items-baseline max-w-[1920px] mx-auto">
        <div className="pointer-events-auto">
          <a 
            href="#home" 
            onClick={(e) => handleScroll(e, '#home')}
            className="text-3xl font-black uppercase tracking-tighter text-[#ff4d00] hover:scale-110 transition-transform duration-500 inline-block"
          >
            Alex.
          </a>
        </div>
        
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
        
        <div className="md:hidden pointer-events-auto">
            <button className="text-[10px] uppercase tracking-[0.4em] font-black border-b-2 border-[#ff4d00] pb-1">Menu</button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
