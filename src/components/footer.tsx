"use client";

import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border bg-card/40">
      <div className="container-max flex flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div>
          <p className="font-mono text-sm text-foreground">
            <span className="text-accent">{"</>"}</span> {profile.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-muted transition hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-card-border bg-surface px-3 py-2 text-xs font-medium text-foreground transition hover:border-accent/40 hover:text-accent lg:self-auto"
        >
          <ArrowUp size={14} />
          Back to top
        </button>
      </div>
    </footer>
  );
}