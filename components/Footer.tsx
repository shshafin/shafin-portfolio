'use client';

import { motion } from 'framer-motion';
import { Github, Mail, Phone, Heart } from 'lucide-react';
import { ContactInfo } from '@/types';

interface FooterProps {
  contactInfo: ContactInfo;
}

export default function Footer({ contactInfo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {contactInfo.name.split(' ')[contactInfo.name.split(' ').length - 1]}
            </h3>
            <p className="text-gray-400">
              Full Stack Developer specializing in MERN and Next.js
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'].map(
                (item) => (
                  <li key={item}>
                    <motion.a
                      whileHover={{ x: 5 }}
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-400 hover:text-cyan-400 transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.querySelector(
                          `#${item.toLowerCase()}`
                        );
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {item}
                    </motion.a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="space-y-3">
              <motion.a
                whileHover={{ x: 5 }}
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
                aria-label="Send email"
              >
                <Mail size={18} />
                <span>{contactInfo.email}</span>
              </motion.a>
              <motion.a
                whileHover={{ x: 5 }}
                href={`tel:${contactInfo.phone}`}
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
                aria-label="Call phone number"
              >
                <Phone size={18} />
                <span>{contactInfo.phone}</span>
              </motion.a>
              <motion.a
                whileHover={{ x: 5 }}
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
                aria-label="Visit GitHub profile"
              >
                <Github size={18} />
                <span>GitHub Profile</span>
              </motion.a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400 flex items-center justify-center gap-2">
            <span>© {currentYear} {contactInfo.name}. Made with</span>
            <Heart size={16} className="text-red-500 fill-current" />
            <span>and Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
