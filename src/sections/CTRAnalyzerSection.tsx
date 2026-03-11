"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, CheckCircle, Loader2 } from "lucide-react";

interface ScoreProps {
  label: string;
  score: number;
  color: string;
  delay: number;
}

function ScoreBar({ label, score, color, delay }: ScoreProps) {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-white font-medium">{label}</span>
        <span className="text-gray-400">{score}/100</span>
      </div>
      <div className="h-2 w-full bg-dark-surface rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.5, delay, ease: "easeOut" }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
    </div>
  );
}

export default function CTRAnalyzerSection() {
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(false);

  const handleUpload = () => {
    setAnalyzing(true);
    setResults(false);
    
    // Simulate API calculation time
    setTimeout(() => {
      setAnalyzing(false);
      setResults(true);
    }, 2500);
  };

  return (
    <section className="w-full py-24 bg-dark-surface border-y border-dark-border">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading text-white mb-4"
          >
            THUMBNAIL CLICK POTENTIAL <span className="text-yt-red">ANALYZER</span>
          </motion.h2>
          <p className="text-gray-400 text-lg">Test your current thumbnail's theoretical performance.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center bg-black/40 p-8 rounded-3xl border border-dark-border shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          
          {/* Mockup Upload Area */}
          <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-dark-border rounded-2xl hover:border-yt-red/50 hover:bg-yt-red/5 transition-all cursor-pointer group" onClick={!analyzing ? handleUpload : undefined}>
            {analyzing ? (
              <div className="flex flex-col items-center text-yt-red">
                <Loader2 className="w-16 h-16 animate-spin mb-4" />
                <p className="font-bold tracking-widest text-sm text-gray-300 uppercase animate-pulse">Running Vision AI Models...</p>
              </div>
            ) : results ? (
              <div className="flex flex-col items-center text-green-500">
                <CheckCircle className="w-16 h-16 mb-4" />
                <p className="font-bold tracking-widest text-sm text-white uppercase">Analysis Complete</p>
                <button onClick={(e) => { e.stopPropagation(); setResults(false); }} className="mt-4 text-xs text-gray-500 hover:text-white underline">Analyze Another</button>
              </div>
            ) : (
              <div className="flex flex-col items-center text-gray-500 group-hover:text-yt-red transition-colors">
                <Upload className="w-16 h-16 mb-4" />
                <p className="font-bold tracking-widest text-sm mb-2 uppercase">Drag & Drop Thumbnail Image</p>
                <p className="text-xs text-gray-600">Supports JPG, PNG (Max 5MB)</p>
                <button className="mt-6 px-6 py-2 bg-dark-surface text-white rounded hover:bg-yt-red hover:border-transparent border border-dark-border transition-all text-sm">
                  Simulate Upload
                </button>
              </div>
            )}
          </div>

          {/* Results Area */}
          <div className="bg-black p-8 rounded-2xl border border-dark-border relative overflow-hidden min-h-[400px]">
            {!results && !analyzing && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-center px-8">
                <p>Upload a thumbnail to see its psychological breakdown and AI-predicted CTR score.</p>
              </div>
            )}

            {analyzing && (
              <div className="absolute inset-0 flex flex-col items-start justify-center px-12 text-gray-500 space-y-4">
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-yt-red animate-ping" /> Scanning faces...</motion.div>
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-yt-yellow animate-ping" /> Calculating luminance contrast...</motion.div>
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" /> Evaluating visual center...</motion.div>
              </div>
            )}

            {results && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-dark-border pb-4">Performance Prediction</h3>
                
                <ScoreBar label="Emotion Intensity" score={85} color="bg-yt-red" delay={0.2} />
                <ScoreBar label="Curiosity Gap" score={92} color="bg-purple-500" delay={0.4} />
                <ScoreBar label="Visual Contrast" score={78} color="bg-yt-yellow" delay={0.6} />
                <ScoreBar label="Mobile Readability" score={96} color="bg-green-500" delay={0.8} />
                
                <div className="mt-8 p-4 bg-yt-red/10 border border-yt-red/30 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yt-red/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
                  <p className="text-xs text-yt-red uppercase font-bold tracking-widest mb-1">Overall Click Potential</p>
                  <motion.p 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.2, type: "spring" }}
                    className="text-4xl font-heading text-white"
                  >
                    EXCELLENT <span className="text-gray-500 text-lg ml-2">(Est. 8-12% CTR)</span>
                  </motion.p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
