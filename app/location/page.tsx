"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Navigation, MessageCircle } from "lucide-react";

export default function LocationSection() {
  return (
    <section className="relative bg-[#0b0f14] text-white px-6 py-20 overflow-hidden">

      {/* -------- dotted world map background svg -------- */}

      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg
          viewBox="0 0 1200 600"
          className="w-full h-full"
          fill="none"
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="#9ca3af" />
            </pattern>
          </defs>
          <rect width="1200" height="600" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto">

        {/* -------- heading -------- */}

        <p className="text-orange-500 font-semibold mb-4">
          Our Location
        </p>

        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
          OUR FITNESS CENTER{" "}
          <span className="text-orange-500">LOCATION</span>
        </h2>

        <p className="text-zinc-400 max-w-3xl mb-12">
          Visit our premium training facility. Fully equipped, trainer-guided,
          and built for serious results.
        </p>

        {/* -------- layout -------- */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* ================= LEFT INFO CARD ================= */}

          <div className="bg-[#121820]/95 backdrop-blur border border-zinc-800 rounded-2xl p-8 space-y-7 shadow-2xl shadow-black/40">

            <h3 className="text-2xl font-bold">
              Main Training Center
            </h3>

            {/* address */}
            <div className="flex gap-4">
              <MapPin className="text-orange-500 mt-1" size={20} />
              <div>
                <p className="font-semibold mb-1">Address</p>
                <p className="text-zinc-400">
                  2nd Floor, Raisen Rd, Punjabi Bagh,<br/> Bijli Colony, Govindpura, Bhopal<br/> Madhya Pradesh 462023
                </p>
              </div>
            </div>

            {/* phone */}
            <div className="flex gap-4">
              <Phone className="text-orange-500 mt-1" size={20} />
              <div>
                <p className="font-semibold mb-1">Contact</p>
                <p className="text-zinc-400">+91 9300057368 </p>
              </div>
            </div>

            {/* hours */}
            <div className="border border-zinc-800 rounded-xl p-5 bg-zinc-900/60">
              <p className="font-semibold mb-3">Hours of Operation</p>
              <div className="text-sm text-zinc-400 space-y-1">
                <p>Mon – Sat: 5:30 AM – 10:30 PM</p>
                <p>Sunday: 7:00 AM – 6:00 PM</p>
                <p>Personal Training: By Appointment</p>
              </div>
            </div>

            {/* buttons */}
            <div className="flex flex-wrap gap-4 pt-2">

              {/* directions */}
              <a
                href="https://www.google.com/maps/dir//Amrit+Commercial+Centre,+Raisen+Rd,+Punjabi+Bagh,+Bijli+Colony,+Govindpura,+Bhopal,+Madhya+Pradesh+462023/@23.2535478,77.4361287,20z/data=!4m8!4m7!1m0!1m5!1m1!1s0x397c42778bf0805f:0x926555d12a61661c!2m2!1d77.4361287!2d23.2535478?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoKLDEwMDc5MjA2OUgBUAM%3D"
                target="_blank"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 text-black font-semibold hover:bg-orange-600 transition"
              >
                <Navigation size={18} />
                Get Directions
              </a>

              {/* whatsapp */}
              <a
                href="https://wa.me/919300057368"
                target="_blank"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700 transition font-semibold"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>

            </div>
          </div>
 

          <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl shadow-black/50">
 
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d229.10710243054362!2d77.43594935573346!3d23.25350540120506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42778bf0805f%3A0x926555d12a61661c!2sAmrit%20Commercial%20Centre%2C%20Raisen%20Rd%2C%20Punjabi%20Bagh%2C%20Bijli%20Colony%2C%20Govindpura%2C%20Bhopal%2C%20Madhya%20Pradesh%20462023!5e0!3m2!1sen!2sin!4v1770126216800!5m2!1sen!2sin" width="600"
              className="w-full h-[460px]"
              loading="lazy"
            />         

          </div>

        </div>
      </div>
    </section>
  );
}
