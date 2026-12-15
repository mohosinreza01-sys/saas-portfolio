
import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
  Layers3,
  Rocket,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
];

const features = [
  "Modern and scalable solutions",
  "Performance-focused development",
  "Creative UI/UX experiences",
  "Reliable long-term support",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0f172a] py-20 sm:py-32 lg:py-40 relative overflow-hidden bg-[#080b12] px-5 py-12 text-white sm:px-8 sm:py-14 lg:py-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <Sparkles size={15} />
            Who We Are
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Building the Future of{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Digital Innovation
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            We are a passionate team of developers, designers, and digital
            thinkers transforming ambitious ideas into powerful digital
            experiences.
          </p>
        </div>

        {/* Main content */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left image */}
          <div className="group relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-blue-500/30 to-purple-600/30 opacity-60 blur-xl transition duration-500 group-hover:opacity-100" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111827]">
              <Image
                src="/images/about-team.jpg"
                alt="Nexus Studio creative team working together"
                width={800}
                height={650}
                className="h-[380px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[480px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/90 via-transparent to-transparent" />

              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-[#101722]/80 p-5 shadow-2xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                    <Rocket size={23} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      Innovation Meets Excellence
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">
                      Turning possibilities into reality.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-[2px] w-10 bg-blue-500" />
              <span className="text-sm font-semibold uppercase tracking-[3px] text-blue-400">
                About Nexus Studio
              </span>
            </div>

            <h3 className="text-3xl font-bold leading-tight sm:text-4xl">
              We Don't Just Build Websites.
              <span className="mt-2 block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                We Build Digital Experiences.
              </span>
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              At Nexus Studio, we believe every great idea deserves an
              exceptional digital presence. We combine creativity, technology,
              and strategic thinking to build websites and applications that
              help businesses grow.
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              From initial concept to final launch, we focus on creating
              meaningful experiences that are visually impressive,
              technically powerful, and built for the future.
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-blue-500"
                  />
                  <span className="text-sm text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30"
            >
              Let's Work Together
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 gap-4 border-t border-white/10 pt-12 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 text-center transition duration-300 hover:border-blue-500/30 hover:bg-blue-500/[0.04]"
            >
              <h4 className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                {stat.value}
              </h4>
              <p className="mt-3 text-sm text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
