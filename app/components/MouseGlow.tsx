"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed z-0 h-[350px] w-[350px] rounded-full bg-red-600/10 blur-[120px] transition-all duration-150"
      style={{
        left: mouse.x - 175,
        top: mouse.y - 175,
      }}
    />
  );
}