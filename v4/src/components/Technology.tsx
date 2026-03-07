"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const principles = [
  {
    title: "High-Performance Architecture",
    description:
      "Every system is designed for sub-50ms response times. Compiled languages, optimized queries, edge caching, and zero-copy data paths ensure peak throughput.",
    metric: "<50ms",
    metricLabel: "p99 Latency",
  },
  {
    title: "Scalable by Design",
    description:
      "Horizontally scalable microservices that grow with demand. From 10 to 10,000 concurrent operations — the architecture adapts without redesign.",
    metric: "10K+",
    metricLabel: "Concurrent Ops",
  },
  {
    title: "Industrial Integration",
    description:
      "Native protocol support for OPC-UA, MQTT, Modbus, and proprietary CNC interfaces. We speak the language of machines.",
    metric: "20+",
    metricLabel: "Protocols",
  },
  {
    title: "Data Pipeline Intelligence",
    description:
      "Stream processing architectures that transform raw operational data into real-time intelligence. Event-driven, fault-tolerant, always-on.",
    metric: "10M+",
    metricLabel: "Events / Day",
  },
];

const techStack = [
  "TypeScript", "Rust", "Go", "PostgreSQL", "Redis",
  "Kafka", "Docker", "Kubernetes", "gRPC", "GraphQL",
  "Next.js", "React", "TailwindCSS", "WebSocket", "OPC-UA",
];

export default function Technology() {
  return (
    <section id="technology" className="relative py-32">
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
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono text-accent-blue border border-accent-blue/20 rounded-full bg-accent-blue/[0.05] mb-6"
          >
            Technology
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            Built for performance,
            <br />
            <span className="text-muted">designed for scale</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted text-lg max-w-2xl mx-auto">
            Our technical philosophy is simple: choose the right tool for the job,
            optimize relentlessly, and never compromise on reliability.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-4 mb-20"
        >
          {principles.map((p) => (
            <motion.div
              key={p.title}
              variants={fadeInUp}
              className="group relative p-8 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:border-white/[0.08] transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold tracking-tight pr-4">{p.title}</h3>
                <div className="text-right flex-shrink-0">
                  <div className="text-2xl font-bold font-mono text-accent-blue">
                    {p.metric}
                  </div>
                  <div className="text-[10px] text-muted uppercase tracking-wider">
                    {p.metricLabel}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-wider text-muted/60 mb-6">
            Our Technology Stack
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03, duration: 0.3 }}
                className="px-4 py-2 text-xs font-mono text-muted border border-white/[0.06] rounded-lg bg-white/[0.01] hover:border-white/[0.12] hover:text-foreground transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
