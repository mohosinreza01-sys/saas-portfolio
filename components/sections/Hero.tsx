
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  "Web Development",
  "UI/UX Design",
  "E-commerce Solutions",
  "Custom Software",
  "Digital Experiences",
  "Business Growth",
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  // Automatic service text rotation
  useEffect(() => {
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 2800);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#090b10] px-5 pb-16 pt-32 text-white sm:px-8 sm:pt-36">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 55, -35, 0],
                  y: [0, -35, 25, 0],
                  scale: [1, 1.15, 0.95, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-[10%] h-[500px] w-[750px] -translate-x-1/2 rounded-full bg-blue-600/[0.10] blur-[150px]"
        />

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -45, 35, 0],
                  opacity: [0.3, 0.65, 0.3],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-10%] left-1/2 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-purple-600/[0.08] blur-[140px]"
        />

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1200px]">

        {/* Hero Content */}
        <div className="mx-auto max-w-[1050px] text-center">

          {/* Badge */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-9 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.08] px-4 py-2"
          >
            <Sparkles size={15} className="text-blue-400" />

            <span className="text-xs font-medium tracking-wide text-blue-400 sm:text-sm">
              Redefining Digital Experiences
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.18 },
              },
            }}
          >
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.8 },
                },
              }}
              className="text-[43px] font-bold leading-[1.12] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[88px]"
            >
              We Build
            </motion.h1>

            {/* Animated Services */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8 },
                },
              }}
              className="relative mx-auto mt-1 flex h-[58px] items-center justify-center overflow-hidden sm:h-[88px]"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={services[activeIndex]}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 45,
                          filter: "blur(8px)",
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          y: -40,
                          filter: "blur(8px)",
                        }
                  }
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute whitespace-nowrap bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-[34px] font-bold tracking-[-0.05em] text-transparent sm:text-6xl lg:text-[76px]"
                >
                  {services[activeIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8 },
                },
              }}
              className="mt-1 text-[38px] font-bold leading-tight tracking-[-0.055em] sm:text-6xl lg:text-[76px]"
            >
              That Drive Growth.
            </motion.h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mx-auto mt-7 max-w-[680px] text-[15px] leading-7 text-slate-400 sm:text-lg sm:leading-8"
          >
            From creative design to powerful development, we build
            digital solutions that turn ambitious ideas into
            meaningful business results.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="group flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500"
            >
              Start Your Project

              <motion.span
                whileHover={reduceMotion ? {} : { x: 5 }}
                className="flex"
              >
                <ArrowRight size={18} />
              </motion.span>
            </Link>

            <Link
              href="/projects"
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white/25 hover:bg-white/[0.06]"
            >
              View Our Work

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 55, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1.1,
            delay: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto mt-16 max-w-[1024px] sm:mt-[72px]"
        >
          {/* Ambient Glow */}
          <div className="absolute -inset-5 rounded-[30px] bg-blue-500/[0.08] blur-3xl" />

          {/* Image */}
          <motion.div
            animate={
              reduceMotion
                ? {}
                : { y: [0, -5, 0] }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111827] shadow-2xl shadow-black/50 sm:rounded-[22px]"
          >
            <Image
              src="/images/hero-dashboard.jpg"
              alt="Professional business analytics dashboard"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/30 via-transparent to-transparent" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
