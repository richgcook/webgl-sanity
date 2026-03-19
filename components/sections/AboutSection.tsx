import Image from 'next/image';
import { About } from '@/types';
import { urlFor } from '@/sanity/lib/image';

interface AboutSectionProps {
  about: About | null;
}

export default function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="relative min-h-screen py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-accent text-sm">03.</span>
          <h2 className="text-3xl font-bold text-slate-100">About Me</h2>
          <div className="flex-1 h-px bg-white/10 ml-4" />
        </div>

        {!about ? (
          <div className="text-center py-24">
            <p className="text-slate-500 font-mono text-sm">
              Add your bio in Sanity Studio.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Text content */}
            <div className="lg:col-span-3 space-y-6">
              {about.headline && (
                <p className="text-xl text-slate-300 leading-relaxed">{about.headline}</p>
              )}

              {/* Bio (plain text fallback from block content) */}
              <div className="text-slate-400 leading-relaxed space-y-4">
                {about.bio
                  ? (about.bio as Array<{ _type: string; children?: Array<{ text: string }> }>).map((block, idx) => {
                      if (block._type === 'block' && block.children) {
                        const text = block.children.map((c) => c.text).join('');
                        return (
                          <p key={idx} className="text-slate-400">
                            {text}
                          </p>
                        );
                      }
                      return null;
                    })
                  : null}
              </div>

              {/* Skills */}
              {about.skills && about.skills.length > 0 && (
                <div className="pt-4">
                  <h3 className="text-slate-300 font-semibold mb-6">Skills</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {about.skills.map((group) => (
                      <div key={group.category}>
                        <p className="font-mono text-cyan-accent text-xs tracking-widest uppercase mb-3">
                          {group.category}
                        </p>
                        <ul className="space-y-2">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-slate-400 text-sm"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent/60 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Avatar */}
            <div className="lg:col-span-2 flex justify-center lg:justify-end">
              <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                {/* Decorative border */}
                <div className="absolute inset-0 rounded-xl border-2 border-cyan-accent/30 translate-x-4 translate-y-4" />

                <div className="relative w-full h-full rounded-xl overflow-hidden bg-white/5 border border-white/10">
                  {about.avatar ? (
                    <Image
                      src={urlFor(about.avatar).width(400).height(400).url()}
                      alt={about.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-8xl text-slate-600 select-none">
                        {about.name?.[0] ?? '?'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
