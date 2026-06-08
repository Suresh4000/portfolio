import { motion } from 'framer-motion'

export default function TrustedBy() {
  const clients = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'Digital Studio', logo: 'DS' },
    { name: 'Creative Labs', logo: 'CL' },
    { name: 'Innovation Hub', logo: 'IH' },
    { name: 'Startup Velocity', logo: 'SV' },
    { name: 'Brand Masters', logo: 'BM' },
  ]

  return (
    <section className="section-container border-t border-gray-200 dark:border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-center text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-12">
          Trusted By Leading Companies
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {clients.map((client, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center p-6 rounded-lg glass hover:bg-white/15 dark:hover:bg-white/10 transition-all"
            >
              <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm mb-2 mx-auto">
                  {client.logo}
                </div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {client.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
