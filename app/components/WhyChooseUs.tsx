"use client";

import { motion } from "framer-motion";
import {
  Award,
  Clock3,
  Sparkles,
  Users,
} from "lucide-react";

import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description:
      "Every project is crafted with attention to detail and creativity.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "We respect deadlines and always deliver on schedule.",
  },
  {
    icon: Sparkles,
    title: "Creative Ideas",
    description:
      "Fresh concepts that help your brand stand out from competitors.",
  },
  {
    icon: Users,
    title: "Client Focused",
    description:
      "We build long-term relationships through trust and communication.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="py-28 bg-[#080808] text-white"
      id="why"
    >
      <Container>

        <SectionTitle
          subtitle="Why Choose Us"
          title="Why Businesses Choose Cherry"
          description="We combine creativity, technology and strategy to deliver results that make brands unforgettable."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: .5,
                  delay: index * .1,
                }}
                className="bg-[#111111] border border-white/5 rounded-3xl p-8 hover:border-red-600 hover:-translate-y-2 transition-all duration-300 group"
              >

                <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center group-hover:bg-red-600 transition">

                  <Icon
                    size={30}
                    className="text-red-500 group-hover:text-white"
                  />

                </div>

                <h3 className="text-2xl font-bold mt-8">
                  {feature.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </Container>
    </section>
  );
}