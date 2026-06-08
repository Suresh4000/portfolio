import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function FAQ() {
  const [expanded, setExpanded] = useState(null)

  const faqs = [
    {
      question: 'What is your typical project timeline?',
      answer: 'Project timelines vary based on complexity. A standard website takes 6-12 weeks, while React applications typically take 12-20 weeks. I always provide a detailed project plan upfront.'
    },
    {
      question: 'Do you offer post-launch support?',
      answer: 'Yes! I offer ongoing maintenance packages including bug fixes, updates, and performance optimization. All clients receive 30 days of free support after launch.'
    },
    {
      question: 'What is your payment structure?',
      answer: 'I work with a 50% upfront deposit and 50% upon completion. For larger projects, I offer milestone-based payments. I accept all major payment methods.'
    },
    {
      question: 'Can you help with SEO and performance optimization?',
      answer: 'Absolutely. SEO and performance optimization are core parts of my development process. I ensure all websites are mobile-friendly, fast-loading, and search engine optimized.'
    },
    {
      question: 'Do you work with existing codebases?',
      answer: 'Yes, I have extensive experience working with legacy code, refactoring, and integrating with existing systems. I can audit and improve your current codebase.'
    },
    {
      question: 'What WordPress plugins do you specialize in?',
      answer: 'I work with WooCommerce, Elementor, Advanced Custom Fields, Yoast SEO, and many others. I also develop custom plugins tailored to specific client needs.'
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
        <div className="max-w-3xl mx-auto mb-10">
          <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-3 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
            Frequently Asked
          </h2>
          <p className="text-gray-700 dark:text-gray-400">Common Questions</p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 5 }}
            >
              <button
                onClick={() => setExpanded(expanded === idx ? null : idx)}
                className="w-full text-left p-6 rounded-xl glass hover:bg-white/15 dark:hover:bg-white/10 flex justify-between items-center group"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: expanded === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </motion.div>
              </button>

              <AnimatePresence>
                {expanded === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-white/5 dark:bg-white/5 border-t border-gray-200 dark:border-gray-800">
                      <p className="text-gray-700 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-10 p-8 text-center rounded-2xl glass hover:bg-white/15 dark:hover:bg-white/10"
        >
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Get in touch with me directly for a personalized consultation.
          </p>
          <button className="btn-primary">
            Schedule a Call
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}
