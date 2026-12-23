"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  ChevronDown,
  ExternalLink,
  Github,
  Lightbulb,
  Lock,
  MessageCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { askAssistant } from "@/lib/assistant-events";
import { getProjectQuery, subscribeProjectQuery } from "@/lib/project-search";
import { getSortedProjects, type Project } from "@/lib/projects";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="project-card group glass-light flex h-full flex-col overflow-hidden rounded-2xl shadow-lg">
      <div className="relative">
        <ProjectCover title={project.title} coverTech={project.coverTech} />

        {project.priority ? (
          <div className="absolute left-4 top-4">
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-accent-500 to-primary-500 px-3 py-1 text-sm font-medium text-white shadow-lg">
              <Star className="h-3 w-3" />
              Latest Project
            </span>
          </div>
        ) : project.featured ? (
          <div className="absolute left-4 top-4">
            <span className="rounded-full bg-accent-500 px-3 py-1 text-sm font-medium text-white">
              Featured
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-4 font-heading text-xl font-bold text-neutral-800 dark:text-neutral-200">
          {project.title}
        </h3>

        <div className="mb-3 rounded-xl border border-primary-100 bg-primary-50 p-4 dark:border-primary-900 dark:bg-primary-950/40">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary-700 dark:text-primary-300">
            <Lightbulb className="h-4 w-4" />
            Problem it solves
          </div>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {project.problem}
          </p>
        </div>

        <div className="mb-4 rounded-xl border border-accent-100 bg-accent-50 p-4 dark:border-accent-900 dark:bg-accent-950/30">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-accent-700 dark:text-accent-300">
            <Sparkles className="h-4 w-4" />
            How it solves it
          </div>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {project.solution}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="mb-3 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary-700 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
          {open ? "Hide details" : "More info"}
        </button>

        {open ? (
          <div className="mb-4 space-y-3 rounded-xl border border-neutral-200 bg-white/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/40">
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {project.description}
            </p>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {project.details}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-700 dark:bg-primary-900 dark:text-primary-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() =>
            askAssistant(
              `Tell me more about the ${project.title} project: the problem it solves and how it solves it.`
            )
          }
          className="mb-4 inline-flex items-center gap-2 self-start text-sm font-medium text-neutral-600 hover:text-primary-700 dark:text-neutral-400 dark:hover:text-primary-300"
        >
          <MessageCircle className="h-4 w-4" />
          Ask the assistant about this project
        </button>

        <div className="mt-auto flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-primary-700"
            >
              <ExternalLink className="h-4 w-4" />
              View Site
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-neutral-800 px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-neutral-900 dark:bg-neutral-700 dark:hover:bg-neutral-600"
            >
              <Github className="h-4 w-4" />
              View Code
            </a>
          )}
          {!project.githubUrl && !project.liveUrl && (
            <span className="flex flex-1 cursor-default items-center justify-center gap-2 rounded-lg bg-neutral-200 px-4 py-2 font-medium text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
              <Lock className="h-4 w-4" />
              Private Project
            </span>
          )}
          {project.secondaryGithubUrl && (
            <a
              href={project.secondaryGithubUrl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-neutral-800 px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-neutral-900 dark:bg-neutral-700 dark:hover:bg-neutral-600"
            >
              <Github className="h-4 w-4" />
              {project.secondaryGithubUrl.label}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const query = useSyncExternalStore(subscribeProjectQuery, getProjectQuery, () => "");
  const projects = useMemo(() => {
    const sorted = getSortedProjects();
    const needle = query.trim().toLowerCase();
    if (!needle) return sorted;
    return sorted.filter((project) => {
      const haystack = [
        project.title,
        project.description,
        project.problem,
        project.solution,
        project.details,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [query]);

  return (
    <section id="projects" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-16 text-center">
          <h2 className="mb-6 font-heading text-4xl font-bold md:text-5xl">
            Featured{" "}
            <span className="text-primary-600 dark:text-primary-400">Projects</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
            Each project starts with the problem it solves and how it solves it.
            Open More info for the stack and extra detail, or ask the assistant
            in the corner for a deeper walkthrough.
          </p>
          {query ? (
            <p className="mt-4 text-sm text-primary-600 dark:text-primary-400">
              {projects.length} result{projects.length === 1 ? "" : "s"} for “{query}”
            </p>
          ) : null}
        </Reveal>

        {projects.length === 0 ? (
          <p className="text-center text-neutral-500 dark:text-neutral-400">
            No projects match that search. Try a problem, a project name, or a technology.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 3) * 100}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
