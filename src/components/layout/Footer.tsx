import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 mt-20 border-t border-gray-800">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} John Doe. All rights reserved.
            </p>
          </div>

          <div className="flex space-x-6">
            <Link
              href="/"
              className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-300"
            >
              F.A.Q
            </Link>
            <Link
              href="/"
              className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="text-gray-400 hover:text-orange-500 text-sm transition-colors duration-300"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
