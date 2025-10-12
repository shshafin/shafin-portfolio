"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Layout, Server, Database, Users } from "lucide-react";
import { Skills as SkillsType } from "@/types";

interface SkillsProps {
  skills: SkillsType;
}

const skillCategories = [
  {
    title: "Programming Languages",
    key: "programmingLanguages" as keyof SkillsType,
    icon: Code,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Frontend",
    key: "frontend" as keyof SkillsType,
    icon: Layout,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Backend",
    key: "backend" as keyof SkillsType,
    icon: Server,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Database",
    key: "database" as keyof SkillsType,
    icon: Database,
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Soft Skills",
    key: "softSkills" as keyof SkillsType,
    icon: Users,
    gradient: "from-yellow-500 to-orange-500",
  },
];

export default function Skills({ skills }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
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
              Skills & Expertise
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              // Only render categories that have skills
              if (!skills[category.key] || skills[category.key].length === 0)
                return null;
              return (
                <motion.div
                  key={category.key}
                  initial={{ opacity: 0, y: 50 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ scale: 1.02, rotate: index % 2 === 0 ? 1 : -1 }}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`p-3 bg-gradient-to-br ${category.gradient} rounded-lg shadow-md`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {skills[category.key].map((skill, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{
                          scale: 1.1,
                          y: -2,
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                        }}
                        transition={{ duration: 0.2 }}
                        className={`px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r ${category.gradient} text-white rounded-lg text-xs sm:text-sm font-medium transition-colors shadow-sm`}>
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
