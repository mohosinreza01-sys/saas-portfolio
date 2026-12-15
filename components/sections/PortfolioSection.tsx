
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Nexa Commerce",
    category: "Web Development",
    type: "E-commerce Platform",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=85",
    description:
      "A modern e-commerce platform designed for seamless shopping experiences and business growth.",
    tech: ["Next.js", "Tailwind CSS", "Stripe"],
    link: "#",
  },
  {
    id: 2,
    title: "Finova Dashboard",
    category: "Web Application",
    type: "SaaS Dashboard",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85",
    description:
      "A powerful analytics dashboard that transforms complex business data into actionable insights.",
    tech: ["React", "TypeScript", "Charts"],
    link: "#",
  },
  {
    id: 3,
    title: "Aura Creative",
    category: "UI/UX Design",
    type: "Creative Agency",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85",
    description:
      "A visually immersive digital experience built to showcase creativity and brand identity.",
    tech: ["Figma", "UI Design", "Prototyping"],
    link: "#",
  },
  {
    id: 4,
    title: "MediCare Plus",
    category: "Web Development",
    type: "Healthcare Platform",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=85",
    description:
      "A user-friendly healthcare platform connecting patients with modern medical services.",
    tech: ["Next.js", "Node.js", "MongoDB"],
    link: "#",
  },
  {
    id: 5,
    title: "Travelly",
    category: "Mobile App",
    type: "Travel Application",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",
    description:
      "An intuitive travel application that makes discovering and planning trips effortless.",
    tech: ["React Native", "Firebase", "API"],
    link: "#",
  },
  {
    id: 6,
    title: "Brandify Studio",
    category: "UI/UX Design",
    type: "Brand Experience",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=85",
    description:
      "A complete digital brand experience with a distinctive visual identity and modern interface.",
    tech: ["Figma", "Branding", "Design"],
    link: "#",
  },
];

const categories = [
  "All Projects",
  "Web Development",
  "Web Application",
  "UI/UX Design",
  "Mobile App",
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#080b12] px-5 py-24 text-white sm:px-8 lg:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.08] blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <Sparkles size={15} />
            Our Portfolio
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Work That Speaks
            <span className="block bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              For Itself
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Explore some of our recent projects where creativity,
            innovation, and technology come together to create
            meaningful digital experiences.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-blue-500/40 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d121d] transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/30"
            >

              {/* Project Image */}
              <div className="relative h-60 overflow-hidden bg-[#131c2c]">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/80 via-transparent to-transparent opacity-80" />

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-blue-950/50 opacity-0 backdrop-blur-[2px] transition-all duration-500 group-hover:opacity-100">

                  <a
                    href={project.link}
                    aria-label={`View ${project.title}`}
                    className="flex h-14 w-14 translate-y-5 items-center justify-center rounded-full bg-blue-600 text-white transition-all duration-500 group-hover:translate-y-0 hover:bg-blue-500"
                  >
                    <ExternalLink size={22} />
                  </a>

                </div>

                {/* Category Badge */}
                <span className="absolute left-5 top-5 rounded-lg border border-white/10 bg-[#080b12]/80 px-3 py-2 text-xs font-medium text-blue-400 backdrop-blur-md">
                  {project.category}
                </span>

              </div>

              {/* Project Details */}
              <div className="p-6">

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-gray-500">
                      {project.type}
                    </p>

                    <h3 className="mt-2 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-blue-400">
                      {project.title}
                    </h3>
                  </div>

                  <a
                    href={project.link}
                    aria-label={`Explore ${project.title}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white"
                  >
                    <ArrowUpRight size={19} />
                  </a>

                </div>

                <p className="mt-4 min-h-[72px] text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">

                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/[0.05] bg-white/[0.04] px-3 py-1.5 text-xs text-gray-400"
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <p className="py-16 text-center text-gray-400">
            No projects found in this category.
          </p>
        )}

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl border border-white/[0.08] bg-gradient-to-r from-blue-600/[0.10] to-purple-600/[0.10] p-8 text-center sm:p-12">

          <h3 className="text-2xl font-bold sm:text-3xl">
            Have a project in mind?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
            Let's collaborate and turn your ideas into something
            extraordinary. Your next great project starts here.
          </p>

          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Start Your Project

            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

      </div>
    </section>
  );
}
