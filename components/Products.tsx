"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const products = [
  {
    brand: "NVIDIA",
    name: "GeForce RTX 4090 24GB",
    price: "Rp 24.9jt",
    tag: "In Stock",
    img: "/images/RTX-4090.webp",
  },
  {
    brand: "Intel",
    name: "Core i9-14900K Processor",
    price: "Rp 9.5jt",
    tag: "In Stock",
    img: "/images/intel_core_i9.jpg",
  },
  {
    brand: "Samsung",
    name: "980 Pro NVMe SSD 2TB",
    price: "Rp 2.1jt",
    tag: "In Stock",
    img: "/images/980 pro.jpg",
  },
  {
    brand: "Corsair",
    name: "K70 MK.2 Mechanical KB",
    price: "Rp 1.6jt",
    tag: "Pre-Order",
    img: "/images/K70-MK2.avif",
  },
];

export function ProductCard({
  brand,
  name,
  price,
  tag,
  img,
  index = 0,
}: {
  brand: string;
  name: string;
  price: string;
  tag: string;
  img?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, borderColor: "#ff8113" }}
      className="border border-gray-500 rounded-sm overflow-hidden cursor-pointer group transition-colors duration-200"
    >
      {/* Image area */}
      <div className="h-44 bg-gray-100 flex items-center justify-center overflow-hidden">
        {img ? (
          <Image
            src={img}
            alt={name}
            width={160}
            height={160}
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* Placeholder when no image provided */
          <div className="w-16 h-16 border border-gray-200 rounded-sm flex items-center justify-center">
            <span className="text-xs text-gray-300 font-[Syne] tracking-widest">IMG</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="text-xs tracking-[0.1em] uppercase text-gray-400">{brand}</p>
        <h3 className="font-[Syne] text-sm font-semibold text-gray-900 mt-1 leading-snug">
          {name}
        </h3>
        <div className="flex items-center justify-between mt-4">
          <span className="font-[Syne] text-base font-bold text-gray-900">{price}</span>
          <span
            className={`text-xs font-medium tracking-wide uppercase px-2.5 py-1 rounded-sm border ${
              tag === "In Stock"
                ? "bg-green-50 text-green-400 border-gray-200"
                : "bg-amber-50 text-amber-600 border-amber-200"
            }`}
          >
            {tag}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="bg-white px-6 md:px-12 py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.15em] uppercase text-gray-400 mb-3">
            Featured products
          </p>
          <h2 className="font-[Syne] text-4xl font-bold tracking-tight text-gray-900 max-w-xs leading-snug">
            Top picks this week.
          </h2>
        </div>
        <a
          href="#"
          className="text-sm font-medium text-gray-500 border-b border-gray-200 pb-0.5 hover:text-gray-900 hover:border-gray-500 transition-all duration-200 self-start md:self-auto"
        >
          View all products
        </a>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {products.map((p, i) => (
          <ProductCard key={p.name} {...p} index={i} />
        ))}
      </div>
    </section>
  );
}
