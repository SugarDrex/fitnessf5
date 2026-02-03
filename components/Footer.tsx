"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function WaveFooter() {
  return (
    <footer className="relative overflow-hidden   text-white">
     
      <div className="absolute inset-0 opacity-60">
        <svg
          viewBox="0 0 1200 400"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveFade" x1="0" x2="1">
              <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
            </linearGradient>
          </defs>

          <motion.path
            d="M0,200 C300,120 600,280 1200,160"
            stroke="url(#waveFade)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />

          <motion.path
            d="M0,240 C280,180 620,320 1200,200"
            stroke="url(#waveFade)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
              delay: 1,
            }}
          />
        </svg>
      </div>
      <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-wide"
        >
          READY TO GROW?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-zinc-400 max-w-3xl mx-auto leading-relaxed"
        >
          Take the first step toward a stronger, healthier you by claiming your
          free one-week membership at Fitness F5 . Experience our state-of-the-art
          facilities, join our energizing classes, and see why Fitness F5 is the
          perfect place to reach your fitness goals.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-10 inline-flex items-center gap-2 bg-orange-500 text-black px-7 py-3 rounded-xl font-semibold shadow-lg shadow-orange-500/20"
        >
          Get free trial
          <ArrowUpRight size={18} />
        </motion.button>
 
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-zinc-500"
        >
 
          <div className="flex items-center gap-2 font-semibold text-zinc-300">
            <span className="text-orange-500">⚡</span> Fitness F5 
          </div>
 
          <div className="flex gap-6">
            <a className="hover:text-white transition">Services</a>
            <a className="hover:text-white transition">Project</a>
            <a className="hover:text-white transition">About Us</a>
          </div>

          {/* Contact */}
          <div className="flex items-center gap-4">
            <span>hello@ffl.com</span>
            <button className="flex items-center gap-1 border border-zinc-700 px-3 py-1.5 rounded-lg hover:border-zinc-500 hover:text-white transition">
              Contact Us
              <ArrowUpRight size={14} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* AMOLED depth glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
    </footer>
  );
}
