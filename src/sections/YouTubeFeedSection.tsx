"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";

export default function YouTubeFeedSection() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Fake competitors
  const feedItems = [
    { id: 1, title: "I Spent 100 Days in a Circle", channel: "MrBeast", views: "105M views", time: "11 days ago", isCustom: false },
    { id: 2, title: "The Truth About the Economy.", channel: "Real Finance", views: "2.1M views", time: "3 days ago", isCustom: false },
    { id: 3, title: "YOUR THUMBNAIL HERE", channel: "Your Channel", views: "0 views", time: "Just now", isCustom: true },
    { id: 4, title: "I Tested 50 iPhones", channel: "TechRater", views: "8.4M views", time: "1 month ago", isCustom: false }
  ];

  return (
    <section className="w-full py-24 bg-[#0f0f0f] border-t border-dark-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">THE FEED SIMULATOR</h2>
           <p className="text-gray-400 text-lg max-w-2xl mx-auto">Upload your current thumbnail to see how it competes against the algorithm's heavyweights.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Controls */}
          <div className="w-full lg:w-1/3">
             <div className="bg-dark-surface p-8 rounded-2xl border border-dark-border">
               <h3 className="text-xl font-bold text-white mb-4">Test Environment</h3>
               <p className="text-sm text-gray-400 mb-8">Drop your thumbnail below to inject it directly into a simulated 1080p desktop feed.</p>
               
               <div 
                 className="w-full aspect-video border-2 border-dashed border-dark-border hover:border-yt-red transition-colors rounded-xl flex flex-col items-center justify-center cursor-pointer mb-6"
                 onClick={() => setUploadedImage("trigger")}
               >
                 {uploadedImage ? (
                   <div className="w-full h-full bg-gradient-to-tr from-yt-red to-purple-600 rounded-lg flex items-center justify-center">
                     <span className="font-heading text-white opacity-50 custom-shadow tracking-widest text-xl rotate-[-10deg]">YOUR DESIGN</span>
                   </div>
                 ) : (
                   <>
                     <Upload className="w-8 h-8 text-gray-500 mb-2" />
                     <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Click to Upload</span>
                   </>
                 )}
               </div>

               <div className="flex justify-between items-center text-xs text-gray-500">
                 <span>Contrast Check</span>
                 <span className={uploadedImage ? "text-green-500 font-bold" : ""}>{uploadedImage ? "Pass" : "Waiting"}</span>
               </div>
               <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                 <span>Visual Pop</span>
                 <span className={uploadedImage ? "text-green-500 font-bold" : ""}>{uploadedImage ? "High" : "Waiting"}</span>
               </div>
             </div>
          </div>

          {/* Feed Mockup */}
          <div className="w-full lg:w-2/3">
             <div className="bg-black border border-dark-border rounded-xl p-4 md:p-8 shadow-2xl">
                {/* Search / Nav */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-8 h-8 rounded-full bg-yt-red flex-shrink-0" />
                  <div className="w-full h-10 bg-[#121212] rounded-full border border-dark-border max-w-md ml-auto mr-auto hidden sm:block" />
                  <div className="flex gap-4 ml-auto">
                    <div className="w-8 h-8 rounded-full bg-dark-surface" />
                    <div className="w-8 h-8 rounded-full bg-dark-surface" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-8">
                  {feedItems.map((item) => (
                    <motion.div 
                      key={item.id} 
                      className={`cursor-pointer group flex flex-col gap-3 ${item.isCustom && uploadedImage ? "scale-[1.02] shadow-[0_0_30px_rgba(255,0,0,0.2)]" : ""}`}
                    >
                       <div className={`w-full aspect-video rounded-xl transition-transform ${item.isCustom ? (uploadedImage ? 'bg-gradient-to-tr from-yt-red to-purple-600 border border-white/20' : 'bg-dark-surface border border-dashed border-gray-600 flex items-center justify-center') : 'bg-[#222222]'}`}>
                          {item.isCustom && !uploadedImage && <span className="text-xs text-gray-500 font-bold">AWAITING UPLOAD</span>}
                          {item.isCustom && uploadedImage && <div className="w-full h-full flex items-center justify-center font-heading text-white opacity-50 rotate-[-5deg] tracking-widest">YOUR DESIGN</div>}
                       </div>
                       
                       <div className="flex gap-3 px-1">
                         <div className={`w-9 h-9 rounded-full flex-shrink-0 mt-1 ${item.isCustom ? 'bg-yt-red' : 'bg-[#333]'}`} />
                         <div>
                           <h4 className={`text-base font-medium line-clamp-2 leading-tight mb-1 ${item.isCustom ? 'text-white' : 'text-[#f1f1f1]'}`}>{item.title}</h4>
                           <p className="text-[#aaaaaa] text-sm break-keep">{item.channel}</p>
                           <p className="text-[#aaaaaa] text-sm break-keep">{item.views} • {item.time}</p>
                         </div>
                       </div>
                    </motion.div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
