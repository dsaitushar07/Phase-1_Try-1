'use client'

import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Medical Student, Harvard',
      avatar: 'SJ',
      rating: 5,
      text: 'ABCD Exam revolutionized my study routine. The AI-generated quizzes are incredibly accurate and helped me improve my scores by 25%. Best investment I\'ve made!',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Raj Patel',
      role: 'CPA Candidate, India',
      avatar: 'RP',
      rating: 5,
      text: 'The OCR feature is pure magic! I can upload photos of my handwritten notes and get quizzes instantly. The lifetime plan was worth every penny.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Emily Chen',
      role: 'Software Engineer, Google',
      avatar: 'EC',
      rating: 5,
      text: 'As a working professional, I needed flexibility. The credit system is perfect, and the analytics help me focus on weak areas. Highly recommend!',
      gradient: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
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
            <span className="text-sm font-semibold text-primary">Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Loved by <span className="gradient-text">Students</span> Worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our users have to say
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/50 hover:shadow-2xl transition-all">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Icon
                      key={i}
                      icon="ph:star-fill"
                      className="w-5 h-5 text-yellow-500"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white font-bold text-lg">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>

                {/* Quote Icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon icon="ph:quotes-duotone" className="w-12 h-12 text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
