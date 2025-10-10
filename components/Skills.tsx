'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Layout, Server, Database, Users } from 'lucide-react';
import { Skills as SkillsType } from '@/types';

interface SkillsProps {
  skills: SkillsType;
}

const skillCategories = [
  {
    title: 'Programming Languages',
    key: 'programmingLanguages' as keyof SkillsType,
    icon: Code,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Frontend',
    key: 'frontend' as keyof SkillsType,
    icon: Layout,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend',
    key: 'backend' as keyof SkillsType,
    icon: Server,
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Database',
    key: 'database' as keyof SkillsType,
    icon: Database,
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Soft Skills',
    key: 'softSkills' as keyof SkillsType,
    icon: Users,
    gradient: 'from-yellow-500 to-orange-500',
  },
];

export default function Skills({ skills }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="skills"
      className="py-20 bg-gray-50 dark:bg-gray-800"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.key}
                  initial={{ opacity: 0, y: 50 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                  }
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`p-3 bg-gradient-to-br ${category.gradient} rounded-lg`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {skills[category.key].map((skill, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      >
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
