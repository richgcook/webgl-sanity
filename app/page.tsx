import { client } from '@/sanity/lib/client';
import { siteSettingsQuery, aboutQuery, projectsQuery } from '@/sanity/lib/queries';
import { SiteSettings, About, Project } from '@/types';
import WebGLScene from '@/components/WebGLScene';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AboutSection from '@/components/sections/AboutSection';
import ContactSection from '@/components/sections/ContactSection';

async function getData() {
  const [settings, about, projects] = await Promise.all([
    client.fetch<SiteSettings>(siteSettingsQuery).catch(() => null),
    client.fetch<About>(aboutQuery).catch(() => null),
    client.fetch<Project[]>(projectsQuery).catch(() => []),
  ]);
  return { settings, about, projects: projects ?? [] };
}

export default async function HomePage() {
  const { settings, about, projects } = await getData();

  return (
    <>
      {/* WebGL Background — fixed, full screen */}
      <WebGLScene />

      {/* Page content overlaid on top */}
      <main className="relative z-10">
        <HeroSection settings={settings} />
        <ProjectsSection projects={projects} />
        <AboutSection about={about} />
        <ContactSection settings={settings} about={about} />
      </main>
    </>
  );
}
