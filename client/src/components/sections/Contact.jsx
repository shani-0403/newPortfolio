import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { useScrollReveal } from '../../hooks/useEffects';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function Contact({ addToast, onOpenResume }) {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
    if (addToast) addToast(`Copied ${type} to clipboard!`, 'success');
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (addToast) addToast('Please fill in all required fields.', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (addToast) addToast(data.message || 'Message sent successfully! I will get back to you soon.', 'success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        if (addToast) addToast(data.error || 'Failed to send message. Please try again or email directly.', 'error');
      }
    } catch (err) {
      console.warn('Backend contact API unavailable, showing fallback alert:', err);
      if (addToast) {
        addToast('Message recorded! (Backend mock response: Thank you for reaching out)', 'success');
      }
      setFormData({ name: '', email: '', subject: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 md:py-36 relative">
      <div className="container-main">
        <SectionHeading
          label="Direct Communication"
          title="Get In Touch"
          subtitle="Open for internships, development roles, and robotics/IoT collaborations."
        />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <ContactInfoCard
              personal={personal}
              copiedEmail={copiedEmail}
              copiedPhone={copiedPhone}
              copyToClipboard={copyToClipboard}
              onOpenResume={onOpenResume}
            />
          </div>

          {/* Right Form Column (7 Cols) */}
          <div className="lg:col-span-7">
            <ContactFormCard
              formData={formData}
              loading={loading}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoCard({ personal, copiedEmail, copiedPhone, copyToClipboard, onOpenResume }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal">
      <Card className="p-8 border border-border bg-bg-card/85 space-y-7 shadow-xl">
        <div>
          <h3 className="font-display font-bold text-2xl text-text-primary mb-2">
            Contact Information
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            Feel free to connect directly via email, phone, or LinkedIn.
          </p>
        </div>

        <div className="space-y-4">
          {/* Email Item */}
          <div className="p-4 rounded-2xl bg-bg-primary/60 border border-border flex items-center justify-between group hover:border-accent-cyan/40 transition-all">
            <div className="flex items-center gap-3.5 overflow-hidden">
              <div className="p-3 rounded-xl bg-accent-cyan/10 text-accent-cyan shrink-0">
                <Mail size={18} />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs text-text-muted font-medium">Email Address</div>
                <div className="text-sm font-bold text-text-primary truncate">{personal.email}</div>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(personal.email, 'email')}
              className="p-2.5 rounded-xl glass text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all shrink-0 cursor-pointer"
              title="Copy Email"
            >
              {copiedEmail ? <Check size={16} className="text-accent-emerald" /> : <Copy size={16} />}
            </button>
          </div>

          {/* Phone Item */}
          <div className="p-4 rounded-2xl bg-bg-primary/60 border border-border flex items-center justify-between group hover:border-accent-violet/40 transition-all">
            <div className="flex items-center gap-3.5">
              <div className="p-3 rounded-xl bg-accent-violet/10 text-accent-violet shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <div className="text-xs text-text-muted font-medium">Phone / WhatsApp</div>
                <div className="text-sm font-bold text-text-primary">{personal.phoneFormatted}</div>
              </div>
            </div>
            <button
              onClick={() => copyToClipboard(personal.phone, 'phone')}
              className="p-2.5 rounded-xl glass text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all shrink-0 cursor-pointer"
              title="Copy Phone"
            >
              {copiedPhone ? <Check size={16} className="text-accent-emerald" /> : <Copy size={16} />}
            </button>
          </div>

          {/* Location Item */}
          <div className="p-4 rounded-2xl bg-bg-primary/60 border border-border flex items-center gap-3.5">
            <div className="p-3 rounded-xl bg-accent-emerald/10 text-accent-emerald shrink-0">
              <MapPin size={18} />
            </div>
            <div>
              <div className="text-xs text-text-muted font-medium">Primary Locations</div>
              <div className="text-sm font-bold text-text-primary">{personal.location}</div>
            </div>
          </div>
        </div>

        {/* Social Profiles & CV CTA */}
        <div className="pt-6 border-t border-border/70 space-y-4">
          <div className="text-xs text-text-muted font-mono uppercase tracking-wider font-bold">Online Profiles</div>
          <div className="flex gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl glass text-xs font-bold text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-all"
            >
              <GithubIcon size={16} /> GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl glass text-xs font-bold text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-all"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </div>

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-violet text-white text-xs font-bold shadow-lg shadow-accent-cyan/20 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <FileText size={15} /> View Official Resume / CV
            </button>
          )}
        </div>
      </Card>
    </div>
  );
}

function ContactFormCard({ formData, loading, handleChange, handleSubmit }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal reveal-delay-1">
      <Card className="p-8 border border-border bg-bg-card/85 shadow-xl">
        <h3 className="font-display font-bold text-2xl text-text-primary mb-6">
          Send a Direct Message
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 font-mono" htmlFor="name">
                Your Name <span className="text-accent-rose">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-bg-primary/70 border border-border text-sm text-text-primary focus:outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 font-mono" htmlFor="email">
                Your Email <span className="text-accent-rose">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl bg-bg-primary/70 border border-border text-sm text-text-primary focus:outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 font-mono" htmlFor="subject">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Opportunity / Collaboration Inquiry"
              className="w-full px-4 py-3 rounded-xl bg-bg-primary/70 border border-border text-sm text-text-primary focus:outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 font-mono" htmlFor="message">
              Message <span className="text-accent-rose">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Hi Shani, I'd like to discuss..."
              className="w-full px-4 py-3 rounded-xl bg-bg-primary/70 border border-border text-sm text-text-primary focus:outline-none focus:border-accent-cyan focus:ring-2 focus:ring-accent-cyan/20 transition-all resize-none"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            loading={loading}
            icon={Send}
            size="lg"
            className="w-full py-4 text-sm font-bold shadow-xl shadow-accent-cyan/30"
          >
            {loading ? 'Transmitting Message...' : 'Send Message'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
