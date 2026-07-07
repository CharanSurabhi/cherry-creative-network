"use client";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";

type StatProps = {
  value: string;
  title: string;
};

function StatCard({ value, title }: StatProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <GlassCard className="w-full p-6 text-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={
          inView
            ? {
                opacity: 1,
                y: 0,
              }
            : {}
        }
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-4xl font-black text-red-500">
          {value}
        </h3>

        <p className="mt-2 text-gray-400">
          {title}
        </p>
      </motion.div>
    </GlassCard>
  );
}

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

      <StatCard
        value="250+"
        title="Projects Completed"
      />

      <StatCard
        value="120+"
        title="Happy Clients"
      />

      <StatCard
        value="5+"
        title="Years Experience"
      />

      <StatCard
        value="12+"
        title="Creative Services"
      />

    </div>
  );
}