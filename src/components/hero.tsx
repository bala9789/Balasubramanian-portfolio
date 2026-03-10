"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden" id="home">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative mb-8 mt-16"
      >
        <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-full blur-lg opacity-40 animate-pulse"></div>
        <Image 
          src="https://pps.services.adobe.com/api/profile/42EA1E91676F88090A495EE3@AdobeID/image/53c8e472-67fc-4fe8-839a-9012b630b127/230"
          alt="Balasubramanian M"
          width={180}
          height={180}
          className="relative rounded-full border-4 border-background object-cover shadow-2xl"
          priority
        />
      </motion.div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4"
      >
        Hello, I am
      </motion.p>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-foreground"
      >
        Balasubramanian <span className="text-primary">M</span>
      </motion.h1>

      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-xl md:text-3xl text-muted font-light mb-12 max-w-2xl"
      >
        UI/UX Designer & Operations Analyst
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <a 
          href="#projects"
          className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-primary border border-transparent rounded-full hover:bg-[var(--color-primary-hover)] hover:shadow-[0_0_20px_rgba(255,107,53,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background"
        >
          View Work
          <ArrowDown className="ml-2 w-5 h-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
