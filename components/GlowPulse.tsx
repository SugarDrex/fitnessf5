"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const items = [
  "Personal Training",
  "HIIT + Strength",
  "Transformation Coaching",
  "Flexibility & Mobility",
  "Endurance Conditioning",
];

export default function GlowPulseGemini() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex bg-black gap-4 md:gap-6 justify-center flex-wrap py-10">
      {items.map((item, i) => {
        const isActive = i === active;

        return (
          <motion.div
            key={item}
            animate={{
              opacity: isActive ? 1 : 0.45,
              scale: isActive ? 1.06 : 0.94,
              background:
                isActive
                  ? "linear-gradient(135deg, rgba(0,255,255,0.25) 0%, rgba(150,80,255,0.25) 100%)"
                  : "rgba(15,15,15,0.7)",
              boxShadow: isActive
                ? "0 0 35px rgba(0,255,255,0.5), 0 0 90px rgba(150,80,255,0.4)"
                : "0 0 0 rgba(0,0,0,0)",
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="
              px-8 py-6 rounded-2xl border border-white/10 
              min-w-[280px] text-center text-lg 
              text-white font-medium 
              backdrop-blur-xl
              transition-all
            "
          >
            {item}
          </motion.div>
        );
      })}
    </div>
  );
}
