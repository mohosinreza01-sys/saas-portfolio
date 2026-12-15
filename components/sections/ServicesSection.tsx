
import {
  Code2,
  Smartphone,
  Palette,
  Search,
  ShoppingCart,
  Cloud,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web Development",
    description:
      "High-performance, scalable websites built with modern technologies to grow your digital presence.",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Powerful and intuitive mobile applications designed to deliver seamless experiences.",
    tags: ["React Native", "Flutter", "iOS"],
  },
  {
    number: "03",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Beautiful, user-centered interfaces that combine visual creativity with effortless usability.",
    tags: ["Figma", "Prototyping", "Design"],
  },
  {
    number: "04",
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Conversion-focused online stores with secure payments and seamless shopping experiences.",
    tags: ["Shopify", "WooCommerce", "Custom"],
  },
  {
    number: "05",
    icon: Search,
    title: "SEO Optimization",
    description:
      "Improve search visibility, attract organic traffic, and help your business reach the right audience.",
    tags: ["Technical SEO", "Analytics", "Growth"],
  },
  {
    number: "06",
    icon: Cloud,
    title: "Cloud & Deployment",
    description:
      "Reliable infrastructure, seamless deployment, and scalable cloud solutions for modern businesses.",
    tags: ["AWS", "Vercel", "DevOps"],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080b12] px-5 py-24 text-white sm:px-8 lg:py-32"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/[0.08] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-600/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <Sparkles size={15} />
            What We Do
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Services That Drive
            <span className="block bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Digital Excellence
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            From concept to launch, we provide everything you need to
            build, scale, and succeed in the digital world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d121d] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-[#101827] sm:p-8"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/0 blur-[70px] transition-all duration-500 group-hover:bg-blue-500/20" />

                {/* Card top */}
                <div className="relative flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/20 to-purple-500/10 text-blue-400 transition-all duration-500 group-hover:scale-110 group-hover:from-blue-500 group-hover:to-purple-600 group-hover:text-white">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-medium tracking-widest text-gray-600 transition-colors group-hover:text-blue-400">
                    / {service.number}
                  </span>
                </div>

                {/* Content */}
                <div className="relative mt-8">
                  <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-blue-400 sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 min-h-[80px] text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>

                  {/* Technology tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom link */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                    <span className="text-sm font-medium text-gray-300 transition-colors group-hover:text-white">
                      Explore Service
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/[0.08] bg-gradient-to-r from-blue-600/[0.10] to-purple-600/[0.10] p-8 text-center sm:flex-row sm:p-10 sm:text-left">
          <div>
            <h3 className="text-2xl font-bold">
              Have a project in mind?
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Let's turn your vision into something extraordinary.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Discuss Your Project
            <ArrowUpRight
              size={19}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
