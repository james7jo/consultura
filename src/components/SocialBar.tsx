"use client";

import { MessageCircle } from "lucide-react";

export default function SocialBar() {
  return (
    <a
      href="https://wa.me/message/3LQVDMO23LIFN1"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      title="WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center shadow-xl shadow-emerald-500/30 hover:scale-110 transition-all"
    >
      <MessageCircle className="w-7 h-7 fill-current" />
    </a>
  );
}
