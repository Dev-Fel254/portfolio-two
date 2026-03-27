import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 mt-20 border-t border-gray-800">
      <div className="container-custom">
        <div className="flex justify-center items-center">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Felix Odhiambo. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
