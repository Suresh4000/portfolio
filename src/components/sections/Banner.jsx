import { motion } from 'framer-motion'
import { Award, Code, Zap } from 'lucide-react'

export default function Banner() {
  const stats = [
    { icon: Code, value: '50+', label: 'Projects' },
    { icon: Award, value: '3+', label: 'Years Experience' },
    { icon: Zap, value: '100+', label: 'Happy Clients' },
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
        {/* Content - Left */}
        <motion.div variants={itemVariants}>
          <span className="text-blue-600 dark:text-cyan-400 font-semibold uppercase tracking-wider text-sm">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mt-4 mb-6 leading-tight text-gray-900 dark:text-white">
            Front-End Developer Focused on Excellence
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-relaxed">
            I'm a passionate front-end developer specializing in creating beautiful, responsive, and user-friendly interfaces. With expertise in React.js, modern CSS frameworks, and interactive animations, I transform designs into engaging web experiences.
          </p>
          <p className="text-gray-700 dark:text-gray-300 text-lg mb-8 leading-relaxed">
            My focus is on writing clean, maintainable code and delivering pixel-perfect designs that not only look great but also perform exceptionally well across all devices.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-lg glass hover:bg-white/15 dark:hover:bg-white/10"
                >
                  <div className="p-3 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-space-grotesk text-gray-900 dark:text-white">
                      {stat.value}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="btn-primary"
          >
            Download Resume
          </motion.button>
        </motion.div>

        {/* Photo - Right */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-md">
            {/* Animated Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 rounded-3xl p-1 animate-pulse opacity-75"></div>

            {/* Photo Container */}
            <div className="relative bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-3xl overflow-hidden h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-gray-400 dark:text-gray-600 mb-2">
                  👨‍💻
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Your Photo Here
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 p-4 rounded-2xl glass bg-white/20 dark:bg-white/10 backdrop-blur-md"
            >
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                React Developer
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
