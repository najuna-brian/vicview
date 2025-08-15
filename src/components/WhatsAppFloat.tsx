"use client";

import { MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/client-utils";

export default function WhatsAppFloat() {
  const settings = getSiteSettings();

  const whatsappUrl = `https://wa.me/${settings.whatsapp}?text=Hello%20Vic%20View%20School.%20I%20would%20like%20to%20inquire%20about%20admissions.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
