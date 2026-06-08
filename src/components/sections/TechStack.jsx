import { motion } from 'framer-motion'

export default function TechStack() {
  const categories = [
    {
      name: 'Frontend',
      skills: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Next.js'],
      color: 'from-blue-600 to-blue-400'
    },
    {
      name: 'Backend & CMS',
      skills: ['Node.js', 'Express', 'WordPress', 'PHP', 'PostgreSQL', 'MongoDB'],
      color: 'from-purple-600 to-purple-400'
    },
    {
      name: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'Vercel', 'AWS', 'Docker', 'Figma'],
      color: 'from-cyan-600 to-cyan-400'
    },
    {
      name: 'Design & UI',
      skills: ['UI/UX Design', 'Responsive Design', 'Accessibility', 'Performance', 'Animation', 'Branding'],
      color: 'from-pink-600 to-pink-400'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  }

  return (
    <section className="section-container border-t border-gray-200 dark:border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-3 bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
            Technology Stack
          </h2>
          <p className="text-gray-700 dark:text-gray-400">A comprehensive toolkit for modern front-end development</p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <div className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-r ${category.color} text-white font-semibold text-sm`}>
                  {category.name}
                </div>
              </div>

              <motion.div
                className="flex flex-wrap gap-3"
                variants={containerVariants}
              >
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="px-4 py-2 rounded-lg glass hover:bg-white/15 dark:hover:bg-white/10 group cursor-pointer"
                  >
                    <span className="text-gray-800 dark:text-gray-200 font-medium text-sm group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency Highlight */}
        <motion.div
          whileHover={{ y: -5 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800"
        >
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">
            Expert Proficiency
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Specialized expertise in React.js, Next.js, Tailwind CSS for frontend development, and WordPress for flexible content management. Deep knowledge of modern web performance optimization and conversion rate optimization.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {['React', 'WordPress', 'Tailwind', 'Next.js', 'UI/UX', 'Performance'].map((skill, i) => (
              <motion.div
                key={i}
                className="p-3 rounded-lg bg-white/40 dark:bg-white/10 text-center"
              >
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
