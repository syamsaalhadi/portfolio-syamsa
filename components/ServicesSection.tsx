"use client";
import { motion } from "framer-motion";
import { Code2, Database, Server } from "lucide-react";

const serviceCards = [
  {
    icon: <Code2 size={24} className="text-white" />,
    iconBg: "bg-orange-500",
    title: "Frontend",
    desc: "Membangun aplikasi web interaktif, responsif dengan performa tinggi menggunakan Next.js.",
  },
  {
    icon: <Database size={24} className="text-white" />,
    iconBg: "bg-blue-500",
    title: "Backend",
    desc: "Merancang dan mengimplementasikan arsitektur database, dan API yang efisien serta aman.",
  },
  {
    icon: <Server size={24} className="text-white" />,
    iconBg: "bg-green-500",
    title: "Deployment",
    desc: "Melakukan setup server, CI/CD pipelines, dan memastikan aplikasi optimal di environment production.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white py-20 px-6 relative overflow-hidden">
      {/* Subtle decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-pink-100 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start relative z-10">

        {/* LEFT — Service Cards */}
        <div className="flex-1 flex flex-col gap-5">
          {serviceCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.02, boxShadow: "0 8px 32px rgba(0,0,0,0.08)", transition: { type: "spring", stiffness: 200, damping: 20 } }}
              className="bg-white border border-gray-100 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:shadow-lg cursor-pointer transition-shadow duration-500 ease-out"
            >
              <div className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center shrink-0`}>
                {card.icon}
              </div>
              <div>
                <h3 className="font-black text-gray-800 text-lg mb-1">{card.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* RIGHT — My Awesome Services */}
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-gray-900 mb-2">My Awesome</h2>
            <h2 className="text-4xl font-black text-orange-500 mb-6">Services</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Saya menyediakan layanan pengembangan web fullstack yang komprehensif,
              mulai dari pengembangan frontend hingga integrasi arsitektur backend.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Dengan pengalaman di berbagai project nyata, saya memastikan setiap deliverable
              memenuhi standar kualitas tertinggi — cepat, scalable, dan mudah digunakan.
            </p>

            <motion.a
              whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 200, damping: 15 } }}
              whileTap={{ scale: 0.95 }}
              href="/cv.pdf"
              target="_blank"
              className="inline-block border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-bold px-8 py-3 rounded-xl transition-all duration-400 ease-out"
            >
              Hire CV
            </motion.a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}