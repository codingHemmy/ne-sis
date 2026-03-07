"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const values = [
  {
    title: "Precision Engineering",
    description: "Every line of code is deliberate. We build systems that are correct, performant, and maintainable — no shortcuts.",
  },
  {
    title: "Industrial Empathy",
    description: "We understand manufacturing, logistics, and operations. Our software is built by engineers who speak the language of industry.",
  },
  {
    title: "Long-Term Thinking",
    description: "We design for decades, not quarters. Our architectures evolve gracefully as requirements change and technologies advance.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono text-accent-teal border border-accent-teal/20 rounded-full bg-accent-teal/[0.05] mb-6"
            >
              About Noesis
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            >
              Building the digital
              <br />
              <span className="gradient-text">backbone of industry</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted leading-relaxed mb-6"
            >
              Noesis was founded on a simple belief: industrial companies deserve
              software as sophisticated as the products they manufacture. We bridge
              the gap between Silicon Valley engineering and industrial reality.
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-muted leading-relaxed"
            >
              Our team combines deep software engineering expertise with real-world
              manufacturing experience. We don&apos;t just build apps — we build the
              digital infrastructure that keeps factories running, supply chains
              flowing, and operations scaling.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="group p-6 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:border-white/[0.08] transition-all duration-500"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-teal/20 to-accent-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-sm font-mono font-bold text-accent-teal">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
