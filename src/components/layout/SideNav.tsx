"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaCode,
  FaFigma,
  FaGithub,
  FaTerminal,
  FaDocker,
  FaLinux,
  FaRocket
} from 'react-icons/fa';
import { FaMicrosoft } from 'react-icons/fa6';
import { SiVercel, SiNetlify } from 'react-icons/si';

interface SideNavProps {
  position: 'left' | 'right';
}

const leftLinks = [
  {
    id: "vscode",
    title: "Visual Studio Code",
    href: "https://code.visualstudio.com/",
    icon: <FaCode size={30} />
  },
  {
    id: "figma",
    title: "Figma",
    href: "https://www.figma.com/",
    icon: <FaFigma size={30} />
  },
  {
    id: "github",
    title: "Github",
    href: "https://www.github.com/",
    icon: <FaGithub size={30} />
  },
  {
    id: "terminal",
    title: "Terminal",
    href: "https://www.gnu.org/software/bash/",
    icon: <FaTerminal size={30} />
  },
  {
    id: "azure",
    title: "Azure",
    href: "https://azure.microsoft.com",
    icon: <FaMicrosoft size={30} />
  },
];

const rightLinks = [
  {
    id: "docker",
    title: "Docker",
    href: "https://www.docker.com/",
    icon: <FaDocker size={30} />
  },
  {
    id: "vercel",
    title: "Vercel",
    href: "https://vercel.com/",
    icon: <SiVercel size={30} />
  },
  {
    id: "netlify",
    title: "Netlify",
    href: "https://www.netlify.com/",
    icon: <SiNetlify size={30} />
  },
  {
    id: "linux",
    title: "Linux",
    href: "https://www.linux.org/",
    icon: <FaLinux size={30} />
  },
  {
    id: "postman",
    title: "Postman",
    href: "https://www.postman.com/",
    icon: <FaRocket size={30} />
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
            <Link
              href={link.href}
              title={link.title}
              className="icon-container"
              target="_blank"
              rel="noreferrer"
            >
              {link.icon}
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
