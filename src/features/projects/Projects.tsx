import { caseStudy } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "@/Components/common/SectionHeader";
import { useState } from "react";
import { ProjectDialog } from "./ProjectDialog";


export function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = caseStudy.find((project)=> project.id == selectedId)
  return(
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeader title="Projects"/>

      <div className="mt-6 gap-6 grid md:grid-cols-2">
        {caseStudy.map( (caseStudy) => (
          <ProjectCard key={caseStudy.id} project={caseStudy} onOpen={setSelectedId}/>
        ))}
      </div>
      {
        selected && (
          <ProjectDialog project={selected} onClose={()=> setSelectedId(null)}/> )
      }
    </section>
  )
}