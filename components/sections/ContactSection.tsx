import { SiteSettings, About } from '@/types';

interface ContactSectionProps {
  settings: SiteSettings | null;
  about: About | null;
}

export default function ContactSection({ settings, about }: ContactSectionProps) {
  const social = about?.social;

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading */}
        <p className="font-mono text-cyan-accent text-sm tracking-widest mb-4">04. Contact</p>
        <h2 className="text-4xl sm:text-5xl font-bold text-slate-100 mb-6">
          {settings?.contactHeading ?? "Let's Work Together"}
        </h2>
        <p className="text-slate-400 text-lg mb-12 leading-relaxed">
          {settings?.contactSubtext ??
            "Have a project in mind or just want to say hi? My inbox is always open."}
        </p>

        {/* Email CTA */}
        {social?.email && (
          <a
            href={`mailto:${social.email}`}
            className="inline-block px-10 py-4 border border-cyan-accent text-cyan-accent font-mono text-sm rounded hover:bg-cyan-accent/10 transition-all duration-200 tracking-wider mb-16"
          >
            Say Hello →
          </a>
        )}

        {/* Social links */}
        {social && (
          <div className="flex justify-center gap-8">
            {social.github && (
              <SocialLink href={social.github} label="GitHub">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </SocialLink>
            )}
            {social.linkedin && (
              <SocialLink href={social.linkedin} label="LinkedIn">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </SocialLink>
            )}
            {social.twitter && (
              <SocialLink href={social.twitter} label="Twitter / X">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </SocialLink>
            )}
          </div>
        )}

        {/* Footer */}
        <p className="mt-24 font-mono text-slate-600 text-xs">
          Built with Next.js, Three.js & Sanity
        </p>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-slate-400 hover:text-cyan-accent transition-colors duration-200"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
        aria-hidden="true"
      >
        {children}
      </svg>
    </a>
  );
}
