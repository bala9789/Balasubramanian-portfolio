"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const highlights = [
    "Operations efficiency & no-code automation",
    "High-converting interfaces",
    "HCL GUVI Certified in Figma",
    "Expert in Antigravity AI agents & n8n"
  ];

  return (
    <section className="py-24 bg-card w-full border-t border-[var(--border)]" id="about">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-secondary">Me</span>
            </h2>
            <div className="w-20 h-1.5 bg-primary mb-8 rounded-full"></div>
            
            <p className="text-lg text-muted mb-8 leading-relaxed">
              I am an Operations Analyst and UI/UX Designer passionate about creating seamless, user-centered digital experiences. I combine analytical thinking and design insight to deliver meaningful, impactful solutions that enhance user interaction and engagement.
            </p>

            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
                  <span className="font-medium text-foreground">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <div className="bg-background border border-[var(--border)] rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Why combine Operations & Design?</h3>
              <p className="text-muted leading-relaxed mb-6">
                Design isn&apos;t just about aesthetics; it&apos;s about how things work. My background in operations allows me to understand business metrics, optimize user flows systematically, and ensure that every pixel serves a strategic purpose.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">Usability</span>
                <span className="px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold">Conversion</span>
                <span className="px-4 py-2 bg-foreground/5 text-foreground rounded-full text-sm font-semibold">Efficiency</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
