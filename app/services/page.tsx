"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

type Service = {
  title: string;
  img: string;
};

const services: Service[] = [
  { title: "1-on-1 Personal Training", img: "/f5/fitnessf5-personal.png" },
  { title: "Group Fitness Classes", img: "/f5/group-fitness.png" },
  { title: "Dance Fitness Sessions", img: "/services/dance-classes.jpg" },
  { title: "Yoga & Mindfulness Training", img: "/services/yoga-classes.jpg" },
  { title: "High-Energy Zumba Workouts", img: "/services/zumba-classes.jpg" },
  { title: "Aerobic Conditioning Programs", img: "/services/aerobic-classes.jpg" },
  { title: "Certified Personal Gym Trainers", img: "/services/personal-gym-trainers.jpg" },
  { title: "Women’s Pilates Studio", img: "/services/women-pilates.jpg" },
  { title: "Recovery & Rehabilitation Programs", img: "/services/recovery.jpg" },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // 🔹 NEW — api image map (title → url)
  const [apiImages, setApiImages] = useState<Record<string, string>>({});

  // ---------- fetch api images ----------
  useEffect(() => {
    fetch("/api/img")
      .then((r) => r.json())
      .then((data) => {
        const map: Record<string, string> = {};
        data.services?.forEach((s: any) => {
          if (s.image) map[s.title] = s.image;
        });
        setApiImages(map);
      })
      .catch(() => {});
  }, []);

  // center-mode sizing
  const GAP = 24;
  const [cardPx, setCardPx] = useState(420);
  const [isMobile, setIsMobile] = useState(false);

  // ---------- responsive sizing ----------
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;

      if (w < 640) {
        setIsMobile(true);
        setCardPx(w * 0.82);
      } else if (w < 1024) {
        setIsMobile(false);
        setCardPx(w * 0.55);
      } else {
        setIsMobile(false);
        setCardPx(w * 0.34);
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // ---------- autoplay ----------
  useEffect(() => {
    if (paused || isMobile) return;

    const id = setInterval(() => {
      setIndex((p) => (p + 1) % services.length);
    }, 3200);

    return () => clearInterval(id);
  }, [paused, isMobile]);

  const next = () => setIndex((p) => (p + 1) % services.length);
  const prev = () =>
    setIndex((p) => (p - 1 + services.length) % services.length);

  // ---------- scroll animation ----------
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1.04]);

  // ---------- center offset ----------
  const trackOffset =
    index * (cardPx + GAP) -
    (typeof window !== "undefined"
      ? window.innerWidth / 2 - cardPx / 2
      : 0);

  return (
    <section
      ref={ref}
      className="relative bg-zinc-900 text-white px-4 sm:px-6 overflow-hidden"
    >
      <motion.div style={{ y, opacity, scale }} className="max-w-7xl mx-auto">
        <p className="text-orange-500 font-semibold mb-4">Our Services</p>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight max-w-6xl">
          UNLEASH YOUR POTENTIAL:
          <br />
          <span className="text-orange-500 glow-text">
            PREMIUM FITNESS SERVICES
          </span>{" "}
          TAILORED FOR YOU
        </h2>

        <p className="text-zinc-400 max-w-3xl mt-6">
          From one-on-one coaching to high-energy group sessions and recovery
          training — we provide everything you need to succeed.
        </p>

        {/* controls */}
        <div className="flex justify-between items-center mt-10 mb-6">
          <div className="text-zinc-500 text-sm">
            {index + 1} / {services.length}
          </div>

          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              onClick={next}
              className="w-10 h-10 rounded-lg bg-orange-500 text-black flex items-center justify-center"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* progress bar */}
        <div className="h-[2px] w-full bg-zinc-800 mb-8 overflow-hidden">
          <motion.div
            key={index}
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 3.2, ease: "linear" }}
            className="h-full bg-orange-500"
          />
        </div>

        {/* carousel */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <motion.div
            className="flex gap-6"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, info) => {
              const threshold = isMobile ? 40 : 80;
              if (info.offset.x < -threshold) next();
              if (info.offset.x > threshold) prev();
            }}
            animate={{ x: -trackOffset }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
          >
            {services.map((s, i) => {
              const isCenter = i === index;

              return (
                <motion.div
                  key={i}
                  style={{ minWidth: cardPx }}
                  animate={{
                    scale: isCenter ? 1 : 0.9,
                    opacity: isCenter ? 1 : 0.6,
                    y: isCenter ? 0 : 20,
                  }}
                  className="group"
                >
                  <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/50">
                    {/* 🔹 ONLY CHANGE HERE */}
                    <img
                      src={apiImages[s.title] || s.img}
                      alt={s.title}
                      className="w-full h-[320px] sm:h-[380px] md:h-[440px] object-cover group-hover:scale-110 transition duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 flex justify-between items-center">
                        <h3 className="text-lg sm:text-xl font-semibold">
                          {s.title}
                        </h3>

                        <div className="w-11 h-11 rounded-xl bg-orange-500 text-black flex items-center justify-center">
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>

      <style jsx>{`
        .glow-text {
          text-shadow: 0 0 18px rgba(255, 115, 0, 0.75);
        }
      `}</style>
    </section>
  );
}
