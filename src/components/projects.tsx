"use client";

import { motion } from "framer-motion";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/lib/data";

export function Projects() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <section id="projects" className="section-pad relative">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Projects
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Featured work
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Public repositories from my GitHub — Laravel, WordPress, CodeIgniter,
            and PHP stack builds.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: (index % 3) * 0.08,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-card-border bg-card"
            >
              <div
                className={`h-28 bg-gradient-to-br ${project.accent} relative`}
              >
                <div className="absolute inset-0 grid-bg opacity-50" />
                <div className="absolute bottom-4 left-4 font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")} / {total}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 border-t border-card-border pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-background transition hover:brightness-110"
                  >
                    <GithubIcon size={14} />
                    View on GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}