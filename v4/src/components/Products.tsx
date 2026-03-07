"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";

const products = [
  {
    name: "HELIOS",
    tagline: "Enterprise Resource Planning, Reimagined",
    description:
      "A modular ERP platform designed for manufacturing and industrial operations. Real-time resource allocation, supply chain orchestration, and predictive analytics — unified in a single system.",
    features: [
      "Modular architecture",
      "Real-time dashboards",
      "Supply chain analytics",
      "Role-based access",
      "API-first design",
      "Predictive forecasting",
    ],
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    accentColor: "text-amber-400",
    borderColor: "border-amber-500/20",
    glowColor: "bg-amber-500/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
      </svg>
    ),
  },
  {
    name: "ATLAS",
    tagline: "Industrial File Transfer Infrastructure",
    description:
      "High-performance file routing for CNC machines and industrial networks. Secure, reliable protocol translation between legacy systems and modern infrastructure.",
    features: [
      "Protocol translation",
      "Encrypted transfers",
      "Queue management",
      "Legacy system bridge",
      "Audit logging",
      "Auto-retry logic",
    ],
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    accentColor: "text-blue-400",
    borderColor: "border-blue-500/20",
    glowColor: "bg-blue-500/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    name: "APOLLO",
    tagline: "CNC Protocol Intelligence",
    description:
      "Deep protocol analysis and log interpretation for CNC machinery. Transform raw machine data into actionable insights with automatic anomaly detection and pattern recognition.",
    features: [
      "Protocol decoding",
      "Anomaly detection",
      "Pattern recognition",
      "Historical analysis",
      "Custom rule engine",
      "Alert system",
    ],
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    accentColor: "text-violet-400",
    borderColor: "border-violet-500/20",
    glowColor: "bg-violet-500/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "PROMETHEUS",
    tagline: "Machine Monitoring & Analytics Center",
    description:
      "Real-time monitoring dashboard for entire machine fleets. Predictive maintenance, performance analytics, and operational intelligence across all connected systems.",
    features: [
      "Real-time monitoring",
      "Predictive maintenance",
      "Fleet management",
      "Performance metrics",
      "Custom dashboards",
      "Integration APIs",
    ],
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    accentColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    glowColor: "bg-emerald-500/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

function ProductMockup({ product }: { product: (typeof products)[0] }) {
  return (
    <div className={`relative rounded-xl border ${product.borderColor} bg-[#0a0a0f] overflow-hidden`}>
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.04]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
        </div>
        <div className="flex-1 text-center">
          <span className="text-[10px] font-mono text-muted/50">{product.name.toLowerCase()}.noesis.dev</span>
        </div>
      </div>

      {/* Mock content */}
      <div className="p-5 space-y-3">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${product.glowColor}`} />
            <div className="h-2 w-20 rounded bg-white/[0.06]" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-5 w-14 rounded bg-white/[0.04] border border-white/[0.06]" />
            <div className="h-5 w-14 rounded bg-white/[0.04] border border-white/[0.06]" />
          </div>
        </div>

        {/* Chart area */}
        <div className="h-28 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-end justify-around px-3 pb-3 pt-2">
          {[65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 50, 88].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
              className={`w-full mx-0.5 rounded-sm ${product.glowColor} opacity-60`}
            />
          ))}
        </div>

        {/* Bottom metrics */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
              <div className="h-1.5 w-8 rounded bg-white/[0.08] mb-2" />
              <div className="h-3 w-12 rounded bg-white/[0.04]" />
            </div>
          ))}
        </div>
      </div>

      {/* Glow overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-30 pointer-events-none`} />
    </div>
  );
}

export default function Products() {
  return (
    <section id="products" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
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
            Product Ecosystem
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            Software that powers
            <br />
            <span className="text-muted">industrial operations</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted text-lg max-w-2xl mx-auto">
            Our product ecosystem demonstrates the caliber of systems we engineer.
            Each platform is built for performance, reliability, and scale.
          </motion.p>
        </motion.div>

        <div className="space-y-32">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <motion.div
                variants={fadeInUp}
                className={index % 2 === 1 ? "lg:col-start-2" : ""}
              >
                <div className={`inline-flex items-center gap-3 mb-6`}>
                  <div className={`p-2.5 rounded-xl border ${product.borderColor} ${product.glowColor}`}>
                    <span className={product.accentColor}>{product.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                      {product.name}
                    </h3>
                    <p className={`text-sm ${product.accentColor}`}>{product.tagline}</p>
                  </div>
                </div>

                <p className="text-muted leading-relaxed mb-8">
                  {product.description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {product.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-muted/80"
                    >
                      <svg
                        className={`w-3.5 h-3.5 ${product.accentColor} flex-shrink-0`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={scaleIn}>
                <ProductMockup product={product} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
