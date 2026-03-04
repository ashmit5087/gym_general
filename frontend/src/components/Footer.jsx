import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';

const quickLinks = ['About', 'Programs', 'Pricing', 'Trainers', 'Blog'];
const programLinks = [
  'Powerlifting',
  'HIIT Inferno',
  'Body Recomp',
  'Athletic Edge',
  'Calisthenics',
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer id="footer" className="relative pt-24 md:pt-32 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      {/* Giant ghost text */}
      <div className="absolute top-8 left-0 right-0 flex justify-center overflow-hidden pointer-events-none select-none">
        <span className="font-heading font-black text-[8rem] md:text-[16rem] lg:text-[20rem] uppercase tracking-tighter text-white/[0.02] leading-none whitespace-nowrap">
          PHYZIQUE
        </span>
      </div>

      <div className="relative container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="font-heading font-black text-2xl tracking-wider mb-4">
              <span className="text-primary">PHYZIQUE</span> PRO
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 font-body">
              Where champions are built. Join the elite community that refuses to
              be average.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 border border-white/10 flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-all duration-300"
                  data-testid={`footer-social-${label.toLowerCase()}`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-[0.2em] mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-500 text-sm font-body hover:text-primary transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-[0.2em] mb-6">
              Programs
            </h4>
            <ul className="space-y-3">
              {programLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#programs"
                    className="text-gray-500 text-sm font-body hover:text-primary transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-[0.2em] mb-6">
              Contact
            </h4>
            <div className="space-y-3 text-gray-500 text-sm font-body mb-8">
              <p>1800 Iron Street, Los Angeles, CA 90001</p>
              <p>+1 (888) PRO-LIFT</p>
              <p>info@phyziquepro.com</p>
            </div>

            <h4 className="font-heading font-bold text-sm uppercase tracking-[0.2em] mb-4">
              Newsletter
            </h4>
            <form onSubmit={handleSubmit} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-grow bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary transition-colors font-body"
                data-testid="newsletter-email"
              />
              <button
                type="submit"
                className="bg-primary text-black px-4 py-3 hover:bg-primary/90 transition-all duration-300"
                data-testid="newsletter-submit"
              >
                {subscribed ? (
                  <span className="text-xs font-bold">✓</span>
                ) : (
                  <ArrowRight size={16} />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="text-primary text-xs mt-2 font-body">Subscribed!</p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs uppercase tracking-[0.15em] font-heading">
            © 2026 PHYZIQUE PRO GYM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-600 text-xs uppercase tracking-[0.15em] font-heading hover:text-primary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-600 text-xs uppercase tracking-[0.15em] font-heading hover:text-primary transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
