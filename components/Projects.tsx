"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, CheckCircle } from "lucide-react";
import { Project } from "@/types";

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Map technologies to gradient styles for consistency with Skills section
  const techGradients: { [key: string]: string } = {
    JavaScript: "from-purple-500 to-pink-500",
    TypeScript: "from-purple-500 to-pink-500",
    React: "from-blue-500 to-cyan-500",
    "Next.js": "from-blue-500 to-cyan-500",
    "Tailwind CSS": "from-blue-500 to-cyan-500",
    Axios: "from-blue-500 to-cyan-500",
    "TanStack Query": "from-blue-500 to-cyan-500",
    Redux: "from-blue-500 to-cyan-500",
    "Laravel Blade": "from-blue-500 to-cyan-500",
    "Node.js": "from-green-500 to-emerald-500",
    Express: "from-green-500 to-emerald-500",
    Mongoose: "from-green-500 to-emerald-500",
    JWT: "from-green-500 to-emerald-500",
    Firebase: "from-green-500 to-emerald-500",
    "GitHub Actions": "from-green-500 to-emerald-500",
    MongoDB: "from-orange-500 to-red-500",
  };

  return (
    <section
      id="projects"
      className="relative py-12 sm:py-16 md:py-20 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/50 dark:from-gray-900/50 dark:via-gray-800 dark:to-gray-900/50 overflow-hidden"
      ref={ref}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-24 h-24 sm:w-36 sm:h-36 bg-blue-200/50 dark:bg-blue-900/50 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-24 h-24 sm:w-36 sm:h-36 bg-cyan-200/50 dark:bg-cyan-900/50 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-10 sm:mb-12 md:mb-16">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: "easeOut",
                }}
                whileHover={{ scale: 1.02, rotate: index % 2 === 0 ? 1 : -1 }}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300">
                {/* Project Image or Fallback */}

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                    Key Features:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                    Technologies:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{
                          scale: 1.1,
                          y: -2,
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                        }}
                        transition={{ duration: 0.2 }}
                        className={`px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r ${
                          techGradients[tech] || "from-gray-500 to-gray-700"
                        } text-white rounded-lg text-xs sm:text-sm font-medium shadow-sm`}>
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                    aria-label={`Visit ${project.title} live site`}>
                    <ExternalLink size={16} />
                    <span>Live Site</span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.frontendRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-700 dark:to-gray-900 text-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                    aria-label={`Visit ${project.title} frontend repository`}>
                    <Github size={16} />
                    <span>Frontend</span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.backendRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-700 dark:to-gray-900 text-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                    aria-label={`Visit ${project.title} backend repository`}>
                    <Github size={16} />
                    <span>Backend</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
