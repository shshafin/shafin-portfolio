"use client";

import { motion, Variants } from "framer-motion";
import { Github, MapPin, Phone, Download } from "lucide-react";
import Image from "next/image";
import { ContactInfo } from "@/types";
import { Typewriter } from "react-simple-typewriter";

interface HeroProps {
  contactInfo: ContactInfo;
}

export default function Hero({ contactInfo }: HeroProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.4 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const arrowVariants: Variants = {
    animate: {
      y: [0, 12, 0],
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
      transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
    },
    hover: {
      scale: 1.2,
      transition: { duration: 0.3, type: "spring", stiffness: 300 },
    },
  };

  return (
    <section className="relative overflow-hidden min-h-screen flex flex-col items-center justify-center pt-20 sm:pt-24 bg-gradient-to-br from-blue-100 via-white to-cyan-100 dark:from-blue-900/80 dark:via-gray-900 dark:to-cyan-900/80">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-r from-blue-300 to-cyan-300 dark:from-blue-800 dark:to-cyan-800 rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-10 right-4 sm:right-10 w-56 sm:w-80 h-56 sm:h-80 bg-gradient-to-r from-cyan-400 to-blue-500 dark:from-cyan-900 dark:to-blue-900 rounded-full blur-3xl opacity-20 animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 sm:left-1/3 w-40 sm:w-60 h-40 sm:h-60 bg-gradient-to-r from-blue-400 to-cyan-400 dark:from-blue-700 dark:to-cyan-700 rounded-full blur-2xl opacity-20 animate-pulse delay-500" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Text Section */}
          <div className="text-center lg:text-left space-y-4 sm:space-y-6">
            <motion.div variants={itemVariants}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 bg-clip-text text-transparent">
                  {contactInfo.name}
                </span>
              </h1>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800 dark:text-white bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
              <Typewriter
                words={[
                  "Full Stack Developer",
                  "MERN & Next.js Expert",
                  "Crafting Elegant UIs",
                  "Business Analyst",
                  "Entrepreneur",
                ]}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-xl sm:max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Crafting premium, scalable web applications with MERN and Next.js,
              delivering unparalleled performance and user experience with a
              touch of elegance.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 sm:gap-6 justify-center lg:justify-start mt-4 sm:mt-6">
              <motion.a
                href="https://drive.google.com/file/d/1PCjXh97MjGGl0WUdJU4yXyXj7wW3Z7Oc/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)",
                  backgroundImage:
                    "linear-gradient(to right, #1e40af, #06b6d4)",
                }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl shadow-lg transition-all duration-300 text-sm sm:text-base font-medium">
                <Download size={18} />
                <span>Download Resume</span>
              </motion.a>

              <motion.a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 8px 24px rgba(55, 65, 81, 0.3)",
                  backgroundImage:
                    "linear-gradient(to right, #374151, #111827)",
                }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-700 dark:to-gray-900 text-white rounded-xl shadow-lg transition-all duration-300 text-sm sm:text-base font-medium">
                <Github size={18} />
                <span>GitHub</span>
              </motion.a>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 sm:gap-6 text-sm sm:text-base text-gray-600 dark:text-gray-300 justify-center lg:justify-start mt-4 sm:mt-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <MapPin
                  size={16}
                  className="text-cyan-500"
                />
                {contactInfo.location}
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Phone
                  size={16}
                  className="text-cyan-500"
                />
                {contactInfo.phone}
              </div>
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-end mt-8 lg:mt-0 relative">
            <motion.div
              whileHover={{
                scale: 1.05,
                rotate: 2,
                boxShadow: "0 12px 32px rgba(59, 130, 246, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="relative">
              {/* Multi-layered Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur-2xl opacity-20 animate-pulse" />
              <div className="absolute -inset-6 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl blur-3xl opacity-20 animate-pulse delay-500" />
              {/* Image Container */}
              <div className="relative w-48 sm:w-64 md:w-72 lg:w-80 h-48 sm:h-64 md:h-72 lg:h-80 rounded-xl overflow-hidden ring-4 ring-white dark:ring-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 max-w-full">
                <Image
                  src="/images/profile.png"
                  alt={contactInfo.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Down Arrow */}
      <motion.div
        variants={arrowVariants}
        initial="animate"
        animate="animate"
        whileHover="hover"
        className="absolute bottom-6 sm:bottom-8 left-0 right-0 flex justify-center z-20">
        <div className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-md opacity-50 animate-pulse" />
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
