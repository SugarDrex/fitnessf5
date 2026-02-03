"use client";

import GlowPulseGemini from "@/components/GlowPulse";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Variants } from "framer-motion";
const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};


 import Image from "next/image"

const services = [
  {
    title: "Personal Training",
    desc: "Elite personal gym training in Bhopal with certified coaches for muscle gain, fat loss and strength.",
    img: "/f5/f5one.gif",
    keywords: "personal trainer bhopal, best gym trainer near me",
  },
  {
    title: "HIIT & Strength",
    desc: "Advanced HIIT and strength workouts for rapid fat burn and athletic performance.",
    img: "/images/hiit.jpg",
    keywords: "hiit classes bhopal, strength training gym",
  },
  {
    title: "Body Transformation",
    desc: "Complete body transformation programs with diet, training and tracking.",
    img: "/images/transformation.jpg",
    keywords: "body transformation bhopal, weight loss program",
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18 } },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
}


export default function Gym() {
  const [videos, setVideos] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);


  useEffect(() => {
    fetch("/api/gym")
      .then(res => res.json())
      .then(data => setVideos(data.videos || []));
  }, []);


  useEffect(() => {
    if (videos.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex(i => (i + 1) % videos.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [videos]);

  const activeVideo = videos[currentIndex];

  return (
    <main className="text-white overflow-x-hidden">

      <section className="relative min-h-screen flex items-center justify-center px-6 text-center bg-black overflow-hidden">


        <div className="sr-only">
          gym, fitness, luxury gym, personal training, bodybuilding, strength
        </div>

        {activeVideo && (
          <video
            key={activeVideo}
            src={activeVideo}
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            className="absolute inset-1 w-full h-full object-cover z-0 opacity-100"
          />
        )}
        <div className="absolute inset-0 z-[2] bg-gradient-to-tr from-cyan-500/10 via-transparent to-emerald-500/10" />        <div className="relative z-10 flex flex-col items-center">
          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-6xl md:text-8xl font-semibold uppercase tracking-tight"
          >
            F5<span className="text-cyan-400">Fitness</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg text-gray-300"
          >
            Elite Coaching • Precision Training • Luxury Performance
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="
              mt-10 px-12 py-4 rounded-full
              bg-white/10 backdrop-blur-xl
              border border-white/20
              text-sm uppercase tracking-widest
              shadow-[0_0_45px_rgba(34,211,238,0.35)]
              hover:bg-white/20 transition-all
            "
          >
            Join the Experience
          </motion.button>
        </div>
      </section>
      <section className="py-10 flex flex-col items-center justify-center text-center bg-black">
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-semibold uppercase tracking-tight"
        >
          Enter the Performance Suite
        </motion.h3>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="
            mt-8 px-12 py-4 rounded-full
            bg-cyan-500/10 text-cyan-300
            border border-cyan-400/30
            backdrop-blur-xl
            hover:bg-cyan-400/20
            transition-all uppercase tracking-widest text-sm
          "
        >
          Book Private Trial
        </motion.button>
      </section>
         <section className="relative py-32 px-6 max-w-7xl mx-auto overflow-hidden bg-[#FAF9F6] text-[#1A1A1A]">

      {/* soft luxury glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#E6B8A2]/30 blur-[160px]"
        />
        <motion.div
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-400/20 blur-[180px]"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {/* Brand Heading */}
        <motion.h2
          variants={item}
          className="text-5xl md:text-6xl font-bold tracking-tight mb-6"
        >
          <span className="text-[#222]">F5</span>
          <span className="text-cyan-500">FITNESS</span>
        </motion.h2>

        <motion.p
          variants={item}
          className="max-w-2xl text-[#6B6B6B] mb-4 text-lg"
        >
          Elite Coaching • Precision Training • Luxury Performance
        </motion.p>

        <motion.p
          variants={item}
          className="max-w-xl text-[#8A8A8A] mb-20"
        >
          Premium transformation programs designed for strength, balance and
          aesthetic performance — crafted with discipline and delivered with care.
        </motion.p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={item}
              whileHover={{ y: -10, scale: 1.02 }}
              className="
                group relative p-10 rounded-[28px]
                bg-[#F3EFE8]
                border border-[#E6B8A2]/40
                shadow-[0_10px_40px_rgba(0,0,0,0.06)]
                overflow-hidden
              "
            >
              {/* live soft glow */}
              <motion.div
                animate={{ opacity: [0.15, 0.35, 0.15] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="
                  absolute -inset-10
                  bg-[#E6B8A2]/40 blur-3xl
                  group-hover:bg-cyan-400/30
                  transition
                "
              />

              {/* glass highlight */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/70 to-transparent opacity-60" />

              {/* index */}
              <div className="relative text-sm tracking-widest text-[#CFA18C] mb-4 font-mono">
                0{i + 1}
              </div>

              <h3 className="relative text-2xl font-semibold mb-3 text-[#222]">
                {s.title}
              </h3>

              <p className="relative text-[#6F6F6F] leading-relaxed mb-5">
                {s.desc}
              </p>

              <p className="sr-only">{s.keywords}</p>

              {/* brand underline */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: 100 }}
                className="h-[2px] bg-cyan-500"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div variants={item} className="mt-24">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(230,184,162,0.25)",
                "0 0 60px rgba(230,184,162,0.45)",
                "0 0 20px rgba(230,184,162,0.25)",
              ],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="
              px-12 py-5 rounded-full
              bg-gradient-to-r from-[#E6B8A2] to-[#CFA18C]
              text-black font-semibold tracking-wide
            "
          >
            Join The Experience
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
 
      <footer className="py-12 text-center text-gray-500 text-sm bg-black">
        © 2026 F5Fitness — Private Performance Lab
      </footer>
    </main>
  );
}
