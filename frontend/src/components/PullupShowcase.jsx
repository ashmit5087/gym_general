import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, CheckCircle } from 'lucide-react';

const stats = [
  { value: '8 Weeks', label: 'PROGRAM DURATION' },
  { value: '3x/Week', label: 'TRAINING FREQUENCY' },
  { value: '100+', label: 'MOVEMENTS COVERED' },
  { value: 'All Levels', label: 'WELCOME HERE' },
];

const features = [
  'Full-body compound movement mastery',
  'Progressive overload principles',
  'Grip, core, and shoulder stability',
];

export default function PullupShowcase() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="showcase" className="relative py-24 md:py-32 overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1669323149885-6bda5714e85b?crop=entropy&cs=srgb&fm=jpg&q=85&w=900"
                alt="Athlete doing pull ups"
                className="w-full h-[500px] md:h-[650px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

              {/* Overlay badges */}
              <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                <span className="bg-primary/10 border border-primary/30 text-primary font-heading text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
                  Calisthenics Elite Training
                </span>
                <span className="bg-white/5 border border-white/10 text-white font-heading text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
                  Raw Power Series
                </span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="font-heading text-xs uppercase tracking-[0.3em] text-primary mb-4 block">
              Training Programs
            </span>
            <h2 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] mb-6">
              MASTER
              <br />
              <span className="text-primary">YOUR BODY</span>
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 font-body">
              The pull-up bar separates the committed from the casual. Our
              calisthenics program builds raw, functional strength that translates
              to every area of your life.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-white/5 bg-white/[0.02] p-4"
                >
                  <div className="font-heading font-bold text-lg text-primary">
                    {stat.value}
                  </div>
                  <div className="font-heading text-[10px] uppercase tracking-[0.15em] text-gray-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Feature List */}
            <div className="space-y-3 mb-10">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-primary flex-shrink-0" />
                  <span className="text-gray-300 text-sm font-body">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo('#programs')}
                className="font-heading font-bold text-sm uppercase tracking-wider bg-primary text-black px-8 py-3.5 hover:bg-primary/90 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                data-testid="showcase-cta"
              >
                Start Training
                <ChevronRight size={16} />
              </button>
              <button
                onClick={() => scrollTo('#programs')}
                className="font-heading font-bold text-sm uppercase tracking-wider border border-white/20 text-white px-8 py-3.5 hover:border-primary hover:text-primary transition-all duration-300"
              >
                Training Programs
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
