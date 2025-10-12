"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Github, Globe, Languages } from "lucide-react";
import { ContactInfo } from "@/types";

interface ContactProps {
  contactInfo: ContactInfo;
}

export default function Contact({ contactInfo }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      gradient: "from-blue-600 to-cyan-600",
    },
    {
      icon: Phone,
      label: "Phone",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: contactInfo.location,
      href: null,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Languages,
      label: "Languages",
      value: contactInfo.languages.join(", "),
      href: null,
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View Profile",
      href: contactInfo.github,
      gradient: "from-gray-600 to-gray-800",
    },
    {
      icon: Globe,
      label: "Portfolio",
      value: "Visit Website",
      href: contactInfo.portfolio,
      gradient: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <section
      id="contact"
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>

          <p className="text-center text-gray-600 dark:text-gray-400 mb-10 sm:mb-12 max-w-2xl mx-auto text-sm sm:text-base">
            I&#39;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={
                    item.href
                      ? { scale: 1.02, rotate: index % 2 === 0 ? 1 : -1 }
                      : undefined
                  }
                  className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-xl p-6 sm:p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-lg ${
                    item.href
                      ? "hover:shadow-2xl transition-all cursor-pointer"
                      : ""
                  }`}>
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                      className={`p-3 bg-gradient-to-br ${item.gradient} rounded-lg shadow-md`}>
                      <Icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">
                        {item.label}
                      </h3>
                      <p className="text-gray-900 dark:text-white font-medium text-sm sm:text-base break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );

              return item.href ? (
                <a
                  key={index}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={`${item.label}: ${item.value}`}>
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 sm:mt-12 text-center">
            <motion.a
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-base sm:text-lg font-semibold"
              aria-label="Send email">
              <Mail size={24} />
              <span>Send Me a Message</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
