import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc',
      content: 'Working with this developer transformed our online presence. Sales increased by 250% in just 6 months. Highly recommend!',
      rating: 5,
      image: 'SJ'
    },
    {
      name: 'Mike Chen',
      role: 'Marketing Director, Digital Studio',
      content: 'The attention to detail and understanding of user experience is exceptional. Our conversion rate improved dramatically.',
      rating: 5,
      image: 'MC'
    },
    {
      name: 'Emma Wilson',
      role: 'Founder, Creative Agency',
      content: 'Beyond just development, this is a true strategic partner who understands business goals. A rare find in this industry.',
      rating: 5,
      image: 'EW'
    },
    {
      name: 'David Kumar',
      role: 'CTO, SaaS Startup',
      content: 'Delivered a React application that exceeded all expectations. Clean code, great communication, and delivered on time.',
      rating: 5,
      image: 'DK'
    },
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
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-3 bg-gradient-to-r from-pink-600 to-purple-600 dark:from-pink-400 dark:to-purple-400 bg-clip-text text-transparent">
            What Clients Say
          </h2>
          <p className="text-gray-700 dark:text-gray-400">Social Proof & Reviews</p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl glass hover:bg-white/15 dark:hover:bg-white/10 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-gray-400 text-lg leading-relaxed flex-grow italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200 dark:border-gray-800">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-16 p-12 rounded-2xl bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">150+</p>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">Happy Clients</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">4.9/5</p>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">Avg Rating</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">300+</p>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">Projects</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">98%</p>
            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">Retention</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
