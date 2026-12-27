import { Layers } from 'lucide-react';
import { caseStudy } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from '@/Components/common/SectionHeader';
import { useProjects } from '@/context/ProjectContext';
export function Projects() {
    const { openProject } = useProjects();
    return <section id="projects" className="py-20 border-b border-line relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader tag="Production Case Studies" tagIcon={<Layers size={14}/>} title="Large-Scale Engineering Case Studies" gradientWord="Engineering Case Studies" subtitle="Deep technical investigations into high-concurrency systems, zero-downtime database migrations, and global edge web platform architectures."/>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {caseStudy.map(project => <ProjectCard key={project.id} project={project} onOpen={openProject}/>)}
      </div>
    </div>
  </section>;
}