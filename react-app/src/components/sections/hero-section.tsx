'use client'

import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { Button } from '@/components/ui/button'
import { scrollToSection } from '@/lib/utils'
import dynamic from 'next/dynamic'

const Lottie = dynamic(() => import('lottie-react'), { ssr: false })

export function HeroSection() {
  const stats = [
    { icon: 'ph:users-duotone', value: '10,000+', label: 'Active Students' },
    { icon: 'ph:brain-duotone', value: '50K+', label: 'Quizzes Generated' },
    { icon: 'ph:star-duotone', value: '95%', label: 'Success Rate' },
  ]

  const floatingBadges = [
    { icon: 'ph:check-circle-duotone', text: 'Instant Feedback', delay: 0 },
    { icon: 'ph:chart-line-up-duotone', text: 'Track Progress', delay: 0.2 },
    { icon: 'ph:trophy-duotone', text: '97% Accuracy', delay: 0.4 },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
        
        {/* Animated Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/20 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                              linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow" />
                <span className="text-sm font-medium">AI-Powered Learning Revolution</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight"
            >
              Transform Your{' '}
              <span className="gradient-text">Exam Preparation</span> with AI
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl"
            >
              Upload your study materials and let our advanced AI generate personalized quizzes 
              in seconds. Smart, adaptive, and designed to help you ace every exam.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection('pricing')}
                className="gradient-bg text-base group"
              >
                Start Learning Free
                <Icon 
                  icon="ph:arrow-right" 
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" 
                />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('how-it-works')}
                className="text-base"
              >
                <Icon icon="ph:play-circle-duotone" className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                    <Icon icon={stat.icon} className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative p-6 rounded-3xl bg-card border border-border shadow-2xl">
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">AI Quiz Generator</span>
              </div>

              {/* Quiz Content */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    Q1
                  </div>
                  <p className="font-medium pt-1">What is the capital of France?</p>
                </div>

                <div className="space-y-2 ml-11">
                  <motion.div
                    className="p-3 rounded-xl bg-muted/50 border border-border cursor-pointer hover:border-primary/50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-sm">A. London</span>
                  </motion.div>
                  <motion.div
                    className="p-3 rounded-xl bg-primary/10 border-2 border-primary relative"
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="text-sm font-medium text-primary">B. Paris</span>
                    <Icon 
                      icon="ph:check-circle-fill" 
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" 
                    />
                  </motion.div>
                  <motion.div
                    className="p-3 rounded-xl bg-muted/50 border border-border cursor-pointer hover:border-primary/50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-sm">C. Berlin</span>
                  </motion.div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2 pt-4">
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full gradient-bg"
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">3 of 4 completed</p>
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            {floatingBadges.map((badge, index) => (
              <motion.div
                key={badge.text}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + badge.delay }}
                className={`absolute ${
                  index === 0 ? 'top-0 -right-4' :
                  index === 1 ? 'bottom-1/3 -right-8' :
                  'bottom-0 -left-4'
                } px-4 py-2 rounded-full bg-card border border-border shadow-lg flex items-center gap-2 animate-float`}
                style={{ animationDelay: `${badge.delay}s` }}
              >
                <Icon icon={badge.icon} className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold whitespace-nowrap">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
