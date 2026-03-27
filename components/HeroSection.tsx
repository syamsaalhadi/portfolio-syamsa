"use client";
import { motion } from "framer-motion";
import { Trophy, Code2, ShoppingBag, Star, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-10 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #fff5f0 0%, #fce7f3 50%, #ede9fe 100%)" }}
    >
      {/* Decorative dots / circles background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 left-10 w-4 h-4 rounded-xl border-2 border-orange-400 opacity-60" />
        <div className="absolute top-20 right-32 w-3 h-3 rounded-xl bg-orange-500 opacity-50" />
        <div className="absolute bottom-40 left-1/4 w-3 h-3 rounded-xl border-2 border-blue-400 opacity-60" />
        <div className="absolute top-40 right-1/4 w-2 h-2 rounded-xl bg-orange-400 opacity-40" />
        <div className="absolute bottom-60 right-1/3 w-2 h-2 rounded-xl bg-purple-400 opacity-40" />
      </div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10 relative">

        {/* LEFT — Teks */}
        <div className="flex-1 z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-6xl font-black text-gray-900 leading-tight mb-6"
          >
            Hy! I Am <br />
            <span className="text-gray-900">Syamsa Dev</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-500 text-base leading-relaxed mb-8 max-w-md"
          >
            Fullstack Web Developer yang sudah bekerja di bidang web development
            selama beberapa tahun. Spesialis web modern, scalable, dan siap 
            di-deploy menggunakan Next.js dan React.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 200, damping: 15 } }}
            whileTap={{ scale: 0.95 }}
            href="#contact-us"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 transition-all duration-400 ease-out"
          >
            Hire Me
          </motion.a>
        </div>

        {/* RIGHT — Foto + Floating Badges */}
        <div className="flex-1 relative flex justify-center items-end min-h-[420px]">

          {/* Foto Hero */}
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            src="/hero-photo.png"
            alt="Syamsa Dev"
            className="relative z-10 w-72 md:w-96 object-cover drop-shadow-xl grayscale rounded-2xl border-4 border-white shadow-2xl bg-white mt-5"
          />

          {/* Star Icon — floating */}
          <motion.div
            animate={{ rotate: [0, 20, -20, 0], y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-28 left-4 z-20"
          >
            <Star size={24} className="text-blue-400 fill-blue-400" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
            className="absolute bottom-40 left-0 z-20"
          >
            <Sparkles size={18} className="text-blue-400" />
          </motion.div>

          {/* Badge Best Performance */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute top-16 right-0 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 z-20"
          >
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Trophy size={20} className="text-amber-500" />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">Top Rated</p>
              <p className="font-bold text-sm text-gray-800">Developer</p>
            </div>
          </motion.div>

          {/* Badge Fullstack */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-28 left-0 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 z-20 max-w-[200px]"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Code2 size={20} className="text-blue-500" />
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">Fullstack</p>
              <p className="text-xs text-gray-400">Web Development</p>
            </div>
          </motion.div>

          {/* Badge Shopify-style */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute bottom-10 right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex flex-col items-center z-20"
          >
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <ShoppingBag size={20} className="text-green-600" />
            </div>
            <div className="mt-2 flex flex-col gap-1">
              <div className="w-12 h-1.5 bg-orange-300 rounded-xl" />
              <div className="w-10 h-1.5 bg-orange-200 rounded-xl" />
              <div className="w-8 h-1.5 bg-orange-100 rounded-xl" />
            </div>
          </motion.div>

          {/* Gradient blob behind photo */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-xl z-0 opacity-60"
            style={{ background: "linear-gradient(135deg, #fb923c 0%, #a855f7 100%)" }}
          />
        </div>
      </div>
    </section>
  );
}