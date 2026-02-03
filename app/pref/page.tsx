"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

/* ---------------- TYPES ---------------- */

type Item = {
  title: string;
  content: string;
};

/* ---------------- DATA ---------------- */

const items: Item[] = [
  {
    title: "State-of-the-Art Equipment",
    content:
      "Train with modern, performance-grade machines and advanced strength systems built for safe and efficient workouts.",
  },
  {
    title: "Expert Trainers",
    content:
      "Our certified trainers guide you every step of the way with personalized workout plans and expert coaching. With years of experience, they ensure your training is safe, effective, and results-driven.",
  },
  {
    title: "Gym Machinery & Equipment",
    content:
      "Full range of premium machines including racks, cables, plate-loaded stations, cardio zones, and functional rigs.",
  },
  {
    title: "Time Availability",
    content:
      "Mon–Sat: 5:30 AM – 10:30 PM\nSunday: 7:00 AM – 6:00 PM\nPersonal training by appointment.",
  },
  {
    title: "Wide Range of Classes",
    content:
      "Strength, yoga, zumba, dance fitness, pilates, aerobics and recovery programs available.",
  },
  {
    title: "Welcoming Community",
    content:
      "Supportive and motivating environment that helps members stay consistent.",
  },
];

/* ---------------- ANIMATION VARIANTS (TS SAFE) ---------------- */

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ---------------- COMPONENT ---------------- */

export default function WhyChooseSection() {
  const [open, setOpen] = useState(1);

  return (
    <section className="bg-[#0b0f14] text-white px-6 py-20">
      <div className="max-w-7xl mx-auto">

        {/* ---------- heading animations ---------- */}

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-orange-500 text-sm font-semibold mb-4"
        >
          Preferences
        </motion.p>

        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-4xl md:text-5xl font-extrabold leading-tight mb-12"
        >
          WHY CHOOSE US FOR YOUR{" "}
          <span className="text-orange-500">FITNESS</span>
          <br />
          JOURNEY?
        </motion.h2>

        {/* ---------- layout ---------- */}

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT IMAGE — cinematic entrance */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800"
          >
            <motion.img
              src="/f5/fitnessf5-personal.png"
              alt="training"
              className="w-full h-[420px] md:h-[520px] object-cover"
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1.2 }}
            />
          </motion.div>

          {/* RIGHT ACCORDION — stagger reveal */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-5"
          >
            {items.map((item, i) => {
              const active = open === i;

              return (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ y: -3 }}
                  className="bg-[#121820] border border-zinc-800 rounded-xl overflow-hidden"
                >
                  {/* header */}

                  <button
                    onClick={() => setOpen(active ? -1 : i)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left"
                  >
                    <span
                      className={`text-lg font-semibold transition ${
                        active ? "text-orange-500" : "text-zinc-200"
                      }`}
                    >
                      {item.title}
                    </span>

                    <motion.div
                      animate={{ rotate: active ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {active ? (
                        <ArrowUpRight
                          className="text-orange-500"
                          size={18}
                        />
                      ) : (
                        <ArrowDownRight
                          className="text-zinc-400"
                          size={18}
                        />
                      )}
                    </motion.div>
                  </button>

                  {/* body expand animation */}

                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="px-6 pb-6 text-zinc-400 text-sm leading-relaxed whitespace-pre-line"
                      >
                        {item.content}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
