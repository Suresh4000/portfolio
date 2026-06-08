import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export default function Projects() {
  const [current, setCurrent] = useState(0)

  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A modern React dashboard with real-time inventory management and analytics visualization.',
      tech: ['React.js', 'Tailwind CSS', 'Chart.js'],
      image: 'bg-gradient-to-br from-blue-600 to-blue-400',
      link: '#'
    },
    {
      title: 'SaaS Landing Page',
      description: 'Beautiful landing page with smooth animations and conversion-optimized design patterns.',
      tech: ['React', 'Framer Motion', 'TypeScript'],
      image: 'bg-gradient-to-br from-purple-600 to-purple-400',
      link: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Premium portfolio showcase with dark/light mode and interactive component library.',
      tech: ['React', 'Tailwind', 'GSAP'],
      image: 'bg-gradient-to-br from-cyan-600 to-cyan-400',
      link: '#'
    },
    {
      title: 'Mobile App Interface',
      description: 'Responsive mobile-first interface design with seamless user experience.',
      tech: ['React Native', 'Tailwind', 'Motion'],
      image: 'bg-gradient-to-br from-pink-600 to-pink-400',
      link: '#'
    },
    {
      title: 'Admin Panel',
      description: 'Feature-rich admin panel with data tables, charts, and user management.',
      tech: ['React', 'TypeScript', 'Material-UI'],
      image: 'bg-gradient-to-br from-green-600 to-green-400',
      link: '#'
    },
  ]

  const next = () => {
    setCurrent((current + 1) % projects.length)
  }

  const prev = () => {
    setCurrent((current - 1 + projects.length) % projects.length)
  }

  const project = projects[current]

  return (
    <section className="section-container border-t border-gray-200 dark:border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-3 bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-700 dark:text-gray-400">Swipe to explore my recent work</p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {/* Image */}
              <motion.div
                whileHover={{ scale: 1.08 }}
                className={`relative h-96 rounded-xl overflow-hidden ${project.image} shadow-2xl cursor-pointer flex items-center justify-center`}
              >
                <div className="text-center z-10">
                  <div className="text-6xl mb-3">🎨</div>
                  <p className="text-white font-semibold">Project Screenshot</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </motion.div>

              {/* Content */}
              <div>
                <h3 className="text-3xl md:text-4xl font-bold font-space-grotesk mb-3 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 text-base mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2 font-semibold">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Project Link */}
                <motion.a
                  href={project.link}
                  whileHover={{ gap: 8 }}
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-semibold"
                >
                  View Project
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-between items-center mt-12">
            {/* Dots */}
            <div className="flex gap-2">
              {projects.map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  whileHover={{ scale: 1.2 }}
                  className={`h-3 rounded-full transition-all ${
                    idx === current
                      ? 'bg-blue-600 dark:bg-cyan-400 w-8'
                      : 'bg-gray-300 dark:bg-gray-700 w-3'
                  }`}
                />
              ))}
            </div>

            {/* Arrow Buttons */}
            <div className="flex gap-3">
              <motion.button
                onClick={prev}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-lg glass hover:bg-white/15 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={next}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-lg glass hover:bg-white/15 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
