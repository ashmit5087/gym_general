import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618601559005-8f3ab15bd9a6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1920"
          alt="Gym background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/60 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/50 to-transparent" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-7xl text-center">
        {/* Welcome badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 border border-white/10 bg-white/5 backdrop-blur-sm px-4 py-2 mb-8"
        >
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="font-heading text-xs uppercase tracking-[0.2em] text-gray-300">
            Welcome to Phyzique Pro Gym
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.85] mb-6"
        >
          FORGE YOUR
          <br />
          <span className="text-primary">LEGACY</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10 font-body"
        >
          Where champions are built. Train harder, push limits, become
          unstoppable.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => scrollTo('#pricing')}
            className="font-heading font-bold text-sm uppercase tracking-wider bg-primary text-black px-10 py-4 hover:bg-primary/90 hover:scale-105 transition-all duration-300"
            data-testid="hero-cta-primary"
          >
            Join The Grind
          </button>
          <button
            onClick={() => scrollTo('#programs')}
            className="font-heading font-bold text-sm uppercase tracking-wider border border-white/20 text-white px-10 py-4 hover:border-primary hover:text-primary transition-all duration-300"
            data-testid="hero-cta-secondary"
          >
            Explore Programs
          </button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16 md:mt-24"
        >
          {[
            { value: '5K+', label: 'MEMBERS' },
            { value: '12+', label: 'YEARS' },
            { value: '50+', label: 'PROGRAMS' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading font-black text-3xl md:text-4xl text-primary">
                {stat.value}
              </div>
              <div className="font-heading text-xs uppercase tracking-[0.2em] text-gray-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-gray-600">
          Our Equipment & Facility
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-gray-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}
