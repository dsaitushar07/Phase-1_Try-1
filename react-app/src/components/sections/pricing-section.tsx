'use client'

import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'

export function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'lifetime'>('lifetime')

  const plans = [
    {
      name: 'Free Trial',
      tagline: 'Perfect to get started',
      price: 0,
      period: 'trial',
      credits: '100 Credits',
      icon: 'ph:rocket-launch-duotone',
      features: [
        { text: '2 Document uploads', included: true },
        { text: '3 AI quizzes', included: true },
        { text: 'Basic analytics', included: true },
        { text: 'MCQ & True/False', included: true },
        { text: 'No OCR', included: false },
        { text: 'No priority support', included: false },
      ],
      cta: 'Start Free Trial',
      featured: false,
    },
    {
      name: 'Early Backer',
      tagline: 'Limited time offer',
      price: 299,
      period: 'lifetime',
      credits: '1000 Credits/month',
      icon: 'ph:star-duotone',
      badge: 'Most Popular',
      savings: 'Save $1,000+ vs monthly',
      features: [
        { text: '1000 monthly credits', included: true },
        { text: 'Unlimited uploads', included: true },
        { text: 'All question types', included: true },
        { text: 'Advanced OCR', included: true },
        { text: 'AI evaluations', included: true },
        { text: 'Priority support', included: true },
        { text: 'Early features', included: true },
        { text: 'Exclusive badge', included: true },
      ],
      cta: 'Claim Lifetime Access',
      featured: true,
      urgency: 'Only 50 spots remaining',
    },
    {
      name: 'Credit Packs',
      tagline: 'Pay as you go',
      price: 0.01,
      period: 'credit',
      credits: 'Flexible Packages',
      icon: 'ph:coins-duotone',
      features: [
        { text: '500 credits - $5', included: true },
        { text: '1000 credits - $10', included: true },
        { text: '2500 credits - $20', included: true },
        { text: '5000 credits - $35', included: true },
        { text: 'Never expire', included: true },
        { text: 'All features', included: true },
        { text: 'Buy anytime', included: true },
      ],
      cta: 'Buy Credits',
      featured: false,
    },
  ]

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background -z-10" />
      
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
            <span className="text-sm font-semibold text-primary">Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that fits your learning needs
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Featured Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold shadow-lg flex items-center gap-2">
                    <Icon icon="ph:star-fill" className="w-4 h-4" />
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Card */}
              <motion.div
                whileHover={{ y: plan.featured ? -12 : -8 }}
                transition={{ duration: 0.3 }}
                className={`relative h-full p-8 rounded-3xl border-2 ${
                  plan.featured
                    ? 'border-primary bg-gradient-to-b from-primary/5 to-secondary/5 shadow-2xl'
                    : 'border-border bg-card hover:border-primary/50'
                } transition-all`}
              >
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-4">
                    <Icon icon={plan.icon} className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.tagline}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-2xl font-semibold text-muted-foreground">$</span>
                    <span className="text-5xl font-black">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  
                  {/* Credits Badge */}
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mt-4 ${
                    plan.featured
                      ? 'bg-gradient-to-r from-primary to-secondary text-white'
                      : 'bg-primary/10 text-primary'
                  }`}>
                    <Icon icon={plan.featured ? 'ph:infinity' : 'ph:coins'} className="w-4 h-4" />
                    <span className="text-sm font-semibold">{plan.credits}</span>
                  </div>

                  {/* Savings */}
                  {plan.savings && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-semibold mt-3">
                      <Icon icon="ph:fire" className="w-4 h-4" />
                      {plan.savings}
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className="flex items-start gap-3">
                      <Icon
                        icon={feature.included ? 'ph:check-circle-fill' : 'ph:x-circle-fill'}
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          feature.included ? 'text-green-500' : 'text-muted-foreground/50'
                        }`}
                      />
                      <span className={feature.included ? '' : 'text-muted-foreground/70'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  className={`w-full ${
                    plan.featured ? 'gradient-bg' : ''
                  }`}
                  variant={plan.featured ? 'default' : 'outline'}
                  size="lg"
                >
                  {plan.cta}
                  <Icon icon="ph:arrow-right" className="w-4 h-4 ml-2" />
                </Button>

                {/* Urgency */}
                {plan.urgency && (
                  <div className="flex items-center justify-center gap-2 mt-4 text-sm text-orange-600 dark:text-orange-400 font-semibold">
                    <Icon icon="ph:clock" className="w-4 h-4" />
                    {plan.urgency}
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Credit Usage Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="p-8 rounded-3xl bg-card border border-border">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Icon icon="ph:info-duotone" className="w-6 h-6 text-primary" />
              How Credits Work
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: 'ph:upload-duotone', label: 'Document Upload', cost: '50 credits' },
                { icon: 'ph:question-duotone', label: 'AI Quiz (10 questions)', cost: '30 credits' },
                { icon: 'ph:pen-duotone', label: 'Short Answer Evaluation', cost: '10 credits/question' },
                { icon: 'ph:video-duotone', label: 'YouTube Video Quiz', cost: '40 credits' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <Icon icon={item.icon} className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-sm mb-1">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.cost}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
