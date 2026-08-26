"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Mail, Phone, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-70" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full gradient-orb blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full gradient-orb opacity-60 blur-3xl" />

      <div className="container-max relative px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <Sparkles size={12} />
              {profile.availability}
            </motion.div>

            <p className="mb-3 font-mono text-sm text-accent">{profile.role}</p>

            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              {profile.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background transition hover:brightness-110"
              >
                View Projects
                <ArrowDownRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-card-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-accent/40"
              >
                Contact Me
              </a>
              <div className="ml-1 flex items-center gap-2">
                <SocialIcon href={profile.github} label="GitHub">
                  <GithubIcon size={18} />
                </SocialIcon>
                <SocialIcon href={profile.linkedin} label="LinkedIn">
                  <LinkedinIcon size={18} />
                </SocialIcon>
                <SocialIcon href={`mailto:${profile.email}`} label="Email">
                  <Mail size={18} />
                </SocialIcon>
                <SocialIcon href={`tel:${profile.phone}`} label="Phone">
                  <Phone size={18} />
                </SocialIcon>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative shrink-0"
          >
            <div className="absolute -inset-3 rounded-full bg-accent/15 blur-2xl" />
            <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-card-border bg-card shadow-[0_0_0_1px_rgba(45,212,191,0.12)] sm:h-56 sm:w-56 md:h-64 md:w-64">
              <Image
                src={profile.image}
                alt={`${profile.name} — Full Stack Developer`}
                fill
                priority
                sizes="(max-width: 768px) 176px, 256px"
                className="object-cover object-top"
              />
            </div>
            <p className="mt-3 text-center text-sm font-semibold tracking-tight text-foreground">
              {profile.name}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-16 font-mono text-xs text-muted/70"
        >
          <span className="text-accent">const</span> focus = [
          &quot;APIs&quot;, &quot;UX&quot;, &quot;DevOps&quot;, &quot;deploy&quot;];
        </motion.div>
      </div>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target={
        href.startsWith("mailto:") || href.startsWith("tel:")
          ? undefined
          : "_blank"
      }
      rel={
        href.startsWith("mailto:") || href.startsWith("tel:")
          ? undefined
          : "noopener noreferrer"
      }
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-card-border bg-card text-muted transition hover:border-accent/40 hover:text-accent"
    >
      {children}
    </a>
  );
}