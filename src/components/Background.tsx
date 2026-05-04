"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Background() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="fixed inset-0 z-[-2] bg-[#020617] overflow-hidden pointer-events-none">
      {/* Upper Star/Particle Field - Increased quantity and brightness */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            initial={{ 
              opacity: Math.random(),
              x: Math.random() * 100 + "%",
              y: Math.random() * 80 + "%",
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.3, 1],
            }}
            transition={{ 
              duration: Math.random() * 3 + 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-1.5 h-1.5 bg-cyan-300 rounded-full blur-[1px] shadow-[0_0_10px_rgba(6,182,212,0.8)]"
          />
        ))}
      </div>

      {/* 3D Perspective Grid Section - Brighter opacity */}
      <div className="absolute bottom-0 left-[-25%] right-[-25%] h-[70%] perspective-container overflow-hidden">
        <motion.div 
          animate={{
            backgroundPositionY: ["0px", "50px"],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 perspective-grid grid-bg opacity-60"
        />

        {/* Data Pulses (Circuit Lines) - More pulses and brighter */}
        {[...Array(15)].map((_, i) => (
          <DataPulse key={i} />
        ))}
      </div>

      {/* Vignette & Depth Overlays - Softened for brightness */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/40 via-transparent to-transparent opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(2,6,23,0.4)_100%)]" />
    </div>
  );
}

function DataPulse() {
  const [config, setConfig] = useState({
    left: "0%",
    width: "2px",
    duration: 3,
    delay: 0
  });

  useEffect(() => {
    setConfig({
      left: Math.random() * 100 + "%",
      width: Math.random() * 150 + 50 + "px",
      duration: Math.random() * 2 + 1.5,
      delay: Math.random() * 5
    });
  }, []);

  return (
    <motion.div
      initial={{ top: "0%", opacity: 0 }}
      animate={{ 
        top: ["0%", "100%"],
        opacity: [0, 1, 0]
      }}
      transition={{ 
        duration: config.duration, 
        repeat: Infinity, 
        ease: "linear",
        delay: config.delay
      }}
      className="absolute perspective-grid z-[1]"
      style={{ left: config.left }}
    >
      <div 
        className="h-1.5 bg-cyan-400 glow-cyan rounded-full shadow-[0_0_20px_rgba(6,182,212,1)]" 
        style={{ width: config.width }} 
      />
    </motion.div>
  );
}
