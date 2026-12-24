import { useState } from 'react';
import { PROJECTS, type Project } from '../data/portfolio';
import { FeaturedProjectCard, ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featured = PROJECTS.find((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#E5E7EB] bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          index="03"
          label="Work"
          title="Selected Projects"
          description="Real-world applications built using software engineering, artificial intelligence, and practical problem-solving."
        />

        <div className="mt-12 space-y-6">
          {featured && (
            <FeaturedProjectCard
              project={featured}
              onSelect={setSelectedProject}
            />
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                delayMs={idx * 35}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
