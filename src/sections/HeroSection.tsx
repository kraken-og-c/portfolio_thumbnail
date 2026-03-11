"use client";

import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-background bg-gradient-radial from-[#1a0000] to-black">
      {/* 3D Spline background/object */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none opacity-50 sm:opacity-100">
        <Spline scene="https://prod.spline.design/your-spline-scene-url/scene.splinecode" />
      </div>

      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
        
        {/* Glowing Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-4 py-2 border border-yt-red/50 bg-yt-red/10 rounded-full text-yt-red font-medium tracking-wide mb-6 backdrop-blur-sm"
        >
          High-CTR Optimized Designs
        </motion.div>

        {/* Headlines */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading text-white drop-shadow-[0_0_25px_rgba(255,0,0,0.5)] mb-6"
        >
          THUMBNAILS ENGINEERED <br className="hidden md:block"/> FOR CLICKS
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10"
        >
          I design high CTR YouTube thumbnails using psychology, visual hierarchy, and curiosity-driven storytelling.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button className="px-8 py-4 bg-yt-red text-white font-bold text-lg rounded-lg shadow-[0_0_30px_rgba(255,0,0,0.6)] hover:bg-red-600 transition-all hover:scale-105">
            View Portfolio
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-yt-yellow text-yt-yellow font-bold text-lg rounded-lg hover:bg-yt-yellow/10 transition-all hover:scale-105">
            Get a Thumbnail
          </button>
        </motion.div>

        {/* Animated Counters */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-10 flex gap-8 md:gap-16 text-center"
        >
          <div>
            <div className="text-3xl md:text-4xl font-heading text-white">10M+</div>
            <div className="text-sm text-yt-red font-medium uppercase tracking-wider">CTR Optimized</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-heading text-white">Psychology</div>
            <div className="text-sm text-yt-yellow font-medium uppercase tracking-wider">Viewer Attention</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-heading text-white">99%</div>
            <div className="text-sm text-blue-500 font-medium uppercase tracking-wider">High Engagement</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
