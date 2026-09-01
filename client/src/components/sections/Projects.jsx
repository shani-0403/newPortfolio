import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Calendar, ArrowRight, Cpu, CheckCircle2, Layers } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { useScrollReveal } from '../../hooks/useEffects';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Modal from '../ui/Modal';

const categories = ['All', 'Hardware & IoT', 'Software & Web'];

export default function Projects() {
  const { projects } = portfolioData;
  const [active, setActive] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category.toLowerCase().includes(active.toLowerCase().split(' ')[0]));

  return (
    <section id="projects" className="py-28 md:py-36 relative">
      <div className="container-main">
        <SectionHeading
          label="Featured Portfolios"
          title="Projects & Builds"
          subtitle="Autonomous hardware vehicles, interactive web applications, and developer productivity tools."
        />

        {/* Category Filters */}
        <div className="flex justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2.5 text-xs sm:text-sm font-bold rounded-full transition-all duration-300 cursor-pointer ${
                active === cat
                  ? 'bg-gradient-to-r from-accent-cyan to-accent-violet text-white shadow-xl shadow-accent-cyan/30 scale-105'
                  : 'text-text-secondary hover:text-text-primary glass hover:border-accent-cyan/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detail Modal */}
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject?.title}
        >
          {selectedProject && <ProjectDetailModalContent project={selectedProject} />}
        </Modal>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, onClick }) {
  const ref = useScrollReveal();
  const isHardware = project.category.includes('Hardware');

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="reveal"
    >
      <Card
        className="group cursor-pointer overflow-hidden p-0 border border-border hover:border-accent-cyan/50 transition-all duration-300 flex flex-col h-full bg-bg-card/85 shadow-xl hover:shadow-2xl hover:shadow-accent-cyan/15"
        onClick={onClick}
      >
        {/* Cover Image */}
        <div className="relative h-60 overflow-hidden bg-slate-950">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-95" />
          
          <div className="absolute top-4 left-4">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold glass text-text-primary border border-white/10 shadow">
              {project.date}
            </span>
          </div>

          <div className="absolute top-4 right-4">
            <Badge color={isHardware ? '#10b981' : '#06b6d4'}>
              {project.category}
            </Badge>
          </div>

          {project.coursework && (
            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs font-mono text-accent-cyan bg-bg-primary/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-accent-cyan/30 shadow">
                LPU Coursework (ECE279)
              </span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="font-display font-bold text-2xl mb-2 text-text-primary group-hover:text-accent-cyan transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-text-muted mb-5 font-mono">{project.subtitle}</p>

            {/* Bullet Highlights from CV */}
            <div className="space-y-3 mb-6">
              {project.bullets.slice(0, 2).map((b, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
                  <CheckCircle2 size={15} className="text-accent-cyan shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-border/60">
              {project.keyTechnologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-lg bg-bg-primary/70 text-text-secondary border border-border font-medium"
                >
                  {tech}
                </span>
              ))}
              {project.keyTechnologies.length > 4 && (
                <span className="text-xs px-2.5 py-1 rounded-lg text-text-muted">
                  +{project.keyTechnologies.length - 4} more
                </span>
              )}
            </div>

            {/* Footer Action */}
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-accent-cyan group-hover:text-accent-violet transition-colors">
              <span>View Full Specification</span>
              <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function ProjectDetailModalContent({ project }) {
  return (
    <div className="space-y-6">
      {/* Cover */}
      <div className="relative rounded-2xl overflow-hidden border border-border max-h-72 bg-slate-950">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <Badge color={project.category.includes('Hardware') ? '#10b981' : '#06b6d4'}>
            {project.category}
          </Badge>
        </div>
      </div>

      {/* Header Info */}
      <div>
        <div className="text-xs font-mono text-accent-cyan mb-1.5">{project.date} · {project.subtitle}</div>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-text-primary mb-2">{project.title}</h3>
        {project.coursework && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-accent-cyan/10 text-accent-cyan text-xs font-medium mb-3 border border-accent-cyan/30">
            <Cpu size={15} />
            {project.coursework}
          </div>
        )}
      </div>

      {/* Complete Project Bullets */}
      <div>
        <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-3 font-mono">
          Implementation & Engineering Scope
        </h4>
        <div className="space-y-3">
          {project.bullets.map((b, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-bg-primary/60 border border-border">
              <CheckCircle2 size={18} className="text-accent-emerald shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{b}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Technologies */}
      <div>
        <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-3 font-mono">
          Key Technologies & Hardware
        </h4>
        <div className="flex flex-wrap gap-2">
          {project.keyTechnologies.map((tech) => (
            <Badge key={tech} color="#06b6d4">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="pt-4 border-t border-border flex gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-xs sm:text-sm font-semibold text-text-primary hover:text-accent-cyan hover:border-accent-cyan/40 transition-all cursor-pointer"
          >
            <GithubIcon size={16} /> GitHub Repository
          </a>
        )}
      </div>
    </div>
  );
}
