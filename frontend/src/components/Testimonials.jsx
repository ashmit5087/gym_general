import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Phyzique Pro completely transformed my squat. Hit a 400 lb PB after just 8 weeks on their program. Insane results.',
    name: 'MARCUS J.',
    tag: 'POWERLIFTER',
  },
  {
    quote:
      'Lost 22 lbs and gained visible muscle in 16 weeks. The coaches here actually care about your progress, not just collecting membership fees.',
    name: 'SARAH K.',
    tag: 'BODY RECOMP',
  },
  {
    quote:
      'The HIIT Inferno class is absolutely brutal — and I mean that in the best possible way. My conditioning went through the roof.',
    name: 'DARIUS W.',
    tag: 'HIIT INFERNO',
  },
  {
    quote:
      "As a competitive sprinter, this is the only gym that understands sports performance training. My 100m time dropped by 0.3 seconds.",
    name: 'ELENA P.',
    tag: 'ATHLETIC EDGE',
  },
  {
    quote:
      'Went from zero pull-ups to 20 strict reps. The calisthenics program is the real deal. No machines, just raw strength.',
    name: 'JORDAN M.',
    tag: 'CALISTHENICS',
  },
  {
    quote:
      'Best gym I\'ve ever been to. Equipment is always clean, staff is motivating, and the atmosphere pushes you to level up every visit.',
    name: 'ALEX T.',
    tag: 'PRO MEMBER',
  },
];

function TestimonialCard({ testimonial }) {
  return (
    <div className="flex-shrink-0 w-[380px] border border-white/5 bg-white/[0.02] p-8 mx-3 hover:border-primary/20 transition-all duration-500">
      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={14}
            className="text-primary fill-primary"
          />
        ))}
      </div>

      <p className="text-gray-300 text-sm leading-relaxed mb-6 font-body">
        "{testimonial.quote}"
      </p>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center font-heading font-bold text-xs text-primary">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <div className="font-heading font-bold text-sm tracking-wider">
            {testimonial.name}
          </div>
          <div className="font-heading text-[10px] uppercase tracking-[0.2em] text-primary">
            {testimonial.tag}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  // Double the array for infinite scroll
  const doubled = [...testimonials, ...testimonials];
  const reversed = [...doubled].reverse();

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 px-4"
      >
        <span className="font-heading text-xs uppercase tracking-[0.3em] text-primary mb-4 block">
          Real Results
        </span>
        <h2 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9]">
          WHAT THEY
          <br />
          <span className="text-primary">ACHIEVED</span>
        </h2>
        <p className="text-gray-400 text-base md:text-lg max-w-lg mx-auto mt-6 font-body">
          Over 5,000 members have transformed their bodies and minds here.
        </p>
      </motion.div>

      {/* Marquee Row 1 - Forward */}
      <div className="relative mb-6">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />
        <div className="flex animate-marquee marquee-track">
          {doubled.map((t, i) => (
            <TestimonialCard key={`fwd-${i}`} testimonial={t} />
          ))}
        </div>
      </div>

      {/* Marquee Row 2 - Reverse */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />
        <div className="flex animate-marquee-reverse marquee-track">
          {reversed.map((t, i) => (
            <TestimonialCard key={`rev-${i}`} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
