"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl rounded-xl transition-all duration-500 ease-out ${scrolled ? "bg-white/90 backdrop-blur-md shadow-lg" : "bg-white/70 backdrop-blur-sm shadow-md"
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <span className="text-2xl font-black text-gray-900 tracking-tight">Syamsa</span>

        {/* Menu Desktop */}
        <ul className="hidden md:flex items-center gap-8 font-semibold text-gray-700">
          {["Home", "Sertifikat", "Project", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="hover:text-orange-500 transition-colors duration-400 ease-out"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Tombol Contact Us */}
        <motion.a
          whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 200, damping: 15 } }}
          whileTap={{ scale: 0.95 }}
          href="#contact-us"
          className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl transition-colors duration-400 ease-out shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-300"
        >
          Contact
        </motion.a>

        {/* Hamburger Mobile */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white px-6 pb-4 flex flex-col gap-4 font-semibold text-gray-700"
        >
          {["Home", "Sertifikat", "Project", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}>
              {item}
            </a>
          ))}
          <a
            href="#contact-us"
            className="bg-orange-500 text-white font-bold px-6 py-2.5 rounded-xl text-center"
          >
            Contact
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}