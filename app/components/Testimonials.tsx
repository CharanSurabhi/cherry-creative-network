"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const testimonials = [
  {
    name: "Rahul Reddy",
    role: "Wedding Client",
    review:
      "Cherry Creative Network exceeded our expectations. Every photograph tells a beautiful story. Highly recommended!",
  },
  {
    name: "Sneha Sharma",
    role: "Brand Owner",
    review:
      "The branding and product shoot completely transformed our business identity. Amazing creativity and professionalism.",
  },
  {
    name: "Arjun Kumar",
    role: "Entrepreneur",
    review:
      "Our website and promotional videos were delivered beyond expectations. Creative, modern and on time.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#050505] py-32 overflow-hidden"
    >
      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[180px]" />

      <Container className="relative z-10">
        <SectionTitle
          center
          subtitle="Testimonials"
          title="What Our Clients Say"
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >
              <GlassCard className="h-full p-8 hover:-translate-y-2 transition-all duration-500">

                <div className="mb-6 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-red-500 text-red-500"
                    />
                  ))}
                </div>

                <p className="leading-8 text-gray-300">
                  "{item.review}"
                </p>

                <div className="mt-8">
                  <h3 className="text-xl font-bold text-white">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-red-500">
                    {item.role}
                  </p>
                </div>

              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}