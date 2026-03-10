"use client";

import { motion } from "framer-motion";
import { PenTool, Layout, Users, Smartphone, BarChart, MousePointerClick, Type, Palette } from "lucide-react";

export function Skills() {
  const skills = [
    {
      title: "Figma",
      desc: "Wireframing, High-fidelity prototypes, Auto-layout",
      icon: <Layout className="w-8 h-8" />,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      title: "Affinity Designer",
      desc: "Custom illustrations, Vector icons",
      icon: <PenTool className="w-8 h-8" />,
      color: "text-pink-500",
      bg: "bg-pink-500/10"
    },
    {
      title: "Design Thinking",
      desc: "User research → Wireframes → Usability testing",
      icon: <Users className="w-8 h-8" />,
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    {
      title: "Responsive Design",
      desc: "Mobile-first, Breakpoint management",
      icon: <Smartphone className="w-8 h-8" />,
      color: "text-green-500",
      bg: "bg-green-500/10"
    },
    {
      title: "UI Testing Tools",
      desc: "UsabilityHub, Maze for task completion metrics",
      icon: <BarChart className="w-8 h-8" />,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      title: "Interaction Design",
      desc: "Micro-interactions, Hover states, Transitions",
      icon: <MousePointerClick className="w-8 h-8" />,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      title: "Typography Systems",
      desc: "Healthcare readability, Fitness motivation",
      icon: <Type className="w-8 h-8" />,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10"
    },
    {
      title: "Color Psychology",
      desc: "Trust blues for healthcare, Energy reds for fitness",
      icon: <Palette className="w-8 h-8" />,
      color: "text-orange-500",
      bg: "bg-orange-500/10"
    }
  ];

  return (
    <section className="py-24 bg-background w-full" id="skills">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Skills</span>
          </h2>
          <div className="w-20 h-1.5 bg-secondary mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A comprehensive toolkit focused on delivering exceptional user experiences and measurable business results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-card border border-[var(--border)] rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${skill.bg} ${skill.color}`}>
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">{skill.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
