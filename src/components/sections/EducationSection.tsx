"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';

export default function EducationSection() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section id="education" className="py-24 container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="font-montserrat text-2xl font-semibold flex items-center whitespace-nowrap mb-8 uppercase tracking-widest">
          <span className="text-gray-500 mr-2">03.</span> EDUCATION
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="w-full mx-auto"
      >
        <div className="border border-gray-700 bg-gray-800 rounded-md shadow-xl w-full overflow-hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full bg-gray-700 text-white px-6 md:px-8 py-5 flex justify-between items-center text-left focus:outline-none hover:bg-gray-600 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full pr-4 gap-2">
              <span className="font-bold text-lg md:text-xl text-orange-500">
                Bachelor of Science in Information Technology
              </span>
              <span className="font-semibold text-gray-300 whitespace-nowrap">
                Sep 2018 - July 2023
              </span>
            </div>
            <span className="ml-4 flex-shrink-0 text-orange-500">
              {isOpen ? <FaMinus size={20} /> : <FaPlus size={20} />}
            </span>
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 py-6 md:px-8 md:py-8 bg-gray-800">
                  <p className="text-gray-300 mb-6 text-lg italic">
                    Technical University of Mombasa
                  </p>
                  
                  <ul className="list-disc pl-6 space-y-3 text-gray-400 text-base md:text-lg">
                    <li>Graduated with Second Class Upper Division</li>
                    <li>Relevant coursework in Information Communication Technology, Network Administration, Database Systems, and Software Development</li>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
