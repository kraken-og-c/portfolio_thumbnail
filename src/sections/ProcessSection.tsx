"use client";

import { motion } from "framer-motion";
import { Search, BrainCircuit, Layers, SmilePlus, Smartphone, Target } from "lucide-react";

const processSteps = [
  { id: 1, title: "Video Topic Analysis", desc: "Deep dive into the core script to extract the most clickable hook.", icon: Search },
  { id: 2, title: "Curiosity Gap Creation", desc: "Designing the visual mystery that forces the viewer's hand.", icon: BrainCircuit },
  { id: 3, title: "Visual Hierarchy Design", desc: "Structuring elements so the eye reads exactly what it should, instantly.", icon: Layers },
  { id: 4, title: "Emotion Amplification", desc: "Exaggerating facial expressions beyond reality to trigger empathy.", icon: SmilePlus },
  { id: 5, title: "Mobile Optimization", desc: "Testing blur and downscaling to ensure clarity on tiny phone screens.", icon: Smartphone },
  { id: 6, title: "CTR Testing", desc: "A/B testing variants against each other to find the mathematical winner.", icon: Target },
];

export default function ProcessSection() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-black to-dark-surface">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-white mb-4"
          >
            HOW I ENGINEER <span className="text-yt-yellow">CLICK-WORTHY THUMBNAILS</span>
          </motion.h2>
          <p className="text-gray-400 text-lg">A systematic psychological approach to dominating the algorithm.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-0.5 bg-dark-border -translate-x-1/2" />
          
          <div className="space-y-12">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.id} className="relative flex flex-col md:flex-row items-center w-full">
                  
                  {/* Icon Marker */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="absolute left-8 md:left-1/2 w-12 h-12 rounded-full bg-black border-2 border-yt-red flex items-center justify-center -translate-x-1/2 -translate-y-1/2 md:translate-y-0 z-10 shadow-[0_0_15px_rgba(255,0,0,0.5)]"
                  >
                    <step.icon size={20} className="text-yt-red" />
                  </motion.div>

                  {/* Content Container (Alternating Left/Right) */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
                    className={`w-full md:w-1/2 pl-20 pr-6 md:px-12 ${isEven ? 'md:pr-20 md:text-right' : 'md:pl-20 md:ml-auto md:text-left'}`}
                  >
                    <div className="bg-black/50 p-6 rounded-2xl border border-dark-border hover:border-gray-500 transition-colors">
                      <h4 className="text-yt-red font-bold text-sm tracking-widest uppercase mb-1">Step 0{step.id}</h4>
                      <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-gray-400">{step.desc}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
