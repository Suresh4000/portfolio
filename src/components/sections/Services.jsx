import { motion } from 'framer-motion'
import { Code, Palette, Zap, Smartphone, Target, Wrench } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Code,
      title: 'React Development',
      description: 'Custom React.js applications with modern tooling and best practices.',
      color: 'from-blue-600 to-blue-500',
      size: 'col-span-full md:col-span-2 row-span-2'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Premium interface design with conversion-focused strategies.',
      color: 'from-purple-600 to-purple-500',
      size: 'col-span-full md:col-span-2'
    },
    {
      icon: Wrench,
      title: 'Front-End Optimization',
      description: 'Performance tuning and modern best practices.',
      color: 'from-cyan-600 to-cyan-500',
      size: 'col-span-full md:col-span-2'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Website speed optimization and SEO.',
      color: 'from-yellow-600 to-yellow-500',
      size: 'col-span-full md:col-span-1'
    },
    {
      icon: Target,
      title: 'CRO',
      description: 'Conversion rate optimization strategies.',
      color: 'from-pink-600 to-pink-500',
      size: 'col-span-full md:col-span-1'
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Mobile-first approach for all devices.',
      color: 'from-green-600 to-green-500',
      size: 'col-span-full md:col-span-2'
    },
  ]

  return (
    <section className="section-container py-12 md:py-16 border-t border-gray-200 dark:border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-3 bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent">
            Services
          </h2>
          <p className="text-gray-700 dark:text-gray-400">What I Offer</p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-max">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`${service.size} p-6 rounded-xl glass hover:bg-white/15 dark:hover:bg-white/10 group cursor-pointer`}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-space-grotesk mb-2 text-gray-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
