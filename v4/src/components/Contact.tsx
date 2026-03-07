"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full bg-accent-teal/[0.04] blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-purple/[0.04] blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            Ready to build your
            <br />
            <span className="gradient-text">digital infrastructure?</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-muted text-lg max-w-xl mx-auto mb-10"
          >
            Let&apos;s discuss how we can engineer the systems your operations need.
            From initial concept to production deployment.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:contact@noesis.dev"
              className="group px-8 py-4 text-sm font-medium text-background bg-foreground rounded-xl hover:bg-foreground/90 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Start a Conversation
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
              href="mailto:contact@noesis.dev"
              className="px-8 py-4 text-sm font-medium text-foreground rounded-xl border border-white/[0.1] hover:bg-white/[0.04] transition-all duration-300"
            >
              contact@noesis.dev
            </a>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 flex flex-wrap justify-center gap-8 text-xs text-muted/50"
          >
            {[
              "Enterprise-grade Security",
              "ISO 27001 Compliant",
              "GDPR Ready",
              "24/7 Support Available",
            ].map((signal) => (
              <div key={signal} className="flex items-center gap-2">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                {signal}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
