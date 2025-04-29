"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { name: "intro", href: "#intro" },
  { name: "about", href: "#about" },
  { name: "projects", href: "#projects" },
  { name: "contact", href: "#contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 top-0 right-0 left-0 flex items-center px-6 md:px-20 lg:px-[160px] bg-black-500/80 xl:px-[200px] backdrop-blur-[10px] md:mx-20 lg:mx-40 xl:mx-80 md:mt-4 h-[90px] border-0 rounded-none transition-all duration-300 ${
        scrolled ? "md:mt-0 md:mx-0 lg:mx-0 xl:mx-0" : ""
      }`}
    >
      <nav className="flex items-center justify-between md:justify-center md:gap-4 w-full">
        <div>
          <Link className="text-orange-400" href="/">
            <Image
              src="/profile-placeholder.jpg"
              alt="logo"
              width={40}
              height={40}
              className="rounded-full"
              priority
            />
          </Link>
        </div>

        <div>
          <button
            className="relative flex flex-col justify-between z-50 h-6 md:hidden transition-all ease-in-out duration-500 relative w-9 outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span
              className={`h-[2px] bg-gradient-text rounded-md transition-all ease-in-out duration-500 absolute w-9 top-0 origin-center ${
                isMenuOpen ? "rotate-45 top-1/2 -translate-y-1/2" : ""
              }`}
            />
            <span
              className={`h-[2px] bg-gradient-text rounded-md transition-all ease-in-out duration-500 absolute w-6 top-1/2 -translate-y-1/2 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[2px] bg-gradient-text rounded-md transition-all ease-in-out duration-500 absolute w-9 bottom-0 origin-center ${
                isMenuOpen ? "-rotate-45 bottom-1/2 translate-y-1/2" : ""
              }`}
            />
          </button>
        </div>

        <div className="items-center hidden space-x-8 text-sm md:flex">
          <ol className="flex space-x-[22px]">
            {navItems.map((item, index) => (
              <li key={item.name}>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link
                    className="capitalize duration-200 ease-in-out hover:text-orange-500 flex flex-col md:space-x-1 md:space-y-0 space-y-1 md:flex-row text-center md:items-center font-medium md:p-[10px]"
                    href={item.href}
                  >
                    <span className="md:text-lg">{item.name}</span>
                  </Link>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile menu background overlay */}
        <div
          className={`fixed inset-0 bg-black/30 md:hidden min-h-screen ${
            isMenuOpen ? "block" : "hidden"
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Mobile menu */}
        <aside
          className={`fixed z-40 flex md:hidden right-0 top-0 h-screen bg-black-600 w-full py-[50px] px-[10px] justify-center items-center transition-all duration-500 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav className="w-full flex flex-col items-center justify-between py-5 space-y-9 text-lg">
            <ol className="flex flex-col space-y-5 flex-1 justify-evenly w-full">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    className="capitalize duration-200 ease-in-out hover:text-orange-500 flex flex-col md:space-x-1 md:space-y-0 space-y-1 md:flex-row text-center md:items-center font-medium md:p-[10px]"
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="md:text-lg">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="p-[1px] bg-gradient-text rounded-[13px]">
              <button className="font-medium text-lg text-white w-full hover:text-orange-500 transition-colors ease-in-out py-2 px-5 bg-black-400 rounded-xl xl:text-2xl">
                Contact me
              </button>
            </div>
          </nav>
        </aside>
      </nav>
    </header>
  );
}
