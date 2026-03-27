"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Globe, Rocket, Sparkles, ShoppingCart, Plane, ChevronDown, ChevronUp } from "lucide-react";

const projects = [
  {
    title: "Bryan Lane",
    subtitle: "New generation 3D industry",
    bg: "from-blue-400 to-blue-600",
    icon: <Globe size={32} className="text-white/80" />,
    image: "/projects/bryan-lane.png",
  },
  {
    title: "Moma Apps",
    subtitle: "New ideas & brands",
    bg: "from-orange-400 to-pink-500",
    icon: <Rocket size={32} className="text-white/80" />,
    image: "/projects/moma-apps.png",
  },
  {
    title: "Portfolio V2",
    subtitle: "Personal branding site",
    bg: "from-purple-500 to-indigo-700",
    icon: <Sparkles size={32} className="text-white/80" />,
    image: "/projects/portfolio-v2.png",
  },
  {
    title: "E-Commerce Dashboard",
    subtitle: "Modern online store management",
    bg: "from-emerald-400 to-teal-600",
    icon: <ShoppingCart size={32} className="text-white/80" />,
    image: "/projects/ecommerce-dashboard.png",
  },
  {
    title: "Travel App",
    subtitle: "Explore the world with ease",
    bg: "from-sky-400 to-cyan-600",
    icon: <Plane size={32} className="text-white/80" />,
    image: "/projects/travel-app.png",
  },
];

const INITIAL_COUNT = 3;

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const hasMore = projects.length > INITIAL_COUNT;

  return (
    <section id="project" className="bg-white py-20 px-6 relative overflow-hidden">
      {/* Subtle decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 -right-28 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-28 -left-28 w-72 h-72 bg-emerald-100 rounded-full blur-3xl opacity-25" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-black text-gray-900 mb-10 text-center"
        >
          Recent Project
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {visibleProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 200, damping: 20 }}
                whileHover={{ y: -10, scale: 1.03, transition: { type: "spring", stiffness: 150, damping: 15 } }}
                className={`relative rounded-3xl overflow-hidden h-56 flex flex-col justify-end p-6 cursor-pointer shadow-xl hover:shadow-2xl transition-shadow duration-500 ease-out group`}
              >
                {/* Background: image or gradient fallback */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.bg}`}
                />
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                )}
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                {/* Content */}
                <div className="absolute top-5 right-5 z-10">{project.icon}</div>
                <div className="relative z-10">
                  <p className="text-white/70 text-xs font-semibold mb-1">{project.subtitle}</p>
                  <h3 className="text-white font-black text-2xl">{project.title}</h3>
                </div>
                <motion.div
                  whileHover={{ rotate: 45, transition: { type: "spring", stiffness: 200, damping: 10 } }}
                  className="absolute top-5 left-5 bg-white/20 hover:bg-white/30 rounded-xl p-2 z-10 transition-colors duration-300"
                >
                  <ExternalLink size={16} className="text-white" />
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mt-10"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(!showAll)}
              className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-3 rounded-xl transition-colors duration-200 shadow-lg"
            >
              {showAll ? (
                <>
                  Tampilkan Lebih Sedikit
                  <ChevronUp size={18} />
                </>
              ) : (
                <>
                  Tampilkan Semua Project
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