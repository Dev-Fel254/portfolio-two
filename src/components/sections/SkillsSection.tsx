"use client";

import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  { name: 'Routing', percentage: 90, color: 'bg-blue-500' },
  { name: 'Switching', percentage: 80, color: 'bg-red-500' },
  { name: 'Database Administration', percentage: 75, color: 'bg-yellow-500' },
  { name: 'Web Design', percentage: 85, color: 'bg-purple-500' },
  { name: 'ICT Support', percentage: 90, color: 'bg-emerald-500' },
  { name: 'Network Troubleshooting', percentage: 85, color: 'bg-indigo-500' },
  { name: 'Windows Server', percentage: 70, color: 'bg-sky-500' },
  { name: 'Graphics Design', percentage: 75, color: 'bg-pink-500' },
  { name: 'Project Management', percentage: 80, color: 'bg-orange-500' },
  { name: 'Virtualization', percentage: 65, color: 'bg-blue-400' },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="font-montserrat text-2xl font-semibold flex items-center whitespace-nowrap mb-8 uppercase tracking-widest">
          <span className="text-gray-500 mr-2">02.</span> MY SKILLS
        </h2>
        <p className="text-gray-400 max-w-2xl mb-12">
          Here are my main technical skills and my progress in them.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
        {skillsData.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-200 font-medium">{skill.name}</span>
              <span className={`text-sm font-bold ${skill.color.replace('bg-', 'text-')}`}>
                {skill.percentage}%
              </span>
            </div>
            {/* Background track */}
            <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-visible relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.percentage}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
                className={`h-full rounded-full ${skill.color} relative`}
              >
                {/* Tiny dot at the end for modern styling */}
                <div className={`absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full ${skill.color} shadow-lg scale-110 border-[3px] border-gray-900 border-opacity-50`}></div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
