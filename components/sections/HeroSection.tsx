'use client';

import { SiteSettings } from '@/types';

interface HeroSectionProps {
  settings: SiteSettings | null;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const handleScrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="font-mono text-cyan-accent text-sm mb-6 tracking-widest uppercase opacity-80">
          Hi, my name is
        </p>

        {/* Name / Title */}
        <h1 className="text-5xl sm:text-7xl font-bold text-slate-100 mb-4 leading-tight">
          {settings?.heroTitle ?? 'Your Name'}
        </h1>

        {/* Subtitle */}
        <h2 className="text-3xl sm:text-5xl font-bold text-slate-500 mb-8 leading-tight">
          {settings?.heroSubtitle ?? 'I build things for the web.'}
        </h2>

        {/* Description */}
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          {settings?.description ??
            'A creative developer specialising in interactive experiences, WebGL, and modern web applications.'}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleScrollToProjects}
            className="px-8 py-4 border border-cyan-accent text-cyan-accent font-mono text-sm rounded hover:bg-cyan-accent/10 transition-all duration-200 tracking-wider"
          >
            {settings?.heroCta ?? 'View My Work'}
          </button>
          <button
            onClick={handleScrollToContact}
            className="px-8 py-4 bg-cyan-accent/10 text-cyan-accent font-mono text-sm rounded hover:bg-cyan-accent/20 transition-all duration-200 tracking-wider border border-transparent hover:border-cyan-accent/30"
          >
            Get In Touch
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="font-mono text-xs text-slate-400 tracking-widest">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-slate-400 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
