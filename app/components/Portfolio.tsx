"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ArrowUpRight } from "lucide-react";

import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";

const projects = [
  {
    id: 1,
    title: "Luxury Wedding",
    category: "Wedding",
    image: "/portfolio/photo1.jpg",
    height: "h-[520px]",
    description:
      "Capturing timeless wedding memories with cinematic storytelling.",
  },
  {
    id: 2,
    title: "Creative Portrait",
    category: "Photography",
    image: "/portfolio/photo2.jpg",
    height: "h-[340px]",
    description:
      "Professional portrait photography with artistic lighting.",
  },
  {
    id: 3,
    title: "Brand Identity",
    category: "Branding",
    image: "/portfolio/photo3.jpg",
    height: "h-[430px]",
    description:
      "Modern branding that builds unforgettable identities.",
  },
  {
    id: 4,
    title: "Product Campaign",
    category: "Commercial",
    image: "/portfolio/photo4.jpg",
    height: "h-[320px]",
    description:
      "Premium product photography for modern businesses.",
  },
  {
    id: 5,
    title: "Corporate Event",
    category: "Events",
    image: "/portfolio/photo5.jpg",
    height: "h-[500px]",
    description:
      "Professional event coverage with creative storytelling.",
  },
  {
    id: 6,
    title: "Creative Film",
    category: "Videography",
    image: "/portfolio/photo6.jpg",
    height: "h-[380px]",
    description:
      "Cinematic visuals crafted for brands and creators.",
  },
];

export default function Portfolio() {

  const [index, setIndex] = useState(-1);

  const slides = projects.map((item) => ({
    src: item.image,
  }));

  return (

    <section
      id="portfolio"
      className="relative py-32 bg-[#050505] overflow-hidden text-white"
    >

      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-red-600/10 blur-[180px]" />

      <Container className="relative z-10">

        <SectionTitle
          center
          subtitle="Selected Work"
          title="Creative Projects That Speak"
        />

        <div className="columns-1 md:columns-2 xl:columns-3 gap-8 mt-20 space-y-8">

          {projects.map((project, i) => (

            <motion.div

              key={project.id}

              initial={{
                opacity:0,
                y:40
              }}

              whileInView={{
                opacity:1,
                y:0
              }}

              viewport={{
                once:true
              }}

              transition={{
                duration:.6,
                delay:i*.08
              }}

              onClick={()=>setIndex(i)}

              className={`

                group
                relative
                mb-8
                break-inside-avoid
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                cursor-pointer
                ${project.height}

              `}
            >

              <Image

                src={project.image}
                alt={project.title}
                fill

                className="

                object-cover
                duration-700
                transition-transform
                group-hover:scale-110

                "

              />

              <div

                className="

                absolute
                inset-0
                bg-gradient-to-t
                from-black
                via-black/40
                to-transparent
                opacity-70
                group-hover:opacity-100
                transition

                "

              />

              <div

                className="

                absolute
                left-6
                right-6
                bottom-6
                translate-y-8
                opacity-0
                group-hover:opacity-100
                group-hover:translate-y-0
                transition-all
                duration-500

                "

              >

                <span

                  className="

                  inline-flex
                  px-3
                  py-1
                  rounded-full
                  bg-red-600
                  text-xs
                  font-semibold

                  "

                >

                  {project.category}

                </span>

                <h3 className="mt-4 text-3xl font-black">

                  {project.title}

                </h3>

                <p className="mt-3 text-gray-300 leading-7">

                  {project.description}

                </p>

                <div className="mt-5 flex items-center gap-2 text-red-500 font-semibold">

                  View Project

                  <ArrowUpRight size={18}/>

                </div>

              </div>

            </motion.div>

          ))}
                  </div>

      </Container>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
      />

    </section>

  );

}