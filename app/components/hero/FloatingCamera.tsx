"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FloatingCamera() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotate: -8 }}
      animate={{
        opacity: 1,
        y: [0, -15, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        opacity: {
          duration: 1,
        },
        y: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        },
        rotate: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="relative flex items-center justify-center"
    >
      {/* Glow */}
      <div className="absolute w-[420px] h-[420px] rounded-full bg-red-600/20 blur-[120px]" />

      {/* Shadow */}
      <div className="absolute bottom-0 w-72 h-10 bg-black/50 blur-3xl rounded-full" />

      {/* Camera Image */}
      <Image
        src="/images/camera.png"
        alt="Camera"
        width={550}
        height={550}
        priority
        className="relative z-10 drop-shadow-2xl select-none pointer-events-none"
      />
    </motion.div>
  );
}