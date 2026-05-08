"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-charcoal/55 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" className="font-serif text-2xl tracking-wide text-cream">
          Maison Luxe
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.22em] text-cream/72 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#booking"
          className="rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:bg-cream"
        >
          Book Now
        </a>
      </nav>
    </motion.header>
  );
}
