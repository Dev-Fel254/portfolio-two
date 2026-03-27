"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 'project1',
    title: 'Coming Soon',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, quis aliquam nisl nunc quis nisl. Nullam euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc.',
    image: '/projects/project1.jpg',
    technologies: ['NEXT JS', 'TYPESCRIPT', 'TAILWIND CSS', 'NODE JS', 'EXPRESS', 'MONGODB'],
    githubUrl: 'https://github.com/username/lorem-ipsum',
    liveUrl: 'https://lorem-ipsum-demo.vercel.app/',
    featured: true
  },
  {
    id: 'project2',
    title: 'Coming Soon',
    description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    image: '/projects/project2.jpg',
    technologies: ['REACT', 'TYPESCRIPT', 'TAILWIND CSS', 'NODE JS', 'EXPRESS', 'MONGODB'],
    githubUrl: 'https://github.com/username/dolor-sit',
    liveUrl: 'https://dolor-sit-demo.vercel.app/',
    featured: true
  },
  {
    id: 'project3',
    title: 'Coming Soon',
    description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
    image: '/projects/project3.jpg',
    technologies: ['NEXT JS', 'TYPESCRIPT', 'CSS', 'PYTHON', 'FASTAPI', 'POSTGRESQL'],
    githubUrl: 'https://github.com/username/consectetur',
    liveUrl: 'https://consectetur-demo.vercel.app/',
    featured: true
  },
  {
    id: 'project4',
    title: 'Coming Soon',
    description: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.',
    image: '/projects/project4.jpg',
    technologies: ['TYPESCRIPT', 'REACT', 'MATERIAL UI', 'NODE JS', 'EXPRESS', 'POSTGRESQL'],
    githubUrl: 'https://github.com/username/adipiscing',
    liveUrl: 'https://adipiscing-demo.vercel.app/',
    featured: true
  },
  {
    id: 'project5',
    title: 'Coming Soon',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    image: '/projects/project5.jpg',
    technologies: ['NEST JS', 'TYPESCRIPT', 'TAILWIND CSS', 'NEXT JS', 'POSTGRESQL', 'AZURE'],
    githubUrl: 'https://github.com/username/tempor',
    liveUrl: 'https://tempor-demo.vercel.app/',
    featured: true
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="font-montserrat text-2xl font-semibold flex items-center whitespace-nowrap mb-8">
          <span className="text-gray-500 mr-2">02.</span> Projects
        </h2>
      </motion.div>

      <div className="space-y-32">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative grid md:grid-cols-12 items-center gap-6 group"
          >
            {/* Project image - alternating left/right based on index */}
            <div
              className={`md:col-span-7 ${
                index % 2 === 0 ? 'md:order-1' : 'md:order-2'
              }`}
            >
              <div className="relative aspect-video w-full h-full overflow-hidden rounded-md bg-gray-800 border border-gray-700">
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent z-10 transition duration-300" />
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-70 group-hover:opacity-100 transition duration-300"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60luDQAAAABJRU5ErkJggg=="
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-orange-500 text-white py-2 px-4 rounded-md text-sm font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Click to preview
                  </a>
                </div>
              </div>
            </div>

            {/* Project details - alternating left/right based on index */}
            <div
              className={`md:col-span-5 ${
                index % 2 === 0 ? 'md:order-2' : 'md:order-1'
              }`}
            >
              <div className="text-right">
                <p className="text-orange-500 mb-1 text-sm">Featured Project</p>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              </div>

              <div className={`p-6 bg-gray-800 rounded-md shadow-xl z-10 mb-4 border border-gray-700 ${
                index % 2 === 0 ? 'text-right' : 'text-left'
              }`}>
                <p className="text-gray-300 text-sm">{project.description}</p>
              </div>

              <div className={`flex flex-wrap gap-2 mb-4 ${
                index % 2 === 0 ? 'justify-end' : 'justify-start'
              }`}>
                {project.technologies.map((tech) => (
                  <span key={tech} className="text-xs text-gray-400">
                    {tech}
                  </span>
                ))}
              </div>

              <div className={`flex items-center gap-4 ${
                index % 2 === 0 ? 'justify-end' : 'justify-start'
              }`}>
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-normal hover:text-orange-500"
                >
                  <FaGithub size={20} />
                </Link>
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-normal hover:text-orange-500"
                >
                  <FaExternalLinkAlt size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
