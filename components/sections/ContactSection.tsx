
"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your API or email service here.
    console.log("Contact Form:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080b12] px-5 py-24 text-white sm:px-8 lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/[0.07] blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-blue-500" />

            <span className="text-xs font-semibold uppercase tracking-[3px] text-blue-400">
              Get In Touch
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Let's Build Something

            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Amazing Together.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            Have a project in mind or looking for a reliable
            development partner? We'd love to hear about your
            ideas. Let's create something extraordinary together.
          </p>
        </div>

        {/* Main Contact Layout */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Left Contact Information */}
          <div className="flex flex-col justify-between">

            <div>
              <h3 className="text-2xl font-semibold">
                Let's Talk About Your Project
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-gray-400">
                Tell us what you're planning. Whether it's a new
                website, application, or creative idea, we're
                ready to help you bring it to life.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-7">

                {/* Email */}
                <a
                  href="mailto:hello@nexusstudio.com"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-blue-400 transition-all group-hover:border-blue-500/40 group-hover:bg-blue-500/10">
                    <Mail size={21} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Email Us
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-200 transition-colors group-hover:text-blue-400">
                      hello@nexusstudio.com
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+8801000000000"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-blue-400 transition-all group-hover:border-blue-500/40 group-hover:bg-blue-500/10">
                    <Phone size={21} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Call Us
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-200 transition-colors group-hover:text-blue-400">
                      +880 1000-000000
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-blue-400">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Location
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-200">
                      Bangladesh
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Media */}
            <div className="mt-14 border-t border-white/10 pt-8">

              <p className="mb-5 text-sm font-medium text-gray-300">
                Follow Us
              </p>

              <div className="flex items-center gap-3">

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white"
                >
                  <FaGithub size={19} />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-[#0A66C2]"
                >
                  <FaLinkedinIn size={19} />
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-[#1877F2]"
                >
                  <FaFacebookF size={18} />
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-pink-400"
                >
                  <FaInstagram size={19} />
                </a>

              </div>
            </div>

          </div>

          {/* Right Contact Form */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0d121d] p-6 sm:p-9">

            <div className="mb-8">
              <h3 className="text-2xl font-semibold">
                Send Us a Message
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Fill out the form and we'll get back to you.
              </p>
            </div>

            {submitted ? (

              /* Success Message */
              <div className="flex min-h-[350px] flex-col items-center justify-center text-center">

                <CheckCircle2
                  size={48}
                  className="text-blue-400"
                />

                <h4 className="mt-5 text-xl font-semibold">
                  Thank You!
                </h4>

                <p className="mt-2 text-sm text-gray-400">
                  Your form was submitted successfully.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  Send Another Message
                </button>

              </div>

            ) : (

              /* Contact Form */
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Name & Email */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-gray-300"
                    >
                      Your Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full rounded-lg border border-white/10 bg-[#080b12] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-gray-300"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full rounded-lg border border-white/10 bg-[#080b12] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
                    />
                  </div>

                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    className="w-full rounded-lg border border-white/10 bg-[#080b12] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="w-full resize-none rounded-lg border border-white/10 bg-[#080b12] px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  Send Message

                  <Send
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <p className="text-center text-xs text-gray-500">
                  We respect your privacy. Your information
                  will never be shared.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
