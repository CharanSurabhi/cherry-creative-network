"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phone = "919014605304"; // Replace with your WhatsApp number (country code + number, no + or spaces)

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="relative">

        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30"></span>

        {/* Button */}
        <div className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 transition-all duration-300 shadow-lg shadow-green-500/40 flex items-center justify-center hover:scale-110">
          <MessageCircle size={32} className="text-white" />
        </div>

      </div>
    </a>
  );
}