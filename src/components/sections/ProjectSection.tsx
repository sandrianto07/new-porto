"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import FolderArchive from "@/components/projects/FolderArchive";
import { ScrollLayer } from "@/components/ui/ScrollParallax3D";
import { useLang } from "@/components/providers/LanguageProvider";

export default function ProjectSection() {
  const { t } = useLang();
  return (
    <section id="projects" className="section-padding">
      <div className="container-main">
        <ScrollLayer speed={-12}>
          <Reveal>
            <SectionHeading title={t.projects.title} description={t.projects.desc} />
          </Reveal>
        </ScrollLayer>
        <ScrollLayer speed={14}>
          <FolderArchive />
        </ScrollLayer>
      </div>
    </section>
  );
}
