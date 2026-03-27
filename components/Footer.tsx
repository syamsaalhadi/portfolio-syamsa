"use client";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { FaLinkedinIn, FaInstagram, FaGithub, FaWhatsapp } from "react-icons/fa";

const socials = [
  { icon: <FaLinkedinIn size={20} />, href: "https://linkedin.com/in/syamsaalhadi", label: "LinkedIn" },
  { icon: <FaInstagram size={20} />, href: "https://instagram.com/syamsaalhadi", label: "Instagram" },
  { icon: <FaGithub size={20} />, href: "https://github.com/syamsaalhadi", label: "GitHub" },
  { icon: <FaWhatsapp size={20} />, href: "https://wa.me/6281234567890", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <>
      {/* Ready To Get Started */}
      <section
        id="contact-us"
        className="py-20 px-6 relative overflow-hidden"
        style={{}}
      >
        {/* Subtle decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-40" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-pink-100 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-black text-gray-900 leading-tight">
              Ready To Get <br /> Started?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <p className="text-gray-500 mb-4 font-semibold">
              You Know About Me, Let&apos;s Talk About You.
            </p>
            <motion.a
              whileHover={{ scale: 1.08, transition: { type: "spring", stiffness: 200, damping: 15 } }}
              whileTap={{ scale: 0.95 }}
              href="mailto:aamelek0@gmail.com"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-8 py-3 rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-400 ease-out uppercase tracking-wide"
            >
              <Send size={18} />
              Shoot Message
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} <span className="text-white font-bold">Syamsa</span>. All rights reserved.
          </p>

          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.15, y: -3, transition: { type: "spring", stiffness: 200, damping: 15 } }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-gray-800 hover:bg-orange-500 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-300"
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}