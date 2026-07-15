"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [hidden, setHidden] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const contact = document.getElementById("contato");
    if (!contact) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.25 }
    );

    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  const href = whatsappLink(
    "Oi Renata! Gostaria de agendar uma consulta."
  );

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir conversa no WhatsApp com Renata Monteiro"
      className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-soft transition-opacity focus-ring sm:bottom-7 sm:right-7 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      animate={
        prefersReducedMotion || hidden
          ? undefined
          : { scale: [1, 1.05, 1] }
      }
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <FaWhatsapp className="h-7 w-7" aria-hidden />
    </motion.a>
  );
}
