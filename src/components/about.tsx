"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            About
          </p>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Full-stack craftsmanship from UI to cloud deployments.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            I design and build production web systems end to end — polished
            frontends, reliable backends, solid database design, and DevOps
            pipelines that get code into production safely. Comfortable owning
            features from first sketch through containerization, CI/CD, and
            cloud deploy.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(techStack).map(([category, items], index) => (
            <motion.div
              key={category}
              custom={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-xl border border-card-border bg-card/60 p-5 backdrop-blur-sm"
            >
              <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-accent">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-card-border bg-surface px-2.5 py-1 text-xs text-foreground/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}