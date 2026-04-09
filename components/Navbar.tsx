"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "Products", "Tech Specs", "Contact"];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-5 transition-all duration-300 ${
        scrolled
          ? "bg-orange-300 backdrop-blur-md border-b border-orange-400 shadow-sm"
          : "bg-orange-400 backdrop-blur-sm"
      }`}
    >
      {/* Logo */}
      <span className="font-[Syne] font-extrabold text-xl tracking-widest text-gray-900 select-none">
        RULLL07
      </span>

      {/* Links */}
      <ul className="hidden md:flex items-center gap-10 list-none">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm text-gray-500 tracking-wide hover:text-gray-900 transition-colors duration-200"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button className="font-[Syne] text-xs font-bold tracking-widest uppercase px-6 py-2.5 bg-gray-900 text-white rounded-sm hover:bg-gray-700 transition-all duration-200 hover:-translate-y-px active:scale-95">
        Build Your PC
      </button>
    </motion.nav>
  );
}
