
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Palette,
  ShoppingBag,
  Smartphone,
  Layers3,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Fast, responsive and scalable websites that help your business establish a powerful online presence.",
    icon: Code2,
    tags: ["Next.js", "React", "Laravel"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Beautiful, user-focused interfaces designed to make every interaction simple and meaningful.",
    icon: Palette,
    tags: ["Web Design", "Prototyping", "Design Systems"],
  },
  {
    number: "03",
    title: "E-commerce Solutions",
    description:
      "Complete online shopping experiences with smart product management and seamless checkout.",
    icon: ShoppingBag,
    tags: ["Online Store", "Payment", "Management"],
  },
  {
    number: "04",
    title: "Custom Software",
    description:
      "Tailored digital systems that simplify workflows and solve real business challenges.",
    icon: Layers3,
    tags: ["CRM", "ERP", "Business Tools"],
  },
  {
    number: "05",
    title: "Mobile Applications",
    description:
      "Intuitive mobile applications that connect your business with customers on the go.",
    icon: Smartphone,
    tags: ["Android", "iOS", "Cross Platform"],
  },
  {
    number: "06",
    title: "Digital Growth",
    description:
      "Strategic digital solutions that improve visibility, reach new audiences and support growth.",
    icon: TrendingUp,
    tags: ["SEO", "Marketing", "Strategy"],
  },
];

export default function Services() {
  return (
    <section className="bg-[#F7F8FA] py-24 text-[#101828] sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

          <div className="max-w-[650px]">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-600">
                What We Do
              </span>
            </div>

            <h2 className="text-3xl font-semibold leading-tight tracking-[-1.5px] sm:text-4xl lg:text-[48px]">
              Everything you need
              <br className="hidden sm:block" />
              <span className="text-gray-400"> to grow digitally.</span>
            </h2>
          </div>

          <div className="max-w-[390px]">
            <p className="text-sm leading-7 text-gray-500">
              We combine creativity, technology and strategy to build
              digital solutions that make a real difference to your business.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: "easeOut",
                }}
                className="group relative flex min-h-[290px] flex-col rounded-xl border border-gray-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_15px_40px_rgba(15,23,42,0.06)]"
              >
                {/* Top */}
                <div className="mb-9 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="text-xs font-medium tracking-widest text-gray-300">
                    / {service.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold tracking-tight text-gray-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-gray-50 px-2.5 py-1.5 text-[10px] font-medium text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover arrow */}
                <div className="absolute bottom-7 right-7 flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-all duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowUpRight size={15} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col justify-between gap-5 rounded-xl bg-[#101827] px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">
              Have a project in mind?
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Let's discuss how we can help your business grow.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-3 rounded-md bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
