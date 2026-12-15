
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaXTwitter,
} from "react-icons/fa6";

const footerLinks = {
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Work", href: "#projects" },
    { name: "Our Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ],

  services: [
    { name: "Web Development", href: "#services" },
    { name: "UI/UX Design", href: "#services" },
    { name: "E-commerce", href: "#services" },
    { name: "Digital Solutions", href: "#services" },
  ],
};

const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
  {
    name: "GitHub",
    href: "#",
    icon: FaGithub,
  },
  {
    name: "X",
    href: "#",
    icon: FaXTwitter,
  },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/10 bg-[#08090d] text-white"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 pt-20 md:px-10 lg:px-16">

        {/* CTA Section */}
        <div className="mb-24 flex flex-col justify-between gap-10 border-b border-white/10 pb-16 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-400"
            >
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Have a project in mind?
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-7xl"
            >
              Let's build
              <br />
              something{" "}
              <span className="text-blue-500">great.</span>
            </motion.h2>
          </div>

          <Link
            href="#contact"
            className="group inline-flex w-fit items-center gap-4 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold transition-all duration-300 hover:bg-blue-500"
          >
            Start a Project

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={17} />
            </span>
          </Link>
        </div>

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-14 pb-20 sm:grid-cols-2 lg:grid-cols-12">

          {/* Brand Section */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold">
                S
              </span>

              <span className="text-2xl font-bold tracking-tight">
                SaaS<span className="text-blue-500">.</span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/45">
              We design and develop meaningful digital experiences
              that help businesses move forward. From strategy to
              development, we turn ambitious ideas into reality.
            </p>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                  >
                    <Icon size={17} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
              Company
            </h3>

            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-blue-400"
                  >
                    {link.name}

                    <MoveUpRight
                      size={12}
                      className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
              Services
            </h3>

            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-blue-400"
                  >
                    {link.name}

                    <MoveUpRight
                      size={12}
                      className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
              Get in touch
            </h3>

            <a
              href="mailto:hello@example.com"
              className="text-sm text-white/65 transition-colors hover:text-blue-400"
            >
              hello@example.com
            </a>

            <p className="mt-4 text-sm leading-6 text-white/40">
              Let's discuss your next digital project.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/10 py-7 text-xs text-white/35 md:flex-row md:items-center">

          <p>
            © {new Date().getFullYear()} SaaS Studio. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="#privacy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="#terms"
              className="transition hover:text-white"
            >
              Terms & Conditions
            </Link>

            <Link
              href="#footer"
              className="group flex items-center gap-2 transition hover:text-blue-400"
            >
              Back to top

              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
