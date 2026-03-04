import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'STARTER',
    price: 39,
    description: 'Perfect for beginners ready to build their foundation.',
    features: [
      'Full gym access',
      '2 group classes/week',
      'Locker room access',
      'Basic fitness assessment',
      'App access',
    ],
    cta: 'GET STARTED',
    featured: false,
  },
  {
    name: 'PRO',
    price: 79,
    description: 'Our most popular plan for serious training.',
    features: [
      'Full gym access 24/7',
      'Unlimited group classes',
      '1 PT session/month',
      'Advanced body analysis',
      'Priority equipment booking',
      'Nutrition guide',
      'Recovery zone access',
    ],
    cta: 'JOIN THE GRIND',
    featured: true,
  },
  {
    name: 'ELITE',
    price: 149,
    description: 'Total athlete transformation package.',
    features: [
      'Everything in PRO',
      '4 PT sessions/month',
      'Custom meal plan',
      'Sports massage (2x/mo)',
      'Supplement guidance',
      'Priority class booking',
      'Exclusive ELITE lounge',
      'Guest passes (2/mo)',
    ],
    cta: 'GO ELITE',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-primary mb-4 block">
            Membership Plans
          </span>
          <h2 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9]">
            INVEST IN YOUR
            <br />
            <span className="text-primary">GREATNESS</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-lg mx-auto mt-6 font-body">
            No excuses. No contracts. Just pure commitment to your transformation.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative flex flex-col border p-8 transition-all duration-500 ${
                tier.featured
                  ? 'border-primary/30 bg-primary/[0.03] animate-pulse-glow'
                  : 'border-white/5 bg-white/[0.02] hover:border-white/10'
              }`}
            >
              {/* Popular badge */}
              {tier.featured && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-primary text-black font-heading font-bold text-[10px] uppercase tracking-[0.2em] px-4 py-1">
                  Most Popular
                </div>
              )}

              <div className="mb-6 pt-2">
                <h3 className="font-heading font-bold text-sm uppercase tracking-[0.2em] text-gray-400 mb-2">
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-heading font-black text-5xl text-white">
                    ${tier.price}
                  </span>
                  <span className="text-gray-500 text-sm font-body">/mo</span>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-8 font-body">
                {tier.description}
              </p>

              {/* Features */}
              <div className="space-y-3 mb-10 flex-grow">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check
                      size={14}
                      className={tier.featured ? 'text-primary' : 'text-gray-600'}
                    />
                    <span className="text-gray-300 text-sm font-body">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                className={`w-full font-heading font-bold text-sm uppercase tracking-wider py-4 transition-all duration-300 hover:scale-[1.02] ${
                  tier.featured
                    ? 'bg-primary text-black hover:bg-primary/90'
                    : 'border border-white/10 text-white hover:border-primary hover:text-primary'
                }`}
                data-testid={`pricing-${tier.name.toLowerCase()}`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-gray-600 text-xs uppercase tracking-[0.2em] font-heading mt-12"
        >
          No lock-in contracts. Cancel anytime. 7-day free trial included.
        </motion.p>
      </div>
    </section>
  );
}
