"use client";

import { motion } from "framer-motion";
import { Eye, Brain, Contrast, Maximize, Smartphone, Zap, MousePointer2 } from "lucide-react";

const psychologyConcepts = [
  { title: "Curiosity Gap", desc: "Leaving out key info so the brain must click to fill the void.", icon: Brain, color: "text-purple-400" },
  { title: "Emotional Trigger", desc: "Using universally recognized human expressions to force empathy.", icon: Eye, color: "text-yt-red" },
  { title: "Visual Contrast", desc: "Forcing elements to pop out of dark UI environments.", icon: Contrast, color: "text-yt-yellow" },
  { title: "Story in One Frame", desc: "Compressing narrative arcs into a single microsecond glance.", icon: Maximize, color: "text-blue-400" },
  { title: "Mobile-First Design", desc: "Perfect clarity downscaled to a 2-inch phone screen.", icon: Smartphone, color: "text-green-400" },
  { title: "Pattern Interrupt", desc: "Breaking standard visual norms to reset scrolling momentum.", icon: Zap, color: "text-orange-400" },
  { title: "Viewer Hooks", desc: "Targeting specific optical zones where the human eye lands first.", icon: MousePointer2, color: "text-pink-400" },
];

export default function PsychologySection() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-black to-dark-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading text-white mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
          >
            THE PSYCHOLOGY BEHIND HIGH CTR
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A thumbnail isn't just an image. It's a psychological weapon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {psychologyConcepts.map((concept, index) => (
            <motion.div
              key={concept.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-8 rounded-2xl bg-black/50 border border-dark-border hover:border-yt-red/50 hover:shadow-[0_0_30px_rgba(255,0,0,0.15)] transition-all group"
            >
              <concept.icon className={`w-12 h-12 mb-6 ${concept.color} group-hover:drop-shadow-[0_0_10px_currentColor] transition-all`} />
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yt-yellow transition-colors">{concept.title}</h3>
              <p className="text-gray-400 leading-relaxed">{concept.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
