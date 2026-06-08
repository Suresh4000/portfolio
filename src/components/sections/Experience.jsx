import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      year: '2023 - Present',
      role: 'Senior React Developer',
      company: 'Digital Agency Pro',
      description: 'Leading React.js development for 20+ client projects, mentoring junior developers, and implementing cutting-edge web technologies.',
      highlights: ['Team Leadership', 'React Expert', 'Performance Optimization']
    },
    {
      year: '2021 - 2023',
      role: 'Full Stack Developer',
      company: 'Creative Studio Digital',
      description: 'Built React applications and WordPress sites for diverse clients, increasing revenue by 180% and improving client retention.',
      highlights: ['React Development', 'WordPress CMS', 'Client Management']
    },
    {
      year: '2019 - 2021',
      role: 'UI/UX Designer & Developer',
      company: 'Design Collective',
      description: 'Designed and developed high-converting websites, leading to 2.5x increase in client conversions and establishing design systems.',
      highlights: ['UI/UX Design', 'Responsive Design', 'CRO']
    },
    {
      year: '2018 - 2019',
      role: 'WordPress Developer',
      company: 'Web Solutions LLC',
      description: 'Specialized in custom WordPress theme and plugin development, managing 50+ live projects with 99.8% uptime.',
      highlights: ['WordPress', 'PHP Development', 'Database Design']
    },
  ]

  return (
    <section className="section-container border-t border-gray-200 dark:border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <span className="text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider text-sm">
            Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mt-4">
            Experience Timeline
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 via-purple-500 to-cyan-400 md:transform md:-translate-x-1/2"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex gap-8 md:gap-0 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline Dot */}
                <div className="flex justify-center md:flex-1">
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 border-4 border-white dark:border-dark-bg flex items-center justify-center z-10 flex-shrink-0"
                  >
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div
                  whileHover={{ x: idx % 2 === 0 ? 10 : -10 }}
                  className="md:flex-1 md:px-8 p-6 rounded-xl glass hover:bg-white/15 dark:hover:bg-white/10"
                >
                  <p className="text-cyan-600 dark:text-cyan-400 font-semibold text-sm uppercase tracking-wider mb-1">
                    {exp.year}
                  </p>
                  <h3 className="text-2xl font-bold font-space-grotesk text-gray-900 dark:text-white mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">
                    {exp.company}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                      >
                        <Check className="w-4 h-4" />
                        {highlight}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
