"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Camera,
  Send,
} from "lucide-react";

import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";

export default function Contact() {

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    setLoading(true);

    try {

      await emailjs.send(

        "service_88j1w9l",

        "template_ds5gqsb",

        {

          name: formData.name,

          email: formData.email,

          subject: formData.subject,

          message: formData.message,

        },

        "73GrOrK1XNb3HnkpI"

      );

      alert("✅ Message Sent Successfully!");

      setFormData({

        name: "",

        email: "",

        subject: "",

        message: "",

      });

    } catch (error) {

      console.error(error);

      alert("❌ Failed to send message.");

    }

    setLoading(false);

  };

  return (

    <section

      id="contact"

      className="relative overflow-hidden bg-[#050505] py-32"

    >

      <div className="absolute bottom-0 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-red-600/10 blur-[180px]" />

      <Container className="relative z-10">

        <SectionTitle

          center

          subtitle="Contact Us"

          title="Let's Build Something Amazing Together"

        />

        <div className="mt-20 grid gap-16 lg:grid-cols-2">

          <motion.div

            initial={{ opacity:0,x:-40 }}

            whileInView={{ opacity:1,x:0 }}

            viewport={{ once:true }}

            transition={{ duration:.6 }}

          >

            <GlassCard className="space-y-8 p-8">

              <div className="flex items-center gap-5">

                <Phone className="text-red-500"/>

                <div>

                  <h3 className="text-lg font-bold text-white">

                    Phone

                  </h3>

                  <p className="text-gray-400">

                    +91 9014605304

                  </p>

                </div>

              </div>
                            <div className="flex items-center gap-5">

                <Mail className="text-red-500" />

                <div>

                  <h3 className="text-lg font-bold text-white">
                    Email
                  </h3>

                  <p className="text-gray-400">
                    charansurabhi623@gmail.com
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-5">

                <Camera className="text-red-500" />

                <div>

                  <h3 className="text-lg font-bold text-white">
                    Instagram
                  </h3>

                  <p className="text-gray-400">
                    @rey_charanu_
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-5">

                <MapPin className="text-red-500" />

                <div>

                  <h3 className="text-lg font-bold text-white">
                    Location
                  </h3>

                  <p className="text-gray-400">
                    Hyderabad, Telangana
                  </p>

                </div>

              </div>

            </GlassCard>

          </motion.div>

          <motion.div

            initial={{ opacity: 0, x: 40 }}

            whileInView={{ opacity: 1, x: 0 }}

            viewport={{ once: true }}

            transition={{ duration: 0.6 }}

          >

            <GlassCard className="p-8">

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] p-4 text-white outline-none focus:border-red-500"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] p-4 text-white outline-none focus:border-red-500"
                />

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] p-4 text-white outline-none focus:border-red-500"
                />

                <textarea
                  rows={6}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message..."
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#111] p-4 text-white outline-none focus:border-red-500"
                />
                                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "Sending..." : "Send Message"}

                  <Send size={18} />
                </button>

              </form>

            </GlassCard>

          </motion.div>

        </div>

      </Container>

    </section>

  );

}