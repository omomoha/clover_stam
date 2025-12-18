"use client";

import { motion } from "framer-motion";
import AnimatedBackground from "@/components/AnimatedBackground";
import Hero from "@/components/Hero";
import InquiryForm from "@/components/InquiryForm";
import { Heart, Github, Linkedin, Twitter } from "lucide-react";

export default function Home() {
  return (
    <main className="relative">
      <AnimatedBackground />

      {/* Hero Section */}
      <Hero />

      {/* Form Section */}
      <section id="inquiry-form" className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Tell Us About Your{" "}
              <span className="gradient-text">Project</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Fill out the form below with as much detail as possible.
              The more we know, the better we can help bring your vision to life.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <InquiryForm />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Brand */}
            <div className="text-center sm:text-left">
              <div className="text-lg font-bold gradient-text">CloverStam</div>
              <p className="text-xs text-gray-500">Consulting</p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-gray-500 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Bottom text */}
          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} CloverStam Consulting. All rights reserved.
            </p>
            <p className="text-xs text-gray-700 mt-2 flex items-center justify-center gap-1">
              Made with <Heart className="w-3 h-3 text-pink-500 fill-pink-500" /> for great ideas
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
