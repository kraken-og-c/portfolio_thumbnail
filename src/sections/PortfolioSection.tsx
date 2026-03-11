"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Entertainment", "Finance", "Gaming", "Tech", "Documentary"];

const portfolioData = [
  { id: 1, category: "Entertainment", title: "MrBeast Style Drama", ctr: "11.4%", engagement: "89%", clicks: "High", color: "from-blue-600 to-purple-600" },
  { id: 2, category: "Finance", title: "Crypto Crash Hook", ctr: "9.8%", engagement: "92%", clicks: "Very High", color: "from-green-600 to-emerald-900" },
  { id: 3, category: "Gaming", title: "Clutch Moment 3D", ctr: "14.2%", engagement: "95%", clicks: "Extreme", color: "from-red-600 to-orange-600" },
  { id: 4, category: "Tech", title: "Apple Leaks Revealed", ctr: "8.5%", engagement: "82%", clicks: "High", color: "from-gray-600 to-slate-900" },
  { id: 5, category: "Documentary", title: "The Untold Truth", ctr: "10.1%", engagement: "94%", clicks: "High", color: "from-yellow-600 to-amber-900" },
  { id: 6, category: "Gaming", title: "Minecraft 100 Days", ctr: "12.7%", engagement: "88%", clicks: "High", color: "from-green-400 to-lime-600" },
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPortfolio = activeCategory === "All" 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeCategory);

  return (
    <section className="w-full py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading text-white mb-6">PROVEN RESULTS <span className="text-yt-red">ENGINEERED FOR ATTENTION</span></h2>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === cat 
                    ? "bg-yt-red text-white shadow-[0_0_15px_rgba(255,0,0,0.5)]" 
                    : "bg-dark-surface text-gray-400 hover:text-white border border-dark-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPortfolio.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer aspect-video rounded-xl overflow-hidden pointer-events-auto"
              >
                {/* Simulated Thumbnail Image (Using CSS Gradients for Mockup) */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                   <span className="text-3xl font-heading font-black opacity-30 text-white tracking-widest uppercase rotate-[-5deg] scale-150">Thumbnail {item.id}</span>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center">
                    <p className="font-heading tracking-wider text-xl text-white mb-4">{item.title}</p>
                    <div className="grid grid-cols-2 gap-4 text-left">
                      <div className="bg-dark-surface p-3 rounded border border-dark-border">
                        <p className="text-xs text-gray-400 uppercase">CTR Lift</p>
                        <p className="text-lg font-bold text-yt-yellow">{item.ctr}</p>
                      </div>
                      <div className="bg-dark-surface p-3 rounded border border-dark-border">
                        <p className="text-xs text-gray-400 uppercase">Engagement</p>
                        <p className="text-lg font-bold text-blue-400">{item.engagement}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
