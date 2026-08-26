"use client";

import { motion } from "framer-motion";
import { Check, Copy, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/data";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [sent, setSent] = useState(false);

  async function copyText(value: string, kind: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      if (kind === "email") {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
      }
    } catch {
      /* ignore */
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s build something
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Have a project, role, or collaboration in mind? Drop a message —
            I&apos;ll get back soon.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-xl border border-card-border bg-card p-5 sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your name" required />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="mt-4">
              <Field
                label="Subject"
                name="subject"
                placeholder="What's this about?"
                required
              />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-muted">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your idea or opportunity..."
                className="w-full resize-y rounded-lg border border-card-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
              />
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background transition hover:brightness-110"
            >
              <Send size={16} />
              {sent ? "Message queued!" : "Send Message"}
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="flex flex-col gap-4"
          >
            <div className="rounded-xl border border-card-border bg-card p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Email
              </p>
              <p className="mt-2 break-all font-mono text-sm text-foreground">
                {profile.email}
              </p>
              <button
                type="button"
                onClick={() => copyText(profile.email, "email")}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-card-border bg-surface px-3 py-2 text-xs font-medium text-foreground transition hover:border-accent/40"
              >
                {copiedEmail ? (
                  <Check size={14} className="text-accent" />
                ) : (
                  <Copy size={14} />
                )}
                {copiedEmail ? "Copied!" : "Copy email"}
              </button>
            </div>

            <div className="rounded-xl border border-card-border bg-card p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">
                Phone
              </p>
              <a
                href={`tel:${profile.phone}`}
                className="mt-2 inline-flex items-center gap-2 font-mono text-sm text-foreground transition hover:text-accent"
              >
                <Phone size={14} className="text-accent" />
                {profile.phone}
              </a>
              <button
                type="button"
                onClick={() => copyText(profile.phone, "phone")}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-card-border bg-surface px-3 py-2 text-xs font-medium text-foreground transition hover:border-accent/40"
              >
                {copiedPhone ? (
                  <Check size={14} className="text-accent" />
                ) : (
                  <Copy size={14} />
                )}
                {copiedPhone ? "Copied!" : "Copy phone"}
              </button>
            </div>

            <div className="rounded-xl border border-card-border bg-card p-5">
              <p className="mb-4 text-xs font-medium uppercase tracking-wider text-muted">
                Social
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg border border-card-border bg-surface px-3 py-2.5 text-sm text-foreground transition hover:border-accent/40 hover:text-accent"
                >
                  <GithubIcon size={18} />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-lg border border-card-border bg-surface px-3 py-2.5 text-sm text-foreground transition hover:border-accent/40 hover:text-accent"
                >
                  <LinkedinIcon size={18} />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-card-border bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
      />
    </div>
  );
}