"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, CheckCircle } from "lucide-react";
import { Experience as ExperienceType } from "@/types";

interface ExperienceProps {
  experiences: ExperienceType[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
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
              Professional Experience
            </span>
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-blue-500 to-cyan-500 dark:from-blue-800 dark:to-cyan-800 opacity-60" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                  ease: "easeOut",
                }}
                className={`relative mb-6 sm:mb-8 flex flex-col items-center md:flex-row md:${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}>
                {/* Timeline icon */}
                <motion.div
                  className={[
                    "absolute z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-md ring-4 ring-white dark:ring-gray-900 transform-gpu",
                    "left-1/2 -translate-x-1/2",
                  ].join(" ")}
                  whileHover={{ boxShadow: "0 0 15px rgba(59, 130, 246, 0.5)" }}
                  transition={{ duration: 0.3 }}>
                  <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                </motion.div>

                {/* Connector line on desktop */}
                {/* <div
                  className={[
                    "hidden md:block absolute h-0.5 bg-gray-300 dark:bg-gray-600 top-6",
                    index % 2 === 0
                      ? "left-1/2 w-[calc(50%-3rem)]"
                      : "right-1/2 w-[calc(50%-3rem)]",
                  ].join(" ")}
                /> */}

                {/* Experience card */}
                <div
                  className={[
                    "mt-16 w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1",
                    index % 2 === 0
                      ? "md:mr-auto md:pr-12"
                      : "md:ml-auto md:pl-12 md:flex-row-reverse",
                    "md:w-[45%]",
                  ].join(" ")}>
                  <div className="flex flex-col">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-4">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-md sm:text-lg font-semibold text-blue-600 dark:text-cyan-400">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-3">
                      {exp.responsibilities.map((resp, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
