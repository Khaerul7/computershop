"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Monitor, Headphones } from "lucide-react";

const categories = [
  {
    num: "01",
    icon: Zap,
    title: "Gaming Components",
    desc: "High-performance GPUs, CPUs, and cooling solutions engineered for extreme gaming.",
  },
  {
    num: "02",
    icon: Monitor,
    title: "Workstation Gear",
    desc: "Professional-grade hardware for creators, engineers, and power users who demand reliability.",
  },
  {
    num: "03",
    icon: Headphones,
    title: "Accessories",
    desc: "Keyboards, mice, headsets, and peripherals to complete your setup with precision.",
  },
];

export default function Categories() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-gray-50 px-6 md:px-12 py-24">
      <p className="text-xs font-medium tracking-[0.15em] uppercase text-gray-400 mb-3">
        What we offer
      </p>
      <h2 className="font-[Syne] text-4xl font-bold tracking-tight text-gray-900 max-w-md leading-snug">
        Built for every kind of builder.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
        {categories.map(({ num, icon: Icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4, borderColor: "#888" }}
            className="bg-white border border-gray-100 rounded-sm p-10 cursor-pointer group transition-colors duration-200"
          >
            <p className="font-[Syne] text-xs font-bold tracking-[0.12em] text-gray-200 mb-8">
              {num}
            </p>
            <div className="w-13 h-13 bg-gray-50 rounded-sm flex items-center justify-center mb-6 w-12 h-12">
              <Icon size={22} className="text-gray-500 stroke-[1.5]" />
            </div>
            <h3 className="font-[Syne] text-lg font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
            <span className="inline-block mt-8 text-xl text-gray-200 group-hover:text-gray-900 group-hover:translate-x-1 transition-all duration-200">
              →
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
