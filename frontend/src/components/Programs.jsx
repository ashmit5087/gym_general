import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Dumbbell, Flame, RefreshCw, Zap } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    tag: 'FEATURED STRENGTH',
    title: 'POWERLIFTING',
    description:
      'Build maximum raw strength with our structured 12-week powerlifting blocks. Squat, bench, deadlift — mastered.',
    duration: '12 WEEKS',
    level: 'INTERMEDIATE',
    featured: true,
  },
  {
    icon: Flame,
    tag: 'CARDIO',
    title: 'HIIT INFERNO',
    description:
      '45-minute high-intensity circuits designed to torch fat and skyrocket your conditioning in record time.',
    duration: '8 WEEKS',
    level: 'ALL LEVELS',
    featured: false,
  },
  {
    icon: RefreshCw,
    tag: 'TRANSFORMATION',
    title: 'BODY RECOMP',
    description:
      'Lose fat while building lean muscle simultaneously. The most efficient body transformation protocol available.',
    duration: '16 WEEKS',
    level: 'BEGINNER+',
    featured: false,
  },
  {
    icon: Zap,
    tag: 'PERFORMANCE',
    title: 'ATHLETIC EDGE',
    description:
      'Sport-specific training for explosive power, speed, and agility. Train like a professional athlete.',
    duration: '10 WEEKS',
    level: 'ADVANCED',
    featured: false,
  },
];

export default function Programs() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="programs" className="relative py-24 md:py-32 overflow-hidden">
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
            Training Programs
          </span>
          <h2 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9]">
            CHOOSE YOUR
            <br />
            <span className="text-primary">BATTLEGROUND</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative border bg-white/[0.02] p-8 md:p-10 transition-all duration-500 hover:border-primary/30 ${
                program.featured
                  ? 'border-primary/20 md:row-span-2'
                  : 'border-white/5'
              }`}
            >
              {/* Tag */}
              <div className="flex items-center gap-3 mb-6">
                <program.icon
                  size={18}
                  className="text-primary"
                />
                <span className="font-heading text-[10px] uppercase tracking-[0.25em] text-primary">
                  {program.tag}
                </span>
              </div>

              <h3 className="font-heading font-black text-2xl md:text-3xl uppercase tracking-wider mb-4">
                {program.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 font-body">
                {program.description}
              </p>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-[10px] font-heading uppercase tracking-[0.15em] text-gray-500 border border-white/10 px-3 py-1">
                  {program.duration}
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-[10px] font-heading uppercase tracking-[0.15em] text-gray-500">
                  {program.level}
                </span>
              </div>

              {/* CTA */}
              <button
                onClick={() => scrollTo('#pricing')}
                className={`font-heading font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all duration-300 ${
                  program.featured
                    ? 'bg-primary text-black px-6 py-3 hover:bg-primary/90'
                    : 'text-primary hover:gap-3'
                }`}
                data-testid={`program-${program.title.toLowerCase().replace(/\s/g, '-')}`}
              >
                {program.featured ? 'Enroll Now' : program.title === 'HIIT INFERNO' ? '' : ''}
                <ChevronRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
        >
          <button
            onClick={() => scrollTo('#pricing')}
            className="font-heading font-bold text-sm uppercase tracking-wider border border-white/20 text-white px-8 py-3.5 hover:border-primary hover:text-primary transition-all duration-300"
          >
            View All Programs
          </button>
          <button
            onClick={() => scrollTo('#pricing')}
            className="font-heading font-bold text-sm uppercase tracking-wider text-gray-500 hover:text-primary transition-all duration-300 flex items-center justify-center gap-2"
          >
            Membership Plans
            <ChevronRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
