import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Sparkles, FileText, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { portfolioData } from '../../data/portfolioData';
import Button from '../ui/Button';

const roles = [
  'B.Tech CSE Undergraduate',
  'Software & Python Developer',
  'Arduino & Hardware Robotics Builder',
  '50+ DSA Problems Solved',
];

export default function Hero({ onOpenResume }) {
  const { personal, stats } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 35 : 70;

    if (!isDeleting && displayText === current) {
      const pause = setTimeout(() => setIsDeleting(true), 2200);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText(prev =>
        isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background Mesh */}
      <div className="mesh-gradient" />

      <div className="container-main">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            {/* Live Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs md:text-sm text-accent-emerald mb-6 border border-accent-emerald/30 shadow-sm shadow-accent-emerald/10"
            >
              <span className="pulse-dot" />
              <span className="font-medium">{personal.availability}</span>
            </motion.div>

            {/* Name */}
            <h1 className="mb-3 tracking-tight font-extrabold">
              <span className="text-text-secondary text-lg md:text-xl font-mono block mb-1 tracking-wider uppercase">
                Hello, I am
              </span>
              <span className="gradient-text text-4xl sm:text-5xl md:text-6xl font-display">
                {personal.name}
              </span>
            </h1>

            {/* Typewriter Role */}
            <div className="flex items-center gap-2.5 mb-6 min-h-[36px]">
              <div className="p-1.5 rounded-lg bg-accent-violet/10 text-accent-violet">
                <Sparkles size={18} />
              </div>
              <span className="text-lg md:text-2xl font-display font-semibold text-text-primary">
                {displayText}
              </span>
              <span className="typewriter-cursor" />
            </div>

            {/* University & Degree Callout */}
            <div className="p-4 rounded-2xl glass border border-white/10 mb-6 bg-gradient-to-r from-bg-card to-bg-card/40">
              <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                Computer Science and Engineering undergraduate at{' '}
                <strong className="text-accent-cyan font-semibold">{personal.university}</strong> (Phagwara, Punjab).
                Creator of the <span className="text-accent-emerald font-medium">Bluetooth Controlled Remote Car</span> (ECE279) and certified by <span className="text-accent-violet font-medium">Infosys Springboard</span> & <span className="text-accent-amber font-medium">I am NeoColab</span>.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3.5 mb-8">
              <Button href="#projects" size="lg" className="shadow-lg shadow-accent-cyan/25">
                Explore Projects
              </Button>
              <Button
                onClick={onOpenResume}
                variant="secondary"
                size="lg"
                icon={FileText}
                className="border-border hover:border-accent-cyan/40"
              >
                View & Download CV
              </Button>
            </div>

            {/* Social & Contact Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border/60">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass text-xs font-medium text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-all cursor-pointer"
              >
                <GithubIcon size={16} />
                <span>github.com/shani-0403</span>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass text-xs font-medium text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-all cursor-pointer"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass text-xs font-medium text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-all cursor-pointer"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>

              <div className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-text-muted">
                <MapPin size={14} className="text-accent-rose" />
                <span>{personal.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right — Profile Photo & Quick Metrics (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center"
          >
            {/* Real Profile Avatar Frame with glowing rings */}
            <div className="relative mb-6 group">
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-3xl overflow-hidden border-2 border-accent-cyan/30 shadow-2xl shadow-accent-cyan/20 p-1 bg-gradient-to-br from-accent-cyan/20 via-transparent to-accent-violet/20">
                <img
                  src={personal.avatar}
                  alt={personal.displayName}
                  className="w-full h-full object-cover rounded-[22px] group-hover:scale-105 transition-transform duration-500"
                  loading="eager"
                />
              </div>

              {/* Floating verified badge */}
              <div className="absolute -bottom-3 -right-2 px-3 py-1 rounded-xl glass border border-accent-cyan/40 text-xs font-semibold text-accent-cyan flex items-center gap-1.5 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                Verified Student
              </div>

              {/* Decorative aura rings */}
              <div className="absolute -inset-3 rounded-3xl border border-accent-cyan/15 -z-10 animate-[pulse_6s_ease-in-out_infinite]" />
              <div className="absolute -inset-6 rounded-3xl border border-accent-violet/10 -z-10" />
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass rounded-xl p-3.5 text-center border border-border hover:border-accent-cyan/40 transition-all hover:scale-[1.02]"
                >
                  <div className="text-xl md:text-2xl font-display font-bold gradient-text">{stat.value}</div>
                  <div className="text-[11px] text-text-muted mt-0.5 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hidden lg:flex justify-center mt-12"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-2 text-text-muted hover:text-accent-cyan transition-colors"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase">Scroll To Explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown size={15} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
