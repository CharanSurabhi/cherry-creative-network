"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import Container from "./ui/Container";

const navItems = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/60 backdrop-blur-2xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <Container>
          <div className="h-24 flex items-center justify-between">
            {/* Logo */}

            <Link href="#" className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full bg-red-600/20 border border-red-500/30 flex items-center justify-center backdrop-blur-xl shadow-lg shadow-red-600/20">

                <Image
                  src="/logo/logo.png"
                  alt="Cherry Logo"
                  width={36}
                  height={36}
                />

              </div>

              <div>
                <h2 className="text-white font-black text-2xl leading-none">
                  CHERRY
                </h2>

                <p className="text-gray-400 text-sm">
                  Creative Network
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}

            <nav className="hidden lg:flex items-center gap-10">

              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative text-gray-300 hover:text-white transition group"
                >
                  {item.name}

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-red-500 transition-all duration-300 group-hover:w-full"></span>

                </a>
              ))}

            </nav>

            {/* CTA */}

            <div className="hidden lg:block">

              <Button icon={<ArrowRight size={18} />}>
                Start Project
              </Button>

            </div>

            {/* Mobile */}

            <button
              className="lg:hidden text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Menu */}

      <div
        className={`fixed top-0 right-0 h-screen w-72 bg-[#080808] border-l border-white/10 backdrop-blur-2xl z-40 transform transition-transform duration-500 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="pt-32 px-8 flex flex-col gap-8">

          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-white text-xl"
            >
              {item.name}
            </a>
          ))}

          <Button className="mt-6">
            Start Project
          </Button>

        </div>
      </div>
    </>
  );
}