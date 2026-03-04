import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Dumbbell, Bike, Shield } from 'lucide-react';

function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// SVG Dumbbell for animation
function FloatingDumbbell() {
  return (
    <motion.svg
      animate={{
        y: [0, -15, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      width="280"
      height="80"
      viewBox="0 0 280 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="opacity-20"
    >
      {/* Left weight */}
      <rect x="10" y="15" width="20" height="50" rx="3" fill="#00F0FF" />
      <rect x="35" y="10" width="15" height="60" rx="3" fill="#00F0FF" />
      <rect x="55" y="20" width="10" height="40" rx="2" fill="#00F0FF" />
      {/* Bar */}
      <rect x="65" y="35" width="150" height="10" rx="5" fill="#00F0FF" />
      {/* Right weight */}
      <rect x="215" y="20" width="10" height="40" rx="2" fill="#00F0FF" />
      <rect x="230" y="10" width="15" height="60" rx="3" fill="#00F0FF" />
      <rect x="250" y="15" width="20" height="50" rx="3" fill="#00F0FF" />
    </motion.svg>
  );
}

const stats = [
  { value: 5000, suffix: '+', label: 'ACTIVE MEMBERS' },
  { value: 12, suffix: ' Yrs', label: 'IN THE GAME' },
  { value: 50, suffix: '+', label: 'PROGRAMS' },
  { value: 99, suffix: '%', label: 'SUCCESS RATE' },
];

const facilities = [
  {
    icon: Dumbbell,
    title: 'FREE WEIGHTS ZONE',
    description:
      'Fully stocked with Olympic barbells, dumbbells up to 150 lbs, and premium benches.',
  },
  {
    icon: Bike,
    title: 'CARDIO DECK',
    description:
      '60+ machines including treadmills, assault bikes, rowers, and ski ergs.',
  },
  {
    icon: Shield,
    title: 'POWER RACKS',
    description:
      '12 dedicated squat racks with safety spotters for maximum heavy lifts.',
  },
];

export default function Equipment() {
  return (
    <section id="equipment" className="relative py-24 md:py-32 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-xs uppercase tracking-[0.3em] text-primary mb-4 block">
            Our Equipment & Facility
          </span>
          <h2 className="font-heading font-black text-4xl md:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9]">
            ELITE-GRADE
            <br />
            <span className="text-primary">IRON PARADISE</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mt-6 font-body">
            State-of-the-art equipment, premium flooring, and an atmosphere that
            pushes you to your absolute limit every session.
          </p>
        </motion.div>

        {/* Floating Dumbbell */}
        <div className="flex justify-center mb-16">
          <FloatingDumbbell />
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center border border-white/5 bg-white/[0.02] p-6"
            >
              <div className="font-heading font-black text-3xl md:text-4xl text-primary">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-heading text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Facility Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {facilities.map((facility, i) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group border border-white/5 bg-white/[0.02] p-8 hover:border-primary/30 transition-all duration-500"
            >
              <facility.icon
                size={32}
                className="text-primary mb-5 group-hover:scale-110 transition-transform duration-300"
              />
              <h3 className="font-heading font-bold text-xl uppercase tracking-wider mb-3">
                {facility.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-body">
                {facility.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
