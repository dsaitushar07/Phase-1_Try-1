'use client'

import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      icon: 'ph:magic-wand-duotone',
      title: 'AI Quiz Generation',
      description: 'Upload PDFs, notes, or documents and get intelligent, contextual quizzes instantly.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: 'ph:scan-duotone',
      title: 'OCR Technology',
      description: 'Process both typed and handwritten notes with advanced OCR capabilities.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: 'ph:chart-line-up-duotone',
      title: 'Smart Analytics',
      description: 'Track your progress with detailed insights and performance metrics.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: 'ph:stack-duotone',
      title: 'Multiple Formats',
      description: 'MCQs, True/False, Assertion-Reasoning - all question types covered.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: 'ph:lightning-duotone',
      title: 'Instant Feedback',
      description: 'Get detailed explanations and learn from mistakes immediately.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: 'ph:coins-duotone',
      title: 'Flexible Credits',
      description: 'Pay only for what you use with our transparent credit system.',
      color: 'from-indigo-500 to-purple-500',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary))_0.5px,transparent_0.5px)] bg-[size:24px_24px]" />
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-semibold text-primary">Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Everything You Need to <span className="gradient-text">Excel</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful AI-driven features designed to accelerate your learning journey
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative p-8 rounded-3xl bg-card border border-border hover:border-primary/50 hover:shadow-2xl transition-all"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="mb-6"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <Icon icon={feature.icon} className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Learn More Link */}
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-primary group/link">
                  Learn more
                  <Icon 
                    icon="ph:arrow-right" 
                    className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" 
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
