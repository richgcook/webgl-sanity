import { Project } from '@/types';
import ProjectCard from '@/components/ProjectCard';

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative min-h-screen py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-accent text-sm">02.</span>
          <h2 className="text-3xl font-bold text-slate-100">Projects</h2>
          <div className="flex-1 h-px bg-white/10 ml-4" />
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-slate-500 font-mono text-sm">
              No projects yet. Add some in your Sanity Studio.
            </p>
            <a
              href="/studio"
              className="inline-block mt-4 text-cyan-accent font-mono text-sm hover:underline"
            >
              Open Studio →
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
