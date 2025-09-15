import React from "react";
import { motion } from "framer-motion";
import HC from "../assets/h-c.png"
const HandmadeCrochet = () => {
  return (
    <section id="customize" 
      className="relative bg-gradient-to-r from-[#f8d0ac] to-[#F7C8D0] py-16 px-6 md:px-12 lg:px-24"
      aria-labelledby="crochet-heading"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1
            id="crochet-heading"
            className="text-3xl md:text-5xl font-bold text-[#a8916a] leading-snug"
          >
            Celebrate the Beauty of{" "}
            <span className="text-[#2F4F4F]">Handmade Crochet</span>
          </h1>

          <p className="mt-4 text-gray-600 text-lg md:text-xl">
            Every stitch tells a story — a story of patience, love, and timeless
            craftsmanship. Unlike fast fashion, crochet is made slow and meant
            to last, bringing you warmth, beauty, and meaning.
          </p>

          <p className="mt-4 text-gray-700 font-medium">
            Crochet Cascade: turning yarn into memories.. ✨
          </p>

          <div className="mt-6 flex gap-6">
            <a
              href="#shop"
              className="cta-btn bounce px-6 py-3 rounded-lg shadow-md hover:scale-Y-105 transition focus:outline-none focus:ring-2 focus:ring-pink-400"
            >
              Shop Handmade
            </a>
            <a
              href="#learn"
              className="bg-[#FFDAB9] border border-[#2F4F4F] text-[#2F4F4F] hover:text-[#FFDAB9] px-6 py-3 rounded-lg shadow-md sm:font-semibold hover:scale-105 transition-all duration-300 ease-in-out hover:bg-[#2F4F4F] hover:drop-shadow-[0_5px_10px_#2F4F4F] transition focus:outline-none focus:ring-2 focus:ring-[#2F4F4F]"
            >
              Customize 
            </a>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={HC}
            alt="Beautiful handmade crochet piece with intricate patterns"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HandmadeCrochet;
