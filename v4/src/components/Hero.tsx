"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-accent-teal/[0.07] blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] rounded-full bg-accent-purple/[0.05] blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent-blue/[0.03] blur-[150px]" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Radial gradient fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050508_70%)]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono text-accent-teal border border-accent-teal/20 rounded-full bg-accent-teal/[0.05]">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-pulse" />
            Engineering Digital Infrastructure
          </span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8"
        >
          We build the
          <br />
          <span className="gradient-text">systems that</span>
          <br />
          power industry
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Custom ERP platforms, enterprise software, and industrial digital
          infrastructure — engineered with precision for companies that build the
          future.
        </motion.p>

        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#products"
            className="group px-7 py-3.5 text-sm font-medium text-background bg-foreground rounded-xl hover:bg-foreground/90 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Explore Products
            <svg
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="px-7 py-3.5 text-sm font-medium text-foreground rounded-xl border border-white/[0.1] hover:bg-white/[0.04] transition-all duration-300 flex items-center justify-center gap-2"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={fadeInUp}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {[
            { value: "50+", label: "Enterprise Systems" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "10M+", label: "Data Points / Day" },
            { value: "<50ms", label: "Response Time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/[0.15] flex items-start justify-center p-1.5"
        >
          <div className="w-0.5 h-1.5 bg-white/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
