import Image from 'next/image';
import { Project } from '@/types';
import { urlFor } from '@/sanity/lib/image';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden hover:border-cyan-accent/30 transition-all duration-300 hover:bg-white/[0.05] hover:-translate-y-1">
      {/* Image */}
      {project.image ? (
        <div className="relative w-full aspect-video overflow-hidden">
          <Image
            src={urlFor(project.image).width(600).height(340).url()}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-transparent" />
        </div>
      ) : (
        <div className="w-full aspect-video bg-gradient-to-br from-purple-accent/10 to-cyan-accent/10 flex items-center justify-center">
          <span className="font-mono text-slate-500 text-sm">{project.title[0]}</span>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        {/* Featured badge */}
        {project.featured && (
          <span className="font-mono text-xs text-cyan-accent mb-2 tracking-widest uppercase">
            Featured
          </span>
        )}

        <h3 className="text-slate-100 font-semibold text-lg mb-3 group-hover:text-cyan-accent transition-colors duration-200">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="font-mono text-xs text-cyan-accent/70 bg-cyan-accent/5 border border-cyan-accent/10 px-2 py-1 rounded"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {/* Links */}
        <div className="flex gap-4 mt-auto">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-accent transition-colors text-sm font-mono flex items-center gap-1.5"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              Code
            </a>
          )}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-accent transition-colors text-sm font-mono flex items-center gap-1.5"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
              Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
