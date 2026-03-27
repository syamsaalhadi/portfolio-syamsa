"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ChevronDown, ChevronUp } from "lucide-react";

const certificates = [
  {
    title: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
    issuer: "Dicoding",
    image: "/certificates/sertif1.jpeg",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    image: "/certificates/sertif2.jpeg",
  },
  {
    title: "Belajar Fundamental Back-End dengan JavaScript",
    issuer: "Dicoding",
    image: "/certificates/sertif3.jpeg",
  },
  {
    title: "Belajar Fundamental Aplikasi Web dengan React",
    issuer: "Dicoding",
    image: "/certificates/sertif4.jpeg",
  },
  {
    title: "Belajar Membuat Aplikasi Web dengan React",
    issuer: "Dicoding",
    image: "/certificates/sertif5.jpeg",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding",
    image: "/certificates/sertif6.jpeg",
  },
  {
    title: "Master Python With NumPy For Data Science & Machine Learning",
    issuer: "Udemy",
    image: "/certificates/sertif7.jpeg",
  },
  {
    title: "Belajar Dasar Structured Query Language (SQL)",
    issuer: "Dicoding",
    image: "/certificates/sertif8.jpeg",
  },
  {
    title: "Mastering iOS Development",
    issuer: "Udemy",
    image: "/certificates/sertif9.jpeg",
  },
  {
    title: "Next.js Web Dev: Master this Powerful React Framework",
    issuer: "Udemy",
    image: "/certificates/sertif10.jpeg",
  },
  {
    title: "Certificate of Skill Specialization - Frontend - React",
    issuer: "MySkill",
    image: "/certificates/sertif11.jpeg",
  },
  {
    title: "Introduction to React JS - Build Your Future Career As Web Developer with React JS",
    issuer: "Edspart.id",
    image: "/certificates/sertif12.jpeg",
  },
  {
    title: "Certificate of Skill Specialization - Frontend - JavaScript",
    issuer: "MySkill",
    image: "/certificates/sertif13.jpeg",
  },
];

export default function CertificatesSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleCerts = showAll ? certificates : certificates.slice(0, 6);

  return (
    <section id="sertifikat" className="bg-white py-20 px-6 relative overflow-hidden">
      {/* Subtle decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-40" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-black text-gray-900 mb-3">
            My <span className="text-orange-500">Certificates</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Sertifikat yang saya peroleh dari berbagai platform dan institusi terpercaya.
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {visibleCerts.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ y: -6, boxShadow: "0 12px 40px rgba(0,0,0,0.1)", transition: { type: "spring", stiffness: 180, damping: 18 } }}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer group transition-shadow duration-500 ease-out"
              >
                {/* Certificate Image */}
                <div className="relative w-full h-44 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      target.parentElement!.classList.add("flex", "items-center", "justify-center");
                      const fallback = document.createElement("div");
                      fallback.className = "flex flex-col items-center gap-2";
                      fallback.innerHTML = `<div class="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-orange-500"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg></div><p class="text-xs text-gray-400 font-semibold">Certificate</p>`;
                      target.parentElement!.appendChild(fallback);
                    }}
                  />
                </div>

                {/* Certificate Info */}
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-orange-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <Award size={18} className="text-orange-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-sm leading-snug">{cert.title}</h3>
                      <p className="text-gray-400 text-xs mt-1">{cert.issuer}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show All / Show Less Button */}
        {certificates.length > 6 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mt-10"
          >
            <motion.button
              whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 200, damping: 15 } }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-bold px-8 py-3 rounded-xl transition-all duration-400 ease-out"
            >
              {showAll ? (
                <>
                  Tampilkan Sebagian
                  <ChevronUp size={18} />
                </>
              ) : (
                <>
                  Tampilkan Semua ({certificates.length})
                  <ChevronDown size={18} />
                </>
              )}
            </motion.button>
          </motion.div>
        )}

      </div>
    </section>
  );
}
