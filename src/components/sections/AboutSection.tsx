"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const skills = [
  "Wireshark",
  "SolarWinds",
  "Cisco Packet Tracer",
  "Putty",
  "Nmap",
  "Information Security",
  "Linux",
  "Load-Balancer",
  "SQL",
  "BASH",
  "Windows & Linux",
  "Git and Github",
  "Azure",
  "Docker",
  "Windows"
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex flex-col mb-10"
      >
        <h2 className="font-montserrat text-2xl font-semibold flex items-center whitespace-nowrap mb-8">
          <span className="text-gray-500 mr-2">01.</span> About Me
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-md overflow-hidden border-2 border-gray-700 bg-gray-800">
            <Image
              src="/felix.jpg"
              alt="Profile"
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
            />
             <div className="absolute inset-0 bg-blue-900/40 mix-blend-color group-hover:bg-transparent transition-all duration-300" />
          </div>
          <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full border-2 border-orange-500 rounded-md" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-xl font-semibold mb-2">Below is a list of my tools</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-gray-800 text-sm rounded border border-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="p-6 bg-gray-800 rounded-lg border border-gray-700">
              <h4 className="text-center font-semibold mb-4">Routing</h4>
              <p className="text-center text-sm text-gray-400">
              Configured, managed and replaced around 42 Cisco WAN Routers, with IKEv2 VPN Tunnel.
              </p>
            </div>
            <div className="p-6 bg-gray-800 rounded-lg border border-gray-700">
              <h4 className="text-center font-semibold mb-4">Switching</h4>
              <p className="text-center text-sm text-gray-400">
              Including most Switching technologies, such as Spanning-tree, vPC, VXLAN etc.
              </p>
            </div>
            <div className="p-6 bg-gray-800 rounded-lg border border-gray-700">
              <h4 className="text-center font-semibold mb-4">Network Administration</h4>
              <p className="text-center text-sm text-gray-400">
              Administrating different types of Servers, Logging, Monitoring, Security Appliances etc.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
