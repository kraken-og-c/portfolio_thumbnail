"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    creator: "TechPulse",
    subs: "2.4M Subs",
    quote: "Switching to these engineered thumbnails changed our channel trajectory. Our baseline CTR went from 4.5% to a solid 8.2% overnight. The algorithm loves us again.",
    avatarBg: "bg-blue-600"
  },
  {
    id: 2,
    creator: "Finance Flow",
    subs: "890K Subs",
    quote: "I thought my videos were just bad. Turns out, nobody was clicking. The psychological iteration process implemented here single-handedly saved my retention graphs.",
    avatarBg: "bg-green-600"
  },
  {
    id: 3,
    creator: "Gaming Hero",
    subs: "5.1M Subs",
    quote: "Unmatched understanding of the 12-24yr old demographic. The contrast and emotion triggers used are absolutely aggressive, and it brings in millions of views.",
    avatarBg: "bg-purple-600"
  }
];

export default function TestimonialSection() {
  return (
    <section className="w-full py-24 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-white mb-6 uppercase tracking-wide"
          >
            Backed By <span className="text-yt-red">Elite Creators</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative p-8 rounded-3xl bg-black border border-dark-border group hover:border-yt-red/30 transition-all shadow-lg"
            >
              <div className="absolute top-0 right-8 -translate-y-1/2">
                <span className="text-6xl text-yt-red/20 font-heading leading-none">"</span>
              </div>
              
              <div className="flex items-center gap-4 mb-6 relative">
                 <div className={`w-14 h-14 rounded-full ${test.avatarBg} flex items-center justify-center text-xl font-bold text-white shadow-[0_0_15px_currentColor] border-2 border-black group-hover:scale-110 transition-transform`}>
                    {test.creator[0]}
                 </div>
                 <div>
                    <h4 className="text-white font-bold">{test.creator}</h4>
                    <p className="text-xs text-yt-yellow font-medium uppercase tracking-wider">{test.subs}</p>
                 </div>
              </div>
              
              <p className="text-gray-300 italic leading-relaxed text-sm lg:text-base mb-4 relative z-10">"{test.quote}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
