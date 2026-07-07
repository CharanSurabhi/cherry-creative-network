"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from "lucide-react";

import Container from "./ui/Container";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black">

      <Container className="py-20">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-4">

              <div className="relative h-16 w-16 overflow-hidden rounded-full border border-red-500">

                <Image
                  src="/logo/logo.png"
                  alt="Cherry Creative Network"
                  fill
                  priority
                  className="object-cover"
                />

              </div>

              <div>

                <h2 className="text-2xl font-black text-white">

                  CHERRY

                </h2>

                <p className="text-gray-400">

                  Creative Network

                </p>

              </div>

            </div>

            <p className="mt-6 leading-8 text-gray-400">

              Creating Stories That Inspire.

              <br />

              Photography • Branding • Films • Websites •
              Digital Creativity.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-xl font-bold text-white">

              Quick Links

            </h3>

            <div className="space-y-3">

              <Link
                href="#home"
                className="block text-gray-400 transition hover:text-red-500"
              >
                Home
              </Link>

              <Link
                href="#about"
                className="block text-gray-400 transition hover:text-red-500"
              >
                About
              </Link>

              <Link
                href="#services"
                className="block text-gray-400 transition hover:text-red-500"
              >
                Services
              </Link>

              <Link
                href="#portfolio"
                className="block text-gray-400 transition hover:text-red-500"
              >
                Portfolio
              </Link>

              <Link
                href="#contact"
                className="block text-gray-400 transition hover:text-red-500"
              >
                Contact
              </Link>

            </div>

          </div>

          {/* Services */}

          <div>

            <h3 className="mb-6 text-xl font-bold text-white">

              Services

            </h3>

            <div className="space-y-3 text-gray-400">

              <p>Photography</p>
              <p>Videography</p>
              <p>Branding</p>
              <p>Graphic Design</p>
              <p>Web Development</p>
              <p>Drone Shoots</p>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-xl font-bold text-white">

              Contact

            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3">

                <Phone
                  size={18}
                  className="text-red-500"
                />

                <span className="text-gray-400">

                  +91 9014605304

                </span>

              </div>

              <div className="flex items-center gap-3">

                <Mail
                  size={18}
                  className="text-red-500"
                />

                <span className="text-gray-400">

                  charansurabhi623@gmail.com

                </span>

              </div>

              <div className="flex items-center gap-3">

                <MapPin
                  size={18}
                  className="text-red-500"
                />

                <span className="text-gray-400">

                  Hyderabad, Telangana

                </span>

              </div>

            </div>

          </div>

        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">

          <p className="text-sm text-gray-500">

            © 2026 Cherry Creative Network. All Rights Reserved.

          </p>

          <a
            href="#home"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 transition-all duration-300 hover:scale-110 hover:bg-red-700"
          >

            <ArrowUp className="text-white" />

          </a>

        </div>

      </Container>

    </footer>
  );
}