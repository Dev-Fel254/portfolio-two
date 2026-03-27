"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  FaTerminal,
  FaLinux,
  FaServer,
  FaDatabase,
  FaCloud,
  FaNetworkWired,
  FaEthernet,
  FaWifi
} from 'react-icons/fa';
import { SiCisco, SiJunipernetworks } from 'react-icons/si';

interface SideNavProps {
  position: 'left' | 'right';
}

const leftLinks = [
  {
    id: "terminal",
    title: "Terminal",
    href: "https://www.gnu.org/software/bash/",
    icon: <FaTerminal size={30} />
  },
  {
    id: "server",
    title: "Server",
    href: "#",
    icon: <FaServer size={30} />
  },
  {
    id: "database",
    title: "Database",
    href: "#",
    icon: <FaDatabase size={30} />
  },
  {
    id: "cloud",
    title: "Cloud",
    href: "#",
    icon: <FaCloud size={30} />
  },
  {
    id: "cisco",
    title: "Cisco",
    href: "https://www.cisco.com/",
    icon: <SiCisco size={30} />
  },
];

const rightLinks = [
  {
    id: "linux",
    title: "Linux",
    href: "https://www.linux.org/",
    icon: <FaLinux size={30} />
  },
  {
    id: "network-wired",
    title: "Network",
    href: "#",
    icon: <FaNetworkWired size={30} />
  },
  {
    id: "ethernet",
    title: "Ethernet",
    href: "#",
    icon: <FaEthernet size={30} />
  },
  {
    id: "juniper",
    title: "Juniper",
    href: "https://www.juniper.net/",
    icon: <SiJunipernetworks size={30} />
  },
  {
    id: "wifi",
    title: "Wi-Fi",
    href: "#",
    icon: <FaWifi size={30} />
  },
];

export default function SideNav({ position }: SideNavProps) {
  const links = position === 'left' ? leftLinks : rightLinks;

  return (
    <motion.div
      className={`fixed top-[30%] -translate-y-1/2 ${position === 'left' ? 'left-5 lg:left-16' : 'right-5 lg:right-16'} ${position === 'left' ? 'lg:right-auto' : 'lg:left-auto'} z-10 hidden w-10 md:block text-light-green-slate`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <ul className="flex items-center space-x-3 md:space-x-0 md:justify-start md:flex-col">
        {links.map((link) => (
          <li key={link.id}>
            <div
              title={link.title}
              className="icon-container cursor-default"
            >
              {link.icon}
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
