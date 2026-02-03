"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";

type GymSubscriptionModalProps = {
  open: boolean;
  onClose: () => void;
};

const ALL_PLANS = [
  "Cardio + Gym",
  "Gym Only",
  "Zumba",
  "Aerobics",
  "Pilates",
  "Personal Training",
  "Weight Gain",
  "Weight Loss",
  "Yoga",
];

const WHATSAPP_NUMBER = "919340391241";

export default function GymSubscriptionModal({
  open,
  onClose,
}: GymSubscriptionModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [selectedPlans, setSelectedPlans] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    plans?: string;
  }>({});

  const togglePlan = (plan: string) => {
    setSelectedPlans((prev) =>
      prev.includes(plan) ? prev.filter((p) => p !== plan) : [...prev, plan]
    );
  };

  const removePlan = (plan: string) => {
    setSelectedPlans((prev) => prev.filter((p) => p !== plan));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Name is required";
    if (!/^[0-9]{10,15}$/.test(contact))
      e.contact = "Enter valid contact number";
    if (selectedPlans.length === 0)
      e.plans = "Select at least one plan";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;

    setLoading(true);
 
    await new Promise((r) => setTimeout(r, 1200));

    const message = `New Gym Subscription Lead

Name: ${name}
Contact: ${contact}
Plans: ${selectedPlans.join(", ")}
Sent from Website`;

    const url =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank");

    setLoading(false);
    onClose();
    setName("");
    setContact("");
    setSelectedPlans([]);
    setErrors({});
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ y: 60, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="relative bg-zinc-900 rounded-2xl p-6 w-full max-w-xl text-white border border-zinc-800 overflow-hidden"
          >
        
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <svg viewBox="0 0 600 600" className="w-full h-full">
                <path
                  d="M0 300 Q150 200 300 300 T600 300 V600 H0 Z"
                  fill="white"
                />
              </svg>
            </div>

            <div className="relative z-10">
              {/* Header */}
              <div className="flex justify-between mb-4">
                <h2 className="text-xl font-bold">
                  Gym Subscription
                </h2>
                <button
                  onClick={onClose}
                  className="cursor-pointer hover:text-red-400 transition"
                >
                  <X />
                </button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-white transition"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Contact */}
                <div>
                  <input
                    value={contact}
                    onChange={(e) =>
                      setContact(
                        e.target.value.replace(/\D/g, "")
                      )
                    }
                    placeholder="Contact Number"
                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-white transition"
                  />
                  {errors.contact && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.contact}
                    </p>
                  )}
                </div>

                {/* Selected chips */}
                <div className="min-h-[44px] flex flex-wrap gap-2 p-2 rounded-lg bg-black border border-zinc-800">
                  {selectedPlans.length === 0 && (
                    <span className="text-zinc-500 text-sm px-2 py-1">
                      Select plans below…
                    </span>
                  )}

                  <AnimatePresence>
                    {selectedPlans.map((plan) => (
                      <motion.span
                        key={plan}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0 }}
                        className="flex items-center gap-2 bg-white text-black px-3 py-1 rounded-full text-sm"
                      >
                        {plan}
                        <button
                          onClick={() =>
                            removePlan(plan)
                          }
                          className="cursor-pointer"
                        >
                          <X size={14} />
                        </button>
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>

                {errors.plans && (
                  <p className="text-red-400 text-sm">
                    {errors.plans}
                  </p>
                )}

                {/* Plan picker */}
                <div className="flex flex-wrap gap-2">
                  {ALL_PLANS.map((plan) => {
                    const active =
                      selectedPlans.includes(plan);
                    return (
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        key={plan}
                        onClick={() =>
                          togglePlan(plan)
                        }
                        className={`cursor-pointer px-3 py-2 rounded-full border text-sm transition
                        ${
                          active
                            ? "bg-white text-black border-white"
                            : "bg-zinc-800 border-zinc-700 hover:bg-zinc-700"
                        }`}
                      >
                        {plan}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Submit */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={submit}
                  disabled={loading}
                  className="cursor-pointer w-full mt-3 bg-white text-black py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  {loading && (
                    <Loader2
                      className="animate-spin"
                      size={18}
                    />
                  )}
                  {loading
                    ? "Submitting..."
                    : "Submit Subscription"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
