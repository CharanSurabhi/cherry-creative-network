"use client";

import { motion } from "framer-motion";

const brands = [
  "Adobe",
  "Google",
  "Microsoft",
  "Spotify",
  "Canon",
  "Sony",
];

export default function Clients() {
  return (
    <section className="bg-[#080808] py-16 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-6">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center uppercase tracking-[0.3em] text-gray-500 text-sm"
        >
          Inspired by industry-leading brands
        </motion.p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {brands.map((brand) => (
            <div
              key={brand}
              className="text-gray-400 text-xl font-semibold hover:text-red-500 transition"
            >
              {brand}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}