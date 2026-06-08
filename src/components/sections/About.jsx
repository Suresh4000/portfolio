import { motion } from 'framer-motion'
import { Award, Users, Zap } from 'lucide-react'

export default function About() {
  const stats = [
    { icon: Users, value: '150+', label: 'Happy Clients' },
    { icon: Award, value: '8+', label: 'Years Experience' },
    { icon: Zap, value: '300+', label: 'Projects Delivered' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="section-container border-t border-gray-200 dark:border-gray-800">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
      >
        {/* Content */}
        <motion.div variants={itemVariants}>
          <span className="text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider text-sm">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mt-4 mb-6 leading-tight">
            Crafting Digital Experiences That Convert
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">
            With over 8 years of experience in web design and development, I've helped 150+ businesses transform their online presence. My expertise spans WordPress, React.js, UI/UX design, and website optimization.
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            I believe in creating not just beautiful websites, but strategic digital solutions that drive measurable business results. Every pixel is intentional, every interaction purposeful.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 gap-6"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={idx}
                whileHover={{ x: 10 }}
                className="p-6 rounded-xl glass hover:bg-white/15 dark:hover:bg-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold font-space-grotesk text-gray-900 dark:text-white">
                      {stat.value}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}

          {/* Additional Info Box */}
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800"
          >
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Current Focus</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Building scalable React applications and designing premium web experiences for SaaS and creative agencies.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
