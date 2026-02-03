"use client"
 
import { motion } from "framer-motion"
import Image from "next/image"

export default function LuxHero() {
  return (
    <section className="relative py-10 rounded-br-4xl w-full  bg-gradient-to-br from-black via-zinc-900 to-purple-950 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-40 blur-3xl bg-[radial-gradient(circle_at_30%_20%,#c9a227,transparent_40%),radial-gradient(circle_at_80%_70%,#7c3aed,transparent_40%)]" />
      <div className="relative max-w-7xl mx-auto px-6 pt-10 pb-1"> 
        <div className="grid md:grid-cols-2 gap-12 items-center sm:ml-10 ml-2">
 
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight">
              Elevate Your
              <span className="block bg-gradient-to-r from-yellow-400 to-amber-200 bg-clip-text text-transparent drop-shadow-lg">
                Power & Prestige
              </span>
            </h1>
            <p className="mt-6 text-zinc-400 max-w-lg text-base sm:text-lg">  
              Elite performance training crafted for those who demand strength,
              endurance, and luxury-level fitness experience.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-8">

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-500 to-amber-400 text-black font-semibold px-8 py-4 rounded-full shadow-[0_0_30px_rgba(234,179,8,0.5)] w-full sm:w-auto"
              >
                Join Now →
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                className="flex items-center gap-3 text-zinc-200 hover:text-yellow-400 transition"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-xl">
                  ▶
                </div>
                Watch Video
              </motion.button>
            </div>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 border-2 border-black"
                    />
                  ))}
                </div>

                <div className="text-yellow-400 text-sm">
                  ★★★★★
                  <span className="text-zinc-400 ml-2">2.4k elite members</span>
                </div>
              </div>
            </motion.div> 
            <div className="flex flex-wrap gap-3 mt-8 text-sm">
              {[
                "Private Coaching",
                "Strength",
                "Elite Classes",
                "Recovery",
                "Performance Gear",
                "Functional Training"
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/5 text-yellow-300 shadow-md"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div> 
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="relative hidden md:flex items-center justify-center right-20"
          >     
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ mixBlendMode: "screen" }}
              className="relative drop-shadow-[0_50px_120px_rgba(0,0,0,0.95)] left-26  "
            >
              <Image
                src="/dd.png"
                alt="Luxury Athlete"
                width={700}
                height={900}
                priority
                className="object-contain  "
              />
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}
