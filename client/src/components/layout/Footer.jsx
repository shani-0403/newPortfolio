import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { portfolioData } from '../../data/portfolioData';

export default function Footer() {
  const { personal, socialLinks } = portfolioData;
  const year = new Date().getFullYear();

  const renderIcon = (name) => {
    if (name === 'GitHub') return <GithubIcon size={18} />;
    if (name === 'LinkedIn') return <LinkedinIcon size={18} />;
    return <Mail size={18} />;
  };

  return (
    <footer className="border-t border-border py-10 mt-20">
      <div className="container-main">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center text-white font-display font-bold text-xs">
              SC
            </div>
            <p className="text-sm text-text-secondary">
              &copy; {year} {personal.name}. Built with{' '}
              <Heart size={12} className="inline text-accent-rose fill-accent-rose" /> using React & Express.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-text-muted hover:text-accent-cyan hover:bg-bg-card transition-all"
                aria-label={link.name}
              >
                {renderIcon(link.name)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
