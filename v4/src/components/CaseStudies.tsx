"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const cases = [
  {
    category: "Smart Factory",
    title: "Unified Production Intelligence",
    description:
      "Real-time monitoring of 200+ CNC machines across three production facilities. Predictive maintenance reduced downtime by 34% within the first quarter.",
    metrics: [
      { value: "200+", label: "Machines Connected" },
      { value: "34%", label: "Downtime Reduced" },
      { value: "Real-time", label: "Data Processing" },
    ],
    gradient: "from-emerald-500/10 to-teal-500/5",
    accent: "bg-emerald-500",
  },
  {
    category: "ERP Automation",
    title: "End-to-End Resource Planning",
    description:
      "Custom ERP replacing three legacy systems. Unified supply chain, production planning, and financial operations into a single real-time platform.",
    metrics: [
      { value: "3→1", label: "Systems Consolidated" },
      { value: "60%", label: "Faster Processing" },
      { value: "Zero", label: "Data Loss" },
    ],
    gradient: "from-amber-500/10 to-orange-500/5",
    accent: "bg-amber-500",
  },
  {
    category: "Industrial Dashboard",
    title: "Machine Fleet Analytics",
    description:
      "Enterprise dashboard processing 10M+ data points daily from industrial sensors. Custom visualization layer for real-time operational decisions.",
    metrics: [
      { value: "10M+", label: "Daily Data Points" },
      { value: "<100ms", label: "Render Time" },
      { value: "24/7", label: "Availability" },
    ],
    gradient: "from-blue-500/10 to-indigo-500/5",
    accent: "bg-blue-500",
  },
];

export default function CaseStudies() {
  return (
    <section id="cases" className="relative py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono text-accent-purple border border-accent-purple/20 rounded-full bg-accent-purple/[0.05] mb-6"
          >
            Case Studies
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            Proven in
            <br />
            <span className="text-muted">production environments</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted text-lg max-w-2xl mx-auto">
            Real results from real deployments. These are examples of the systems we
            design and deliver.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid lg:grid-cols-3 gap-4"
        >
          {cases.map((c) => (
            <motion.div
              key={c.title}
              variants={fadeInUp}
              className="group relative rounded-2xl border border-white/[0.04] bg-white/[0.01] overflow-hidden hover:border-white/[0.08] transition-all duration-500"
            >
              {/* Top gradient strip */}
              <div className={`h-px bg-gradient-to-r ${c.gradient}`} />

              <div className="p-8">
                <div className="flex items-center gap-2 mb-6">
                  <div className={`w-1.5 h-1.5 rounded-full ${c.accent}`} />
                  <span className="text-xs font-mono text-muted uppercase tracking-wider">
                    {c.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight mb-3">
                  {c.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-8">
                  {c.description}
                </p>

                <div className="space-y-3 pt-6 border-t border-white/[0.04]">
                  {c.metrics.map((m) => (
                    <div key={m.label} className="flex items-center justify-between">
                      <span className="text-xs text-muted">{m.label}</span>
                      <span className="text-sm font-mono font-semibold">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
