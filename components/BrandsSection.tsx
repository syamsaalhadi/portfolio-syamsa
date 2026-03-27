"use client";
import { motion } from "framer-motion";
import {
  TbBrandNextjs,
  TbBrandTailwind,
  TbBrandTypescript
} from "react-icons/tb";
import { FaLaravel } from "react-icons/fa6";
import { DiCodeigniter } from "react-icons/di";
import {
  Triangle,
  FileCode2,
  Atom,
} from "lucide-react";

const techStack = [
  { name: "Next.js", icon: <TbBrandNextjs size={20} className="text-gray-800" /> },
  { name: "React", icon: <Atom size={20} className="text-sky-500" /> },
  { name: "Tailwind", icon: <TbBrandTailwind size={20} className="text-teal-500" /> },
  { name: "Vercel", icon: <Triangle size={20} className="text-gray-800" /> },
  { name: "Laravel", icon: <FaLaravel size={20} className="text-red-500" /> },
  { name: "Codeigniter", icon: <DiCodeigniter size={20} className="text-red-500" /> },
  { name: "TypeScript", icon: <TbBrandTypescript size={20} className="text-blue-600" /> },
];

export default function BrandsSection() {
  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-6xl mx-auto">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gray-500 font-semibold text-sm mb-6"
        >
          Work For All This Brand & Client
        </motion.p>

        <div className="flex flex-wrap gap-6 items-center">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.1, y: -4, transition: { type: "spring", stiffness: 200, damping: 15 } }}
              className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-5 py-2.5 shadow-sm hover:shadow-md cursor-default transition-shadow duration-500 ease-out"
            >
              {tech.icon}
              <span className="font-bold text-gray-600 text-sm">{tech.name}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}