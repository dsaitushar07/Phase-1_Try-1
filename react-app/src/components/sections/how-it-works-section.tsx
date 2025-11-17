'use client'

import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const steps = [
    {
      number: '01',
      icon: 'ph:upload-duotone',
      title: 'Upload Your Materials',
      description: 'Drop your PDFs, documents, or handwritten notes. Our AI processes any format up to 25MB with advanced OCR technology.',
      features: ['PDF Support', 'OCR Enabled', 'Page Selection'],
      iconColor: 'from-blue-500 to-cyan-500',
    },
    {
      number: '02',
      icon: 'ph:magic-wand-duotone',
      title: 'AI Generates Quizzes',
      description: 'Choose your preferences and watch AI create personalized quizzes. Select difficulty, question types, and quantity.',
      features: ['Custom Difficulty', 'Multiple Types', 'Instant Generation'],
      iconColor: 'from-purple-500 to-pink-500',
    },
    {
      number: '03',
      icon: 'ph:graduation-cap-duotone',
      title: 'Master & Track',
      description: 'Take quizzes, get instant feedback, and track your improvement. Review analytics to focus on weak areas.',
      features: ['Real-time Feedback', 'Progress Tracking', 'Performance Insights'],
      iconColor: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section id="how-it-works" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-semibold text-primary">How It Works</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Three Steps to <span className="gradient-text">Mastery</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Start your journey to exam success in minutes
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-16 last:mb-0"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-32 w-0.5 h-24 bg-gradient-to-b from-primary via-secondary to-accent -translate-x-1/2 hidden lg:block" />
              )}

              <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Content Side */}
                <div className={index % 2 === 1 ? 'lg:order-2 lg:pl-16' : 'lg:pr-16'}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-8 rounded-3xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all"
                  >
                    {/* Step Number */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-6xl font-black text-primary/20">
                        {step.number}
                      </div>
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.iconColor} flex items-center justify-center`}>
                        <Icon icon={step.icon} className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {step.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {step.features.map((feature) => (
                        <div
                          key={feature}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20"
                        >
                          <Icon icon="ph:check" className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Visual Side */}
                <div className={index % 2 === 1 ? 'lg:order-1 lg:pr-16' : 'lg:pl-16'}>
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 border-2 border-dashed border-primary/30 flex items-center justify-center"
                  >
                    <Icon icon={step.icon} className="w-32 h-32 text-primary/40" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
