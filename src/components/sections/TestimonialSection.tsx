"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'Product Manager',
    quote: 'Working with this developer was a pleasure. They delivered a high-quality product on time and was always responsive to feedback. The attention to detail and technical expertise significantly improved our project outcomes.',
    stars: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    position: 'CTO',
    quote: 'An exceptional developer who consistently exceeds expectations. Their problem-solving abilities and dedication to clean, maintainable code set them apart. We\'ve worked on multiple projects together, and I would highly recommend them.',
    stars: 5,
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    position: 'UI/UX Designer',
    quote: 'As a designer, I appreciate working with developers who can accurately implement designs while suggesting technical improvements. Their collaborative approach made our project a success, and the final product perfectly matched our vision.',
    stars: 5,
  },
];

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="testimonial" className="py-20 container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="font-montserrat text-2xl font-semibold flex items-center whitespace-nowrap mb-8">
          <span className="text-gray-500 mr-2">03.</span> Testimonial
        </h2>
      </motion.div>

      <div className="max-w-4xl mx-auto relative px-4">
        <h2 className="text-3xl font-bold text-center mb-16">Testimonials</h2>

        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-800 rounded-lg p-8 border border-gray-700 shadow-lg relative"
        >
          <div className="absolute -top-5 left-8 bg-orange-500 w-10 h-10 flex items-center justify-center rounded-full">
            <FaQuoteLeft className="text-white" />
          </div>

          <h5 className="text-xl font-bold mb-1 mt-4">{testimonials[currentIndex].name}</h5>
          <p className="text-gray-400 text-sm mb-4">{testimonials[currentIndex].position}</p>

          <p className="text-gray-300 mb-6 italic">{testimonials[currentIndex].quote}</p>

          <div className="flex">
            {[...Array(testimonials[currentIndex].stars)].map((_, index) => (
              <FaStar key={`star-${testimonials[currentIndex].id}-${index}`} className="text-yellow-500 mr-1" />
            ))}
          </div>
        </motion.div>

        <div className="flex justify-center mt-8 space-x-4">
          <button
            onClick={prev}
            className="p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors"
            aria-label="Previous testimonial"
          >
            <IoIosArrowBack size={20} />
          </button>
          <button
            onClick={next}
            className="p-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors"
            aria-label="Next testimonial"
          >
            <IoIosArrowForward size={20} />
          </button>
        </div>

        <div className="flex justify-center mt-4">
          {testimonials.map((testimonial, index) => (
            <button
              key={`nav-${testimonial.id}`}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 mx-1 rounded-full transition-colors ${
                index === currentIndex ? 'bg-orange-500' : 'bg-gray-600'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
