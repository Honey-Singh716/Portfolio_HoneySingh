// src/components/sections/Contact.tsx
import { motion } from 'framer-motion';
import { FadeInView } from '@/components/animations/FadeInView';
import { profile } from '@/data/profile';
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  FileText,
  ArrowUpRight,
} from 'lucide-react';

function extractInstagramHandle(url: string): string {
  const cleaned = url
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .split(/[/?#]/)[0];
  return cleaned || 'Instagram';
}

const contactLinks = [
  {
    icon: Github,
    label: 'GitHub',
    value: 'Honey-Singh716',
    href: profile.social.github,
    accent: '#f0f0f5',
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'honey-singh-in',
    href: profile.social.linkedin,
    accent: '#4f8ef7',
    external: true,
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: extractInstagramHandle(profile.social.instagram),
    href: profile.social.instagram,
    accent: '#e1306c',
    external: true,
  },
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    accent: '#7c5cbf',
  },
  {
    icon: FileText,
    label: 'Resume',
    value: 'Download PDF',
    href: profile.resumeUrl,
    accent: '#4f8ef7',
    download: true,
  },
];

export function Contact() {
  const activeContactLinks = contactLinks.filter(
    (link) => link.label !== 'Resume' || profile.showResume
  );

  return (
    <section id="contact" className="py-24 lg:py-32 section-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-14">
          {/* Portrait Avatar */}
          {profile.showPhoto && (
            <FadeInView className="shrink-0">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden bg-bg-card shadow-[0_0_50px_rgba(124,92,191,0.22)]">
                <img
                  src={profile.contactPhoto}
                  alt={profile.name}
                  loading="lazy"
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </div>
            </FadeInView>
          )}

          {/* Heading & Contact Cards */}
          <div className="flex-1 min-w-0 w-full">
            <FadeInView className="text-center lg:text-left">
              <p className="font-mono text-xs text-accent-violet tracking-widest uppercase mb-3">
                Contact
              </p>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-text-primary leading-tight mb-4">
                Let's <span className="gradient-text">Connect</span>
              </h2>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                I'm always open to internship opportunities, interesting projects, and conversations about software, AI, and engineering.
              </p>
              <div className="w-10 h-[3px] rounded-full bg-gradient-to-r from-accent-violet to-accent-blue mt-6 mb-8 mx-auto lg:mx-0" />
            </FadeInView>

            {/* Contact cards */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-3 ${
                profile.showResume ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
              } gap-3.5`}
            >
              {activeContactLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <FadeInView key={link.label} delay={i * 0.06}>
                    <motion.a
                      href={link.href}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      {...(link.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      {...(link.download
                        ? {
                            download: 'Honey_Singh_Resume.pdf',
                            target: '_blank',
                            rel: 'noopener noreferrer',
                          }
                        : {})}
                      className="group relative p-4 rounded-2xl border border-border-subtle bg-bg-card hover:border-border-medium transition-all duration-300 flex flex-col justify-between min-h-[126px] overflow-hidden text-left h-full"
                    >
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at 50% 0%, ${link.accent}12 0%, transparent 72%)`,
                        }}
                      />

                      <div className="relative flex items-start justify-between gap-2 mb-4">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${link.accent}15`,
                            border: `1px solid ${link.accent}25`,
                          }}
                        >
                          <Icon size={17} style={{ color: link.accent }} />
                        </div>
                        <ArrowUpRight
                          size={13}
                          className="text-text-muted group-hover:text-text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                        />
                      </div>

                      <div className="relative min-w-0">
                        <p className="font-heading text-sm font-semibold text-text-primary mb-0.5">
                          {link.label}
                        </p>
                        <p className="text-text-muted text-xs leading-snug break-all">
                          {link.value}
                        </p>
                      </div>
                    </motion.a>
                  </FadeInView>
                );
              })}
            </div>
          </div>
        </div>

        {/* Availability pill */}
        {profile.available && (
          <FadeInView delay={0.35} className="mt-12 text-center">
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border-medium bg-bg-card/80">
              <motion.span
                className="w-2 h-2 rounded-full bg-emerald-400"
                animate={{ opacity: [1, 0.35, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-xs sm:text-sm text-text-secondary">
                Currently available for internship opportunities
              </span>
            </div>
          </FadeInView>
        )}
      </div>
    </section>
  );
}
