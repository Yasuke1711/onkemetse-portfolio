"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { type Project, projectFilters, projects } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.025, 0.15) }}
      className="project-card"
    >
      <div className={`project-image${project.image ? (imageFailed ? " project-image-fallback" : "") : " project-image-typographic"}`} style={!project.image ? { backgroundColor: project.accent } : undefined}>
        {project.image && !imageFailed ? (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
            unoptimized
            className="project-image-media"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="project-image-fallback-content" aria-hidden="true">
            <span>{project.category} / WEBSITE CONCEPT</span>
            <strong>{project.title}</strong>
          </div>
        )}
        <div className="project-image-topline">
          <span className={`project-kind ${project.kind === "Selected work" ? "project-kind-real" : ""}`}>
            {project.kind === "Selected work" ? "Selected work" : "Website concept"}
          </span>
          <span className="project-year">{project.year}</span>
        </div>
      </div>
      <div className="project-card-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-card-footer">
          <div className="tag-list">
            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          {project.caseStudy ? (
            <div className="project-actions">
              <a className="project-visit" href={`/work/${project.slug}`}>Read case study</a>
              {project.url && <a className="project-visit project-visit-secondary" href={project.url} target="_blank" rel="noreferrer">Visit website</a>}
            </div>
          ) : project.url ? (
            <a className="project-visit" href={project.url} target="_blank" rel="noreferrer">Visit website</a>
          ) : (
            <a className="project-visit" href="/contact">Discuss a website like this</a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectRail({ items }: { items: Project[] }) {
  const railRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start start", "end end"],
  });
  const rawX = useTransform(scrollYProgress, [0, 1], ["0%", "-62%"]);
  const x = useSpring(rawX, { stiffness: 76, damping: 25, mass: 0.28 });
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={railRef}
      className={`project-rail${reduceMotion ? " project-rail-reduced" : ""}${items.length === 1 ? " project-rail-single" : ""}`}
      aria-label="Featured projects"
    >
      <div className="project-rail-sticky">
        <div className="project-rail-heading">
          <div>
            <p className="eyebrow">A CLOSER LOOK</p>
            <h3>Good ideas deserve<br /><em>room to breathe.</em></h3>
          </div>
          <p className="project-rail-instruction">
            {items.length} {items.length === 1 ? "project" : "projects"}. Different directions.
            <span>{reduceMotion ? "Swipe to explore" : "Scroll to explore"}</span>
          </p>
        </div>
        <motion.div className="project-rail-track" style={reduceMotion ? undefined : { x }}>
          {items.map((project, index) => (
            <article className="project-rail-card" key={project.slug}>
              <div className="project-rail-media" style={!project.image ? { backgroundColor: project.accent } : undefined}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 760px) 84vw, 68vw"
                    unoptimized
                    className="project-rail-photo"
                  />
                ) : (
                  <div className="project-rail-fallback">{project.title}</div>
                )}
                <div className="project-rail-shade" />
                <div className="project-rail-image-meta">
                  <span>{project.kind}</span>
                  <span>{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                </div>
                <span className="project-rail-image-category">{project.category}</span>
              </div>
              <div className="project-rail-copy">
                <div>
                  <p className="eyebrow">{project.year} · {project.category}</p>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                </div>
                {project.caseStudy ? (
                  <div className="project-rail-actions">
                    <a href={`/work/${project.slug}`} className="project-rail-link">Read case study</a>
                    {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="project-rail-link project-rail-link-secondary">Visit website</a>}
                  </div>
                ) : project.url ? (
                  <a href={project.url} target="_blank" rel="noreferrer" className="project-rail-link">Visit website</a>
                ) : (
                  <a href="/contact" className="project-rail-link">Discuss a project</a>
                )}
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function FeaturedWorkPreview() {
  const featuredProjects = projects.filter((project) => project.featured);
  return (
    <section className="work-section page-section selected-work-preview" id="selected-work">
      <div className="section-heading work-heading">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>A few projects.<br /><em>Different directions.</em></h2>
        </div>
        <div className="selected-work-intro">
          <p className="section-intro">
            Three featured projects, each with a different brief and direction. The wider collection of independent website concepts has its own space to explore.
          </p>
          <a className="button button-dark" href="/portfolio">Explore website concepts <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <ProjectRail items={featuredProjects} />
    </section>
  );
}

export function PortfolioExplorer() {
  const [activeFilter, setActiveFilter] = useState<(typeof projectFilters)[number]>("All concepts");
  const filteredProjects = useMemo(() => {
    const concepts = projects.filter((project) => project.kind === "Website concept" && !project.featured);
    if (activeFilter === "All concepts") return concepts;
    return concepts.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="work-section page-section portfolio-directory-section" id="work" aria-labelledby="portfolio-directory-heading">
      <div className="section-heading work-heading">
        <div>
          <p className="eyebrow">INDEPENDENT WEBSITE CONCEPTS</p>
          <h2 id="portfolio-directory-heading">Different briefs.<br /><em>Different directions.</em></h2>
        </div>
        <p className="section-intro">
          A collection of self-initiated website concepts, each exploring a different business, audience and digital experience. These are demonstrations of approach and execution, not commissioned client projects.
        </p>
      </div>
      <div className="project-toolbar">
        <div className="filter-label">
          <span>EXPLORE THE CONCEPTS</span>
          <span>{String(filteredProjects.length).padStart(2, "0")} CONCEPTS</span>
        </div>
        <div className="filter-list" role="group" aria-label="Filter website concepts">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "filter-chip filter-chip-active" : "filter-chip"}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <p className="project-collection-label">
        WEBSITE CONCEPTS <span>{String(filteredProjects.length).padStart(2, "0")} PROJECTS</span>
      </p>
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
      <div className="project-note portfolio-project-note">
        <span>PROJECT CONTEXT</span>
        <p>
          Every project on this page is an independently developed website concept. Some use illustrative content and do not represent live client services, connected booking systems or commissioned client work.
        </p>
      </div>
    </section>
  );
}
