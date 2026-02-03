"use client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { useEffect, useState } from "react"

export default function AboutSection() {
    const ref = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    // ✅ videos now from API
    const [videos, setVideos] = useState<string[]>([]);
    const [index, setIndex] = useState(0)

    // ✅ fetch videos from API
    useEffect(() => {
        fetch("/api/gym")
            .then(res => res.json())
            .then(data => setVideos(data.videos || []))
            .catch(() => setVideos([]));
    }, []);

    useEffect(() => {
        if (!videos.length) return;
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % videos.length)
        }, 6000)

        return () => clearInterval(interval)
    }, [videos])

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
 
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.5;  
        }
    }, [index]);

    const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 0.9]);
    const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);

    return (
        <section
            ref={ref}
            className="relative -mt-10 bg-zinc-900 text-white px-10 sm:px-15 overflow-hidden"
        >           
            <motion.div
                style={{ y, opacity, scale }}
                className="relative max-w-7xl mx-auto"
            >
               
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-orange-500 font-semibold tracking-wide mb-3"
                >
                    About Us
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl font-extrabold leading-tight"
                >
                    YOUR <span className="text-orange-500 glow-text">FITNESS</span>{" "}
                    JOURNEY STARTS HERE
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-zinc-400 max-w-3xl mt-6"
                >
                    At Fitness F5 Gym, we help you unlock your full fitness potential
                    with expert trainers, structured programs and premium equipment.
                    Whether your goal is weight gain, weight loss, or performance —
                    we build a plan around YOU.
                </motion.p>

                {/* Features Text */}
                <div className="grid md:grid-cols-2 gap-6 mt-8 text-zinc-300">
                    <ul className="space-y-2">
                        <li>• 11 Years in Business</li>
                        <li>• Unisex Gym</li>
                        <li>• Your Own Trainer</li>
                        <li>• Weight Gain / Loss Program</li>
                    </ul>

                    <ul className="space-y-2">
                        <li>• Zumba</li>
                        <li>• Pilates</li>
                        <li>• Aerobics</li>
                        <li>• Personal Coaching</li>
                    </ul>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
                    {[
                        ["11+", "Years"],
                        ["27K+", "Members"],
                        ["60+", "Weekly Classes"],
                        ["117+", "Expert Trainers"],
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.05 }}
                            className="bg-zinc-900/70 backdrop-blur border border-zinc-800 rounded-xl p-6 shadow-lg shadow-orange-500/10"
                        >
                            <p className="text-3xl font-bold text-orange-500">
                                {item[0]}
                            </p>
                            <p className="text-zinc-400 text-sm">{item[1]}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Video */}
                <motion.div
                    className="relative mt-16 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl shadow-orange-500/20 h-[420px]"
                >
                    <AnimatePresence mode="wait">
                        {videos.length > 0 && (
                            <motion.video
                                key={videos[index]}
                                src={videos[index]}
                                ref={videoRef}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>

            <style jsx>{`
                .glow-text {
                    text-shadow: 0 0 12px rgba(255, 115, 0, 0.6);
                }
            `}</style>
        </section>
    );
}
