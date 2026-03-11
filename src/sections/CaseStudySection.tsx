"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

const caseStudies = [
  {
    id: 1,
    title: "MrBeast Clone Challenge",
    beforeCtr: "4.2%",
    afterCtr: "11.8%",
    growth: "+180%",
    beforeColor: "bg-stone-800",
    afterColor: "bg-red-600",
  },
  {
    id: 2,
    title: "Documentary Deep Dive",
    beforeCtr: "5.1%",
    afterCtr: "9.4%",
    growth: "+84%",
    beforeColor: "bg-blue-900",
    afterColor: "bg-cyan-500",
  }
];

function BeforeAfterSlider({ caseData }: { caseData: typeof caseStudies[0] }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let clientX = 0;
    
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }
    
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  return (
    <div className="w-full bg-dark-surface border border-dark-border rounded-2xl p-6 overflow-hidden">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white tracking-wide">{caseData.title}</h3>
          <p className="text-green-400 font-bold">View Growth: {caseData.growth}</p>
        </div>
        <div className="flex gap-4 text-right">
          <div>
            <p className="text-xs text-gray-500 uppercase">Before</p>
            <p className="text-xl font-heading text-gray-300">{caseData.beforeCtr} CTR</p>
          </div>
          <div>
            <p className="text-xs text-yt-red font-bold uppercase">After</p>
            <p className="text-xl font-heading text-yt-red drop-shadow-[0_0_8px_rgba(255,0,0,0.8)]">{caseData.afterCtr} CTR</p>
          </div>
        </div>
      </div>

      {/* Slider Container */}
      <div 
        ref={containerRef}
        className="relative w-full aspect-video rounded-xl overflow-hidden cursor-ew-resize select-none"
        onMouseMove={(e) => e.buttons === 1 && handleDrag(e)}
        onTouchMove={handleDrag}
        onClick={handleDrag}
      >
        {/* After Image (Background) */}
        <div className={`absolute inset-0 ${caseData.afterColor} flex items-center justify-end pr-8`}>
            <span className="text-3xl font-heading text-white opacity-50 drop-shadow-md">AFTER DESIGN</span>
        </div>

        {/* Before Image (Foreground Clipped) */}
        <div 
          className={`absolute inset-0 ${caseData.beforeColor} border-r-2 border-white flex items-center justify-start pl-8`}
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
            <span className="text-2xl font-heading text-gray-400 opacity-50">BEFORE OUTDATED</span>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,1)]"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg pointer-events-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-black ml-1">
              <path d="M8 5L4 12L8 19M16 5L20 12L16 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudySection() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-dark-surface to-black">
       <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-white mb-4"
          >
            CTR CASE STUDIES
          </motion.h2>
          <p className="text-gray-400 text-lg">Swipe to reveal the psychological differences that double view counts.</p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((cs, i) => (
             <motion.div
               key={cs.id}
               initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.6 }}
             >
               <BeforeAfterSlider caseData={cs} />
             </motion.div>
          ))}
        </div>
       </div>
    </section>
  )
}
