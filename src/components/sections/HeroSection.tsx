"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section
      id="intro"
      className="min-h-screen flex flex-col justify-center items-start container-custom"
    >
      <div className="space-y-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm md:text-base"
        >
          Hi, I&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          FELIX ODHIAMBO.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-4xl font-semibold gradient-text"
        >
          A Software Developer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-xl text-gray-400 text-base md:text-lg"
        >
          I&apos;m passionate about creating innovative web and mobile applications.
          With expertise in technologies like Typescript, SQL, C# and Linux Bash, I bring your
          ideas to life from front to back. Let&apos;s collaborate and build something great together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-4"
        >
          <Link
            href="/resume.pdf"
            className="inline-flex items-center space-x-2 bg-gray-800 border border-gray-700 px-6 py-3 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors duration-300"
          >
            <span>Download Resume</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
