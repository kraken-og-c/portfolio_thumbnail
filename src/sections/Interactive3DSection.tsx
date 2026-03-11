"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Spline from "@splinetool/react-spline";
import { Info } from "lucide-react";

interface Tooltip {
  id: string;
  x: string;
  y: string;
  title: string;
  desc: string;
}

const tooltips: Tooltip[] = [
  { id: "emotion", x: "25%", y: "40%", title: "Emotion Trigger", desc: "Strong emotional expressions increase viewer click probability by forcing empathy." },
  { id: "curiosity", x: "65%", y: "30%", title: "Curiosity Gap", desc: "Obscured elements force the viewer to click to find the answer." },
  { id: "contrast", x: "80%", y: "70%", title: "Contrast Element", desc: "High saturation objects pull the eye immediately to the focal point." },
  { id: "hierarchy", x: "30%", y: "80%", title: "Visual Hierarchy", desc: "Text placed exactly where the eye naturally scans first." },
];

export default function Interactive3DSection() {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  return (
    <section className="w-full py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">INTERACTIVE THUMBNAIL BREAKDOWN</h2>
          <p className="text-gray-400 text-lg">Rotate the element and hover the markers to understand the anatomy of a viral click.</p>
        </div>

        <div className="relative w-full aspect-square md:aspect-video bg-dark-surface/50 rounded-2xl border border-dark-border overflow-hidden flex items-center justify-center">
          
          {/* Spline 3D Scene */}
          <div className="absolute inset-0 z-0">
             {/* Note: In production, replace the URL with an actual 3D mockup of a thumbnail */}
             <Spline scene="https://prod.spline.design/your-spline-scene-url/scene.splinecode" />
          </div>

          {/* Interactive HTML Overlay Tooltips */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            {tooltips.map((tooltip) => (
              <div 
                key={tooltip.id}
                className="absolute pointer-events-auto"
                style={{ left: tooltip.x, top: tooltip.y }}
                onMouseEnter={() => setActiveTooltip(tooltip.id)}
                onMouseLeave={() => setActiveTooltip(null)}
              >
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-yt-red/20 border border-yt-red text-yt-red cursor-help animate-pulse hover:animate-none hover:bg-yt-red hover:text-white transition-colors">
                  <Info size={16} />
                </div>

                <AnimatePresence>
                  {activeTooltip === tooltip.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-48 p-4 bg-dark-surface border border-dark-border rounded-lg shadow-2xl z-50 backdrop-blur-md"
                    >
                      <h4 className="text-white font-bold mb-1 text-sm">{tooltip.title}</h4>
                      <p className="text-gray-400 text-xs leading-relaxed">{tooltip.desc}</p>
                      
                      {/* Arrow tail */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-dark-border"></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Hint Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/60 backdrop-blur-md text-gray-300 text-sm rounded-full border border-dark-border pointer-events-none flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="animate-spin-slow">
               <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" />
               <path d="M12 3v9l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Click and drag to rotate
          </div>
        </div>
      </div>
    </section>
  );
}
