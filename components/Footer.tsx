"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Heart, Github } from "lucide-react";
import { ContactInfo } from "@/types";

interface FooterProps {
  contactInfo: ContactInfo;
}

export default function Footer({ contactInfo }: FooterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative py-12 sm:py-16 bg-gradient-to-br from-gray-900/80 via-gray-800 to-blue-900/80 text-white overflow-hidden"
      ref={ref}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-24 h-24 sm:w-36 sm:h-36 bg-blue-200/30 dark:bg-blue-900/30 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-24 h-24 sm:w-36 sm:h-36 bg-cyan-200/30 dark:bg-cyan-900/30 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8">
            {/* Branding Section */}
            <div>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-2xl sm:text-3xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
                {
                  contactInfo.name.split(" ")[
                    contactInfo.name.split(" ").length - 1
                  ]
                }
              </motion.h3>
              <p className="text-gray-300 text-sm sm:text-base">
                Full Stack Developer specializing in MERN and Next.js
              </p>
            </div>

            {/* Quick Links Section */}
            <div>
              <motion.h4
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl font-semibold mb-4 text-gray-100">
                Quick Links
              </motion.h4>
              <ul className="space-y-3">
                {[
                  "Home",
                  "About",
                  "Experience",
                  "Skills",
                  "Projects",
                  "Contact",
                ].map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={
                      isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                    }
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    whileHover={{ x: 8, color: "#22d3ee" }}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-300 hover:text-cyan-400 transition-colors text-sm sm:text-base"
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.querySelector(
                          `#${item.toLowerCase()}`
                        );
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
                      }}>
                      {item}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Connect Section */}
            <div>
              <motion.h4
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl font-semibold mb-4 text-gray-100">
                Connect
              </motion.h4>
              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    href: `mailto:${contactInfo.email}`,
                    label: contactInfo.email,
                    aria: "Send email",
                    gradient: "from-blue-600 to-cyan-600",
                  },
                  {
                    icon: Phone,
                    href: `tel:${contactInfo.phone}`,
                    label: contactInfo.phone,
                    aria: "Call phone number",
                    gradient: "from-green-500 to-emerald-500",
                  },
                  {
                    icon: Github,
                    href: contactInfo.github,
                    label: "GitHub Profile",
                    aria: "Visit GitHub profile",
                    gradient: "from-gray-600 to-gray-800",
                    target: "_blank",
                    rel: "noopener noreferrer",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={
                        isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                      }
                      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                      whileHover={{ x: 8, scale: 1.05 }}
                      href={item.href}
                      target={item.target}
                      rel={item.rel}
                      className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors text-sm sm:text-base"
                      aria-label={item.aria}>
                      <div
                        className={`p-2 bg-gradient-to-br ${item.gradient} rounded-lg shadow-md`}>
                        <Icon
                          size={20}
                          className="text-white"
                        />
                      </div>
                      <span>{item.label}</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Copyright Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="border-t border-gray-700/50 pt-6">
            <p className="text-center text-gray-300 flex items-center justify-center gap-2 text-sm sm:text-base">
              <span>
                © {currentYear} {contactInfo.name}. Made with
              </span>
              <motion.span
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ duration: 0.2 }}>
                <Heart
                  size={18}
                  className="text-red-500 fill-current"
                />
              </motion.span>
              <span>and Next.js</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
