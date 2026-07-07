"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Container from "./ui/Container";
import Button from "./ui/Button";
import Badge from "./ui/Badge";

import HeroBackground from "./hero/HeroBackground";
import FloatingCamera from "./hero/FloatingCamera";
import HeroStats from "./hero/HeroStats";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] flex items-center">

      {/* Animated Background */}
      <HeroBackground />

      <Container className="relative z-10 pt-32 pb-20">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <Badge>
              Creative Agency • Hyderabad
            </Badge>

            <h1 className="mt-8 text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] text-white">

              CREATE.

              <br />

              <span className="text-red-600">
                CAPTIVATE.
              </span>

              <br />

              CONVERT.

            </h1>

            <p className="mt-8 max-w-xl text-lg md:text-xl text-gray-400 leading-8">

              We help businesses grow through
              photography,
              branding,
              websites,
              films and digital creativity.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <Button
                icon={<ArrowRight size={20} />}
              >
                Start Your Project
              </Button>

              <Button variant="secondary">
                View Portfolio
              </Button>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative"
          >

            <FloatingCamera />

          </motion.div>

        </div>

        {/* Statistics */}

        <HeroStats />

      </Container>

    </section>
  );
}