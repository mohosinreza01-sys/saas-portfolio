
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Layers3,
} from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/services", dropdown: true },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between rounded-2xl border border-white/[0.09] bg-[#0c111c]/90 px-5 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
            <Layers3 size={20} className="text-white" />
          </div>

          <span className="text-[23px] font-extrabold tracking-[-0.06em] text-white">
            SaaS<span className="text-blue-500">.</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex items-center gap-1.5 py-3 text-[13px] font-medium text-slate-400 transition-colors hover:text-white"
            >
              {link.label}

              {link.dropdown && (
                <ChevronDown
                  size={14}
                  className="transition-transform group-hover:rotate-180"
                />
              )}

              <span className="absolute mt-9 h-[2px] w-0 bg-blue-500 transition-all group-hover:w-5" />
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden items-center gap-6 lg:flex">
          <Link
            href="/contact"
            className="text-[13px] font-semibold text-slate-300 transition hover:text-white"
          >
            Let's Talk
          </Link>

          <Link
            href="/contact"
            className="group flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Get Started

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="text-white lg:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-[1320px] overflow-hidden rounded-2xl border border-white/10 bg-[#0c111c] p-5 shadow-2xl lg:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/[0.07] py-4 text-sm font-medium text-slate-300 transition hover:text-blue-400"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-sm font-bold text-white"
            >
              Get Started <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
