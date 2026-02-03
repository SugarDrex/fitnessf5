"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BiSolidGridAlt } from "react-icons/bi";
import { BsFillBackspaceReverseFill } from "react-icons/bs";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import GymSubscriptionModal from "@/components/ContactForm";



const desktopLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Why Choose", href: "#why" },
    { name: "Pricing", href: "#pricing" },
    { name: "Location", href: "#location" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrollPosition, setScrollPosition] = useState(0);
    const [scrolled, setScrolled] = useState(false)
    const toggleNav = () => setIsOpen((prev) => !prev);
    const handleRedirect = () => setIsOpen(false);
    const [open, setOpen] = useState(false);


    useEffect(() => {
        const handleScroll = () => setScrollPosition(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);


    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)  
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <div
            className={`w-full fixed top-0 py-4 z-50 transition-all ${scrollPosition > 0 ? " " : " "}
            bg-zink-900`}>
            <nav className={`mx-auto flex items-center justify-between px-4 fixed top-0 left-0 w-full transition-colors duration-300
        ${scrolled ? "bg-zinc-900  " : "bg-transparent"}`}>
                <a href="#hero" className="flex items-center gap-2">
                    <Image
                        src="/f5/f5logo.png"
                        alt="Fitness F5 Logo"
                        width={70}
                        height={70} 
                        className="rounded-full z-3"
                    />
                    <span className="block text-amber-300 text-sm font-semibold hover:text-yellow-400 tracking-wide">
                        <LayoutTextFlip
                            text="Fitness F5"
                            words={["Gym", "Zumba", "Pilates", "Aerobics"]}
                        />
                    </span>
                </a>
                <ul className="hidden md:flex items-center gap-10 text-white">
                    {desktopLinks.map((item, idx) => (
                        <li key={idx}>
                            <a
                                href={item.href}
                                className="hover:text-yellow-400 transition font-medium"
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}

                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            setOpen(true);
                        }}
                        className="bg-yellow-400 text-black px-5 py-2 rounded-sm font-medium hover:bg-yellow-300 transition cursor-pointer"
                    >
                        Book Free Trial
                    </a>

                    {/* MODAL */}
                    <GymSubscriptionModal
                        open={open}
                        onClose={() => setOpen(false)}
                        
                    />
                </ul>
                <button
                    onClick={toggleNav}
                    className="md:hidden text-3xl text-white active:scale-95"
                >
                    <BiSolidGridAlt />
                </button>
                <div
                    className={`fixed top-0 right-0 h-screen w-[80%] bg-white text-zinc-900 shadow-lg transition-all duration-300 z-40 ${isOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    <button
                        onClick={toggleNav}
                        className="text-3xl absolute right-4 top-4"
                    >
                        <BsFillBackspaceReverseFill />
                    </button>


                    <ul className="flex flex-col items-center justify-center h-full gap-8 text-xl font-semibold">
                        <a
                            href="#hero"
                            onClick={handleRedirect}
                            className="flex items-center gap-3 px-6 py-3 rounded-full shadow-md hover:shadow-xl transition"
                        >
                            <Image
                                src="/f5/f5logo.png"
                                alt="Fitness F5 Logo"
                                width={70}
                                height={70}
                                className="rounded-full animate-wave"
                            />

                            <span className="text-black text-xl font-semibold tracking-wide hover:text-yellow-500 transition">
                                Fitness F5
                            </span>
                        </a>{desktopLinks.map((item, idx) => (
                            <li key={idx}>
                                <a
                                    href={item.href}
                                    onClick={handleRedirect}
                                    className="hover:text-yellow-600"
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}

                       
                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            setOpen(true);
                            handleRedirect;
                        }}
                        className="bg-yellow-400 text-black px-5 py-2 rounded-sm font-medium hover:bg-yellow-300 transition cursor-pointer"
                    >
                        Book Free Trial
                    </a>

           
                    <GymSubscriptionModal
                        open={open}
                        onClose={() => setOpen(false)}
                       
                    />
                    </ul>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
