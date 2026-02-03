"use client";

import { motion, Variants } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";

/* ---------------- TYPES ---------------- */

type Plan = {
  name: string;
  price: number;
  desc: string;
  features: string[];
  highlight?: boolean;
};

/* ---------------- DATA ---------------- */

const plans: Plan[] = [
  {
    name: "Basic",
    price: 25,
    desc: "Essential package for regular workouts.",
    features: [
      "Unlimited access to the gym",
      "1 free group class per month",
      "Free access to relaxation areas",
    ],
  },
  {
    name: "Standard",
    price: 35,
    desc: "Extended package for comprehensive training.",
    highlight: true,
    features: [
      "Unlimited access to the gym",
      "3 free group classes per month",
      "Free access to relaxation areas and sauna",
    ],
  },
  {
    name: "Premium",
    price: 45,
    desc: "Deluxe package with maximum benefits.",
    features: [
      "Unlimited access to the gym",
      "Unlimited group classes",
      "2 personal training sessions per month",
      "Free access to relaxation, sauna, and pool",
    ],
  },
];

/* ---------------- ANIMATION VARIANTS (TS SAFE) ---------------- */

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1], // cubic bezier (TS safe)
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ---------------- COMPONENT ---------------- */

export default function PricingSection() {
  return (
    <section className="bg-[#0b0f14] text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">

        {/* ---------- heading render animation ---------- */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-orange-500 font-semibold mb-4"
        >
          Subscriptions
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold mb-14"
        >
          FLEXIBLE <span className="text-orange-500">PLANS</span> FOR EVERY GOAL
        </motion.h2>

        {/* ---------- cards ---------- */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {plans.map((plan, i) => {
            const highlight = plan.highlight;

            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative rounded-2xl p-8 border transition
                  ${
                    highlight
                      ? "bg-gradient-to-b from-orange-600/30 to-orange-500/10 border-orange-500/40 shadow-xl shadow-orange-500/20"
                      : "bg-[#121820] border-zinc-800"
                  }`}
              >
                {/* title */}

                <motion.h3
                  variants={itemVariants}
                  className="text-2xl font-semibold mb-6"
                >
                  {plan.name}
                </motion.h3>

                {/* price */}

                <motion.div variants={itemVariants} className="mb-3">
                  <span className="text-3xl font-bold">
                    ${plan.price}
                  </span>
                  <span className="text-zinc-400 text-sm ml-1">
                    /monthly
                  </span>
                </motion.div>

                <motion.p
                  variants={itemVariants}
                  className="text-zinc-400 text-sm mb-8"
                >
                  {plan.desc}
                </motion.p>

                {/* features */}

                <motion.p
                  variants={itemVariants}
                  className="text-xs tracking-widest text-zinc-500 mb-4"
                >
                  WHAT YOU GET
                </motion.p>

                <ul className="space-y-3 mb-10">
                  {plan.features.map((f, idx) => (
                    <motion.li
                      key={idx}
                      variants={itemVariants}
                      className="flex gap-3 text-sm text-zinc-300"
                    >
                      <Check size={18} className="text-green-500 mt-0.5" />
                      {f}
                    </motion.li>
                  ))}
                </ul>

                {/* button */}

                <motion.button
                  variants={itemVariants}
                  whileTap={{ scale: 0.96 }}
                  className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition
                    ${
                      highlight
                        ? "bg-orange-500 hover:bg-orange-600 text-black shadow-lg shadow-orange-500/30"
                        : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                    }`}
                >
                  Get started
                  <ArrowUpRight size={16} />
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
