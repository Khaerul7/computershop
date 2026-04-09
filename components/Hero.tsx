"use client";

import { motion, Variants } from "framer-motion";
import { Cpu, HardDrive, MemoryStick, Monitor } from "lucide-react";

const heroProducts = [
  { icon: Monitor,   label: "RTX 4090",   sub: "GPU · NVIDIA",   price: "Rp 24.9jt", delay: 0 },
  { icon: Cpu,       label: "Core i9-14K", sub: "CPU · Intel",    price: "Rp 9.5jt",  delay: 0.7 },
  { icon: MemoryStick, label: "DDR5 64GB", sub: "RAM · Corsair",  price: "Rp 3.2jt",  delay: 1.4 },
  { icon: HardDrive, label: "980 Pro 2TB", sub: "SSD · Samsung",  price: "Rp 2.1jt",  delay: 2.1 },
];

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-12 pt-20 bg-white relative overflow-hidden">

      {/* Background panel */}
      <div className="absolute right-[-6%] top-[8%] w-[54%] h-[80%] bg-slate-800 rounded-sm z-0 hidden sm:block" />

      {/* Left: Text */}
      <motion.div
        className="relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp}>
          <span className="inline-block text-xs font-medium tracking-[0.15em] uppercase text-gray-400 border border-gray-200 px-4 py-1.5 rounded-sm mb-10">
            Hardware · Gaming · Workstation
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-[Syne] text-5xl md:text-6xl font-extrabold leading-[1.07] tracking-tight text-gray-900 mb-6"
        >
          Elevate Your<br />
          <span className="text-gray-300">Gear with</span><br />
          RULLL07
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-base font-light text-gray-500 leading-relaxed max-w-md mb-10"
        >
          Premium components, meticulously curated for performance.
          From gaming rigs to professional workstations — we've got you covered.
        </motion.p>

        <motion.div variants={fadeUp} className="flex items-center gap-6">
          <button className="font-[Syne] text-xs font-bold tracking-widest uppercase px-8 py-3.5 bg-gray-900 text-white rounded-sm hover:bg-gray-600 transition-all duration-200 hover:-translate-y-px">
            Shop Now
          </button>
          <button className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200 flex items-center gap-1.5">
            Explore Builds <span>&rarr;</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Right: Floating product cards */}
      <div className="relative z-10 flex items-center justify-center py-16 md:py-0">
        <div className="grid grid-cols-2 gap-5 w-full max-w-sm">
          {heroProducts.map(({ icon: Icon, label, sub, price, delay }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: [0, -7, 0],
                transition: {
                  opacity: { duration: 0.5, delay: delay * 0.3 },
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay,
                  },
                },
              }}
              whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
              className="bg-white border border-gray-100 rounded-sm p-5 cursor-pointer transition-shadow duration-300"
            >
              <div className="w-10 h-10 bg-gray-50 rounded-sm flex items-center justify-center mb-4">
                <Icon size={18} className="text-gray-500 stroke-[1.5]" />
              </div>
              <p className="font-[Syne] text-sm font-bold text-gray-900 leading-tight">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
              <p className="font-[Syne] text-base font-semibold text-gray-900 mt-3">{price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
