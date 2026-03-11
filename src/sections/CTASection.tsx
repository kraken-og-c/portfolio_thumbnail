"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Twitter } from "lucide-react";

export default function CTASection() {
  return (
    <section className="w-full py-32 bg-yt-red relative overflow-hidden flex items-center justify-center">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_100%)] pointer-events-none" />
      
      {/* Repeating background text effect */}
      <div className="absolute inset-0 flex flex-col justify-center overflow-hidden opacity-[0.03] pointer-events-none pb-20 select-none">
        {Array(5).fill(0).map((_, i) => (
           <div key={i} className="whitespace-nowrap font-heading text-[10vw] font-black text-white uppercase leading-none transform -skew-y-3">
             MAKE IT IMPOSSIBLE TO IGNORE • MAKE IT IMPOSSIBLE TO IGNORE
           </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-heading text-white mb-6 uppercase drop-shadow-2xl"
        >
          Let's Make Your Videos 
          <br />
          <span className="text-black">Impossible to Ignore</span>
        </motion.h2>
        
        <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12 font-medium">
          Stop losing views to bad CTR. Hit the button below to reserve a thumbnail consultation and dominate the recommendation algorithm.
        </p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <button className="group relative px-10 py-5 bg-black text-white font-bold text-lg rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:scale-105 hover:-translate-y-2 transition-all flex items-center gap-3 overflow-hidden">
            <span className="relative z-10">Hire Me Now</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          </button>
          
          <button className="px-10 py-5 bg-transparent border-2 border-black/20 text-black font-bold text-lg rounded-xl hover:bg-black/10 transition-all">
            Request Sample
          </button>
        </motion.div>

        {/* Contact Links */}
        <div className="mt-16 flex items-center gap-8 text-black/60 font-bold uppercase tracking-widest text-sm">
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
            <Mail size={16} /> hi@designer.com
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
            <Twitter size={16} /> @designer
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
            Discord
          </a>
        </div>
      </div>
    </section>
  );
}
