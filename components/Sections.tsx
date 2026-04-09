"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { XIcon } from "lucide-react";

// ─── Stats Bar ────────────────────────────────────────────────
const stats = [
  { num: "2.4K+", desc: "Products in stock" },
  { num: "180+",  desc: "Top brands" },
  { num: "98%",   desc: "Customer satisfaction" },
  { num: "24/7",  desc: "Technical support" },
];

export function StatsBar() {
  return (
    <div className="flex flex-col sm:flex-row border-t border-b border-gray-100">
      {stats.map(({ num, desc }, i) => (
        <div
          key={desc}
          className={`flex-1 px-12 py-7 ${
            i < stats.length - 1 ? "border-b sm:border-b-0 sm:border-r border-gray-100" : ""
          }`}
        >
          <p className="font-[Syne] text-3xl font-bold text-gray-900">{num}</p>
          <p className="text-xs text-gray-400 mt-1 tracking-wide">{desc}</p>
        </div>
      ))}
    </div>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────
export function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="bg-gray-900 px-6 md:px-12 py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-10"
    >
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-xs tracking-[0.15em] uppercase text-gray-400 mb-4">Custom Build</p>
        <h2 className="font-[Syne] text-4xl md:text-5xl font-bold text-white leading-tight max-w-lg">
          Ready to build your{" "}
          <span className="text-gray-400">dream PC?</span>
        </h2>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, x: 24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ backgroundColor: "#f3f4f6" }}
        whileTap={{ scale: 0.97 }}
        className="font-[Syne] text-xs font-bold tracking-widest uppercase px-10 py-4 bg-white text-gray-900 rounded-sm whitespace-nowrap transition-colors duration-200"
      >
        Build Your PC →
      </motion.button>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────
const footerLinks = {
  Shop: ["Gaming", "Workstation", "Accessories", "Build Guides"],
  Company: ["About", "Warranty", "Contact", "Careers"],
};

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 px-6 md:px-12 pt-16 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1.5fr] gap-10 mb-12">

        {/* Brand */}
        <div>
          <span className="font-[Syne] font-extrabold text-xl tracking-widest text-gray-900 block mb-4">
            RULLL07
          </span>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            Your trusted partner for premium computer hardware, gaming gear, and professional
            workstation equipment.
          </p>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="font-[Syne] text-xs font-bold tracking-[0.12em] uppercase text-gray-900 mb-4">
              {heading}
            </h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-gray-900 transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter */}
        <div>
          <h4 className="font-[Syne] text-xs font-bold tracking-[0.12em] uppercase text-gray-900 mb-4">
            Newsletter
          </h4>
          <p className="text-sm text-gray-400 mb-3 leading-relaxed">
            Get the latest deals and launches.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 text-sm border border-gray-200 border-r-0 bg-white text-gray-900 placeholder:text-gray-300 outline-none focus:border-gray-400 rounded-l-sm transition-colors"
            />
            <button className="font-[Syne] text-xs font-bold tracking-wide px-4 py-2.5 bg-gray-900 text-white rounded-r-sm hover:bg-gray-700 transition-colors duration-200">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-8 border-t border-gray-100 gap-4">
        <p className="text-xs text-gray-400">&copy; 2025 RULLL07. All rights reserved.</p>
        <div className="flex items-center gap-3">
          {[XIcon].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-8 h-8 rounded-sm border border-gray-200 flex items-center justify-center hover:border-gray-400 hover:bg-white transition-all duration-200"
            >
              <Icon size={13} className="text-gray-400 stroke-[1.5]" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
