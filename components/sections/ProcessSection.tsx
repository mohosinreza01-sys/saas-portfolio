
import {
  Search,
  Lightbulb,
  Code2,
  Rocket,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const processes = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Understanding Your Vision",
    description:
      "We start by understanding your business, goals, target audience, and project requirements to build a strong foundation.",
    icon: Search,
    duration: "Research & Analysis",
  },
  {
    number: "02",
    title: "Strategy & Design",
    subtitle: "Planning the Experience",
    description:
      "Our team creates a clear strategy, intuitive user experience, and stunning interface tailored to your brand.",
    icon: Lightbulb,
    duration: "Planning & Prototyping",
  },
  {
    number: "03",
    title: "Development",
    subtitle: "Bringing Ideas to Life",
    description:
      "We transform designs into powerful digital products using modern technologies, clean code, and best practices.",
    icon: Code2,
    duration: "Build & Testing",
  },
  {
    number: "04",
    title: "Launch",
    subtitle: "Ready for the World",
    description:
      "After thorough testing and optimization, we launch your project and provide ongoing support for continued growth.",
    icon: Rocket,
    duration: "Deployment & Support",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#080b12] px-5 py-24 text-white sm:px-8 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/[0.07] blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mx-auto mb-20 max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <Sparkles size={15} />
            How We Work
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Our Creative
            <span className="block bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Process
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Great results come from a great process. We follow a
            structured approach to transform your ideas into
            successful digital experiences.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">

          {/* Connecting Line - Desktop */}
          <div className="absolute left-[12.5%] right-[12.5%] top-[52px] hidden h-[2px] bg-gradient-to-r from-blue-500/20 via-blue-500 to-purple-500/20 lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {processes.map((process, index) => {
              const Icon = process.icon;

              return (
                <div
                  key={process.number}
                  className="group relative"
                >

                  {/* Icon and Number */}
                  <div className="relative z-10 mb-9 flex items-center justify-center">

                    <div className="relative flex h-[104px] w-[104px] items-center justify-center rounded-3xl border border-blue-500/20 bg-[#101827] shadow-xl shadow-blue-950/20 transition-all duration-500 group-hover:-translate-y-2 group-hover:border-blue-500/60 group-hover:shadow-blue-500/20">

                      <div className="absolute inset-2 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-70 transition-opacity group-hover:opacity-100" />

                      <Icon
                        size={38}
                        strokeWidth={1.5}
                        className="relative z-10 text-blue-400 transition-all duration-500 group-hover:scale-110 group-hover:text-purple-400"
                      />

                    </div>

                    {/* Step Number */}
                    <span className="absolute -right-1 -top-3 flex h-9 w-9 items-center justify-center rounded-full border border-blue-500/30 bg-[#111827] text-xs font-bold text-blue-400 shadow-lg shadow-blue-500/10">
                      {process.number}
                    </span>

                    {/* Timeline Dot */}
                    <div className="absolute -bottom-[22px] left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-blue-400 bg-[#080b12] lg:block" />

                  </div>

                  {/* Card */}
                  <div className="relative h-full rounded-2xl border border-white/[0.07] bg-[#0d121d] p-7 transition-all duration-500 group-hover:-translate-y-2 group-hover:border-blue-500/30 group-hover:bg-[#101827]">

                    {/* Top Accent */}
                    <div className="absolute left-7 right-7 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-transform duration-500 group-hover:scale-x-100" />

                    <span className="text-xs font-semibold uppercase tracking-[2px] text-blue-400">
                      Step {process.number}
                    </span>

                    <h3 className="mt-4 text-2xl font-bold text-white transition-colors group-hover:text-blue-400">
                      {process.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-gray-500">
                      {process.subtitle}
                    </p>

                    <p className="mt-5 min-h-[120px] text-sm leading-7 text-gray-400">
                      {process.description}
                    </p>

                    {/* Duration */}
                    <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-5">
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-blue-400"
                      />

                      <span className="text-xs text-gray-400">
                        {process.duration}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-r from-blue-600/[0.10] to-purple-600/[0.10] p-8 text-center sm:p-12">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
            <Rocket size={27} />
          </div>

          <h3 className="mt-6 text-2xl font-bold sm:text-3xl">
            Ready to Start Your Journey?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            Let's turn your vision into reality with a process
            designed around your success.
          </p>

          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Let's Get Started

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
