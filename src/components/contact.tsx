"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Calendar, ArrowRight, PenTool } from "lucide-react";

export function Contact() {
  return (
    <section className="py-24 bg-background w-full" id="contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-[var(--border)] rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden"
        >
          {/* Badge */}
          <div className="absolute top-6 right-6 lg:top-8 lg:right-8 bg-black dark:bg-white text-white dark:text-black text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
            <PenTool className="w-3 h-3 text-primary" />
            UI/UX
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 mt-8 leading-tight">
            Designing <span className="text-primary">better</span> digital experiences for users and businesses.
          </h2>
          <p className="text-lg text-muted mb-12 max-w-2xl mx-auto">
            Let's design intuitive products using UI/UX skills, operations insight, workflow thinking, and problem-solving collaboration.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
            <a href="mailto:balasubramanian97896@gmail.com" className="flex items-center justify-center gap-3 p-4 bg-background border border-[var(--border)] rounded-2xl hover:border-primary hover:text-primary transition-colors group">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-medium text-sm md:text-base">Email Me</span>
            </a>
            <a href="tel:+919789604025" className="flex items-center justify-center gap-3 p-4 bg-background border border-[var(--border)] rounded-2xl hover:border-secondary hover:text-secondary transition-colors group">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <span className="font-medium text-sm md:text-base">+91 97896 04025</span>
            </a>
          </div>

          <a 
            href="https://calendly.com/" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-secondary border border-transparent rounded-full hover:bg-[var(--color-secondary-hover)] hover:shadow-[0_0_20px_rgba(74,144,226,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary w-full sm:w-auto"
          >
            <Calendar className="mr-2 w-5 h-5" />
            Let&apos;s Connect
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
