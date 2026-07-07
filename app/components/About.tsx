"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Palette,
  Globe,
  Megaphone,
  Plane,
  CheckCircle2,
} from "lucide-react";

import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

const services = [
  {
    icon: Camera,
    title: "Photography",
  },
  {
    icon: Video,
    title: "Videography",
  },
  {
    icon: Palette,
    title: "Branding",
  },
  {
    icon: Globe,
    title: "Web Development",
  },
  {
    icon: Megaphone,
    title: "Social Media",
  },
  {
    icon: Plane,
    title: "Drone Shoots",
  },
];

const stats = [
  {
    number: "28+",
    title: "Projects",
  },
  {
    number: "23+",
    title: "Happy Clients",
  },
  {
    number: "100%",
    title: "Creative Passion",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-black py-32 overflow-hidden"
    >

      <div className="absolute right-0 top-20 h-[600px] w-[600px] rounded-full bg-red-600/10 blur-[180px]" />

      <Container className="relative z-10">

        <SectionTitle
          center
          subtitle="About Cherry"
          title="Creating Stories That Inspire"
        />

        <div className="grid lg:grid-cols-2 gap-20 mt-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{
              opacity:0,
              x:-50
            }}
            whileInView={{
              opacity:1,
              x:0
            }}
            viewport={{
              once:true
            }}
            transition={{
              duration:.7
            }}
          >

            <span className="inline-flex px-4 py-2 rounded-full bg-red-600 text-sm font-semibold text-white">
              Since 2026
            </span>

            <h2 className="text-5xl font-black text-white mt-8 leading-tight">

              We Don't Just
              Create Visuals.

              <br />

              <span className="text-red-500">

                We Create Experiences.

              </span>

            </h2>

            <p className="mt-8 text-gray-400 leading-8">

              Cherry Creative Network is a premium creative agency
              founded by <span className="text-white font-semibold">Surabhi Charan</span>.

              We specialize in photography,
              cinematography,
              branding,
              web development,
              social media,
              graphic design
              and drone productions.

            </p>

            <div className="grid grid-cols-2 gap-5 mt-10">

              {services.map((item)=>{

                const Icon=item.icon;

                return(

                  <div
                    key={item.title}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      className="text-red-500"
                      size={18}
                    />

                    <span className="text-gray-300">

                      {item.title}

                    </span>

                  </div>

                )

              })}

            </div>

          </motion.div>
                    {/* RIGHT */}

          <motion.div
            initial={{
              opacity:0,
              x:50
            }}
            whileInView={{
              opacity:1,
              x:0
            }}
            viewport={{
              once:true
            }}
            transition={{
              duration:.7
            }}
          >

            <GlassCard className="p-10">

              <div className="grid grid-cols-1 gap-6">

                {stats.map((item)=>(

                  <div
                    key={item.title}
                    className="flex items-center justify-between border-b border-white/10 pb-6"
                  >

                    <div>

                      <h2 className="text-5xl font-black text-red-500">

                        {item.number}

                      </h2>

                      <p className="text-gray-400 mt-2">

                        {item.title}

                      </p>

                    </div>

                  </div>

                ))}

              </div>

              <div className="mt-10 rounded-3xl border border-red-500/20 bg-red-600/10 p-8">

                <p className="text-gray-300 leading-8">

                  Every project is crafted with attention to detail,
                  creativity and passion. From the first idea to the
                  final delivery, our mission is to create visuals
                  that inspire, engage and leave a lasting impact.

                </p>

              </div>

              <div className="mt-10">

                <h3 className="text-2xl font-bold text-white">

                  Surabhi Charan

                </h3>

                <p className="text-red-500 mt-2">

                  Founder • Cherry Creative Network

                </p>

              </div>

            </GlassCard>

          </motion.div>

        </div>

      </Container>

    </section>

  );

}