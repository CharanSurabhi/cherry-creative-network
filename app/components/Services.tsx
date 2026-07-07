"use client";

import {
  Camera,
  Video,
  Monitor,
  Palette,
  Megaphone,
  Sparkles,
} from "lucide-react";

import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const services = [
  {
    icon: Camera,
    title: "Photography",
    description:
      "Professional photography for brands, products, events and personal portfolios.",
  },
  {
    icon: Video,
    title: "Cinematography",
    description:
      "Creative video production, commercials, reels and cinematic storytelling.",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Logo design, brand guidelines and visual identity that stands out.",
  },
  {
    icon: Monitor,
    title: "Web Development",
    description:
      "Modern, responsive websites built for performance and user experience.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Creative campaigns, social media management and audience growth.",
  },
  {
    icon: Sparkles,
    title: "Creative Direction",
    description:
      "From concept to execution, we craft ideas that leave lasting impressions.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 bg-[#070707]"
    >
      <Container>

        <SectionTitle
          center
          subtitle="What We Do"
          title="Creative Solutions That Build Brands"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <GlassCard
                key={index}
                className="p-8 group cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-6 group-hover:bg-red-600 transition">

                  <Icon
                    size={30}
                    className="text-red-500 group-hover:text-white transition"
                  />

                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {service.description}
                </p>

              </GlassCard>
            );
          })}

        </div>

      </Container>
    </section>
  );
}