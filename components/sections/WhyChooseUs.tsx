
import {
  Zap,
  ShieldCheck,
  Lightbulb,
  Users,
  ArrowUpRight,
  Check,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "High Performance",
    description:
      "Fast, optimized, and scalable digital solutions built for the best user experience.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "We turn unique ideas into meaningful digital experiences through smart design.",
  },
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "Clean code, modern technologies, and attention to every detail in every project.",
  },
  {
    icon: Users,
    title: "Client Focused",
    description:
      "Your vision matters. We work closely with you at every stage of the journey.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#080b12] px-5 py-24 text-white sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">

          {/* Left Content */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-blue-500" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-blue-400">
                Why Choose Us
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[58px]">
              We Build More
              Than Just{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Digital Products.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-gray-400">
              We combine creativity, technology, and strategy to
              create digital experiences that make your business
              stand out. Our focus is simple: quality work,
              meaningful collaboration, and lasting results.
            </p>

            {/* Highlights */}
            <div className="mt-8 space-y-4">
              {[
                "Modern technology and clean development",
                "Thoughtful design and user experience",
                "Reliable support and collaboration",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <Check
                    size={17}
                    className="text-blue-400"
                  />
                  <span className="text-sm text-gray-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500"
            >
              Let's Work Together
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right Feature Grid */}
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className={`group border-white/10 py-8 transition-colors duration-300 hover:bg-white/[0.02] sm:p-7 ${
                    index < 2 ? "sm:border-b" : ""
                  } ${
                    index % 2 === 0 ? "sm:border-r" : ""
                  } ${
                    index === 2 || index === 3
                      ? "sm:pt-9"
                      : ""
                  }`}
                >
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/[0.07] text-blue-400 transition-all duration-300 group-hover:border-blue-500/40 group-hover:bg-blue-500/10">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-blue-400">
                    {feature.title}
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-7 text-gray-400">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom Border */}
        <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      </div>
    </section>
  );
}
