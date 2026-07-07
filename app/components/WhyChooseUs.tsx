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
      id="why"
      className="bg-[#080808] py-28 text-white"
    >
      <Container>

        <SectionTitle
          center
          subtitle="Why Choose Us"
          title="Why Businesses Choose Cherry"
          description="We combine creativity, technology and strategy to deliver results that make brands unforgettable."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group rounded-3xl border border-white/5 bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-red-600"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/10 transition group-hover:bg-red-600">
                  <Icon
                    size={30}
                    className="text-red-500 transition group-hover:text-white"
                  />
                </div>

                <h3 className="mt-8 text-2xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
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