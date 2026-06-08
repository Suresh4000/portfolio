import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Twitter, Code, Award, Zap } from 'lucide-react'

export default function Hero() {
  const stats = [
    { icon: Code, value: '50+', label: 'Projects' },
    { icon: Award, value: '3+', label: 'Years' },
    { icon: Zap, value: '100+', label: 'Clients' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-10 pb-10">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-dark-bg dark:to-slate-900 z-0">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
        <div className="absolute top-40 -right-40 w-80 h-80 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-cyan-300 dark:bg-cyan-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-4 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center">
            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-6xl font-bold font-space-grotesk mb-4 leading-tight">
              <span className="block text-gray-900 dark:text-white">Front-End</span>
              <span className="gradient-text block">React Developer</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed max-w-xl">
              I build beautiful, responsive React applications with smooth animations and pixel-perfect design.
            </p>

            {/* Stats */}
            <div className="flex gap-4 mb-8">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-2 p-3 rounded-lg glass hover:bg-white/20 dark:hover:bg-white/15"
                  >
                    <Icon className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{stat.label}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-8">
              <button className="btn-primary flex items-center gap-2">
                View Work
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-secondary">Get in Touch</button>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={itemVariants} className="flex gap-4">
              <motion.a href="#" whileHover={{ scale: 1.2 }} className="p-3 rounded-lg glass hover:bg-white/20 dark:hover:bg-white/15 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                <Github className="w-5 h-5" />
              </motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} className="p-3 rounded-lg glass hover:bg-white/20 dark:hover:bg-white/15 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} className="p-3 rounded-lg glass hover:bg-white/20 dark:hover:bg-white/15 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right - Photo & Info */}
          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            {/* Main Photo */}
            <div className="relative h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500 shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-2">👨‍💻</div>
                  <p className="text-white font-semibold">Your Photo</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
            </div>

            {/* Info Box */}
            <motion.div whileHover={{ y: -3 }} className="p-4 rounded-xl glass hover:bg-white/20 dark:hover:bg-white/15 bg-white/10 dark:bg-white/5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">About</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Passionate about creating amazing digital experiences. Specialized in React, Tailwind CSS, and modern web animations.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
