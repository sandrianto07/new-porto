"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import FolderArchive from "@/components/projects/FolderArchive";
import { useLang } from "@/components/providers/LanguageProvider";

export default function ProjectSection() {
  const { t } = useLang();
  return (
    <section id="projects" className="section-padding">
      <div className="container-main">
        <Reveal>
          <SectionHeading title={t.projects.title} description={t.projects.desc} />
        </Reveal>
        <FolderArchive />
      </div>
    </section>
  );
}
