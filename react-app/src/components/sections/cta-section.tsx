'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('success')
      setEmail('')
      setTimeout(() => setStatus('idle'), 3000)
    } else {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent -z-10" />
      
      {/* Animated Orbs */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-white/10 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Ready to Transform Your Learning?
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Join thousands of students who are already acing their exams with AI-powered preparation
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/95 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              />
              <Button
                type="submit"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold px-8"
              >
                Get Started Free
                <Icon icon="ph:arrow-right" className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Status Messages */}
            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-white/90 flex items-center justify-center gap-2"
              >
                <Icon icon="ph:check-circle-fill" className="w-5 h-5" />
                Success! Check your email to get started.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-red-200 flex items-center justify-center gap-2"
              >
                <Icon icon="ph:warning-circle-fill" className="w-5 h-5" />
                Please enter a valid email address.
              </motion.p>
            )}

            {/* Trust Note */}
            {status === 'idle' && (
              <p className="mt-4 text-sm text-white/70 flex items-center justify-center gap-2">
                <Icon icon="ph:shield-check-duotone" className="w-5 h-5" />
                No credit card required • 100 free credits
              </p>
            )}
          </form>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {[
              { icon: 'ph:check-circle-duotone', text: 'Free Trial' },
              { icon: 'ph:lock-duotone', text: 'Secure' },
              { icon: 'ph:clock-duotone', text: 'Cancel Anytime' },
            ].map((badge) => (
              <motion.div
                key={badge.text}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 text-white/90 font-semibold"
              >
                <Icon icon={badge.icon} className="w-6 h-6" />
                <span>{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
