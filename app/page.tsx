"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Menu,
  Server,
  Star,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ModeToggle } from "@/components/mode-toggle";
import BackToTopButton from "@/components/back-to-top-button";
import ContactForm from "@/components/contact-form";
import {
  coreStack,
  education,
  experience,
  projectFilters,
  projects,
  skills,
  softSkills,
  workPrinciples,
  type Project,
  type ProjectLink,
  type Tech,
} from "@/constants/static-list";

const RESUME_PATH = "/documents/madan-ghimire-resume.pdf";
const EMAIL = "madanghimire.dev@gmail.com";
const GITHUB = "https://github.com/madan-ghimire";
const LINKEDIN = "https://www.linkedin.com/in/madan-ghimire-21416a143/";
// Set to null to hide the "open to work" badge.
const AVAILABILITY: string | null = "Open to full-time & remote roles";
const NAV = ["about", "experience", "skills", "projects", "contact"] as const;

const heroParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const heroChild = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const linkIcon: Record<ProjectLink["kind"], typeof ExternalLink> = {
  live: ExternalLink,
  api: Server,
  docs: BookOpen,
  code: Github,
};

/* ---------------- Shared ---------------- */

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <Reveal className="mb-8 sm:mb-12">
      <p className="mb-3 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-r from-primary to-primary/0"
        />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {text && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {text}
        </p>
      )}
    </Reveal>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function TechChip({ t }: { t: Tech }) {
  return (
    <li className="rounded-md border border-transparent bg-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground sm:text-xs">
      {t.name}
    </li>
  );
}

/* ---------------- Header ---------------- */

function useActiveSection() {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const els = NAV.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => !!el,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a
          href="#top"
          className="flex items-center gap-2 font-semibold"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-primary/70 text-xs font-bold tracking-wide text-primary-foreground shadow-sm shadow-primary/30">
            MG
          </span>
          <span className="hidden tracking-tight sm:inline">Madan Ghimire</span>
        </a>

        <nav className="flex items-center gap-2 sm:gap-4" aria-label="Main">
          <ul className="isolate hidden gap-0.5 text-sm md:flex">
            {NAV.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 capitalize transition-colors hover:text-foreground ${
                    active === id
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-muted ring-1 ring-border"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {id}
                </a>
              </li>
            ))}
          </ul>
          <ModeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={RESUME_PATH} download>
              <Download className="mr-1.5 h-4 w-4" />
              Resume
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-b bg-background shadow-lg md:hidden"
          >
            <ul className="container mx-auto flex flex-col px-4 py-2">
              {NAV.map((id) => (
                <li key={id} className="border-b last:border-b-0">
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-base font-medium capitalize"
                  >
                    {id}
                  </a>
                </li>
              ))}
              <li className="py-3">
                <Button asChild className="w-full">
                  <a href={RESUME_PATH} download>
                    <Download className="mr-2 h-4 w-4" />
                    Download resume
                  </a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- Hero ---------------- */

function ResumeDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <FileText className="mr-2 h-4 w-4" />
          View resume
        </Button>
      </DialogTrigger>
      <DialogContent className="flex h-[92vh] w-[95vw] flex-col gap-0 overflow-hidden p-0 sm:max-w-5xl">
        <DialogHeader className="flex-row items-center justify-between gap-4 px-4 pb-2 pt-4">
          <DialogTitle>Resume</DialogTitle>
          <Button asChild size="sm" variant="outline" className="mr-8">
            <a href={RESUME_PATH} download>
              <Download className="mr-1.5 h-4 w-4" />
              Download PDF
            </a>
          </Button>
        </DialogHeader>
        <iframe
          src={`${RESUME_PATH}#view=FitH`}
          className="w-full flex-1 border-t"
          title="Resume preview"
        />
      </DialogContent>
    </Dialog>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-4 pb-14 pt-14 md:pb-20 md:pt-24"
    >
      {/* subtle grid + ambient glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px] dark:bg-primary/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 -z-10 h-72 w-72 rounded-full bg-sky-400/10 blur-[100px]"
      />

      <motion.div
        className="container mx-auto max-w-6xl"
        variants={heroParent}
        initial="hidden"
        animate="show"
      >
        <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl text-center md:text-left">
            {AVAILABILITY && (
              <motion.p
                variants={heroChild}
                className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card/70 px-3.5 py-1.5 text-xs font-medium shadow-sm backdrop-blur sm:text-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {AVAILABILITY}
              </motion.p>
            )}

            <motion.h1
              variants={heroChild}
              className="text-hero pb-1 text-5xl font-bold tracking-[-0.035em] sm:text-6xl md:text-7xl"
            >
              Madan Ghimire
            </motion.h1>
            <motion.p
              variants={heroChild}
              className="mt-4 text-xl font-medium tracking-tight text-foreground/90 md:text-2xl"
            >
              <span className="font-semibold text-primary">
                Full Stack Developer
              </span>
              <span className="text-muted-foreground">
                {" "}
                · React, Next.js & Node.js
              </span>
            </motion.p>

            <motion.p
              variants={heroChild}
              className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg"
            >
              I build fast, type-safe web apps end to end: React and Next.js on
              the frontend, and Node.js, Express, PostgreSQL and Prisma behind
              them. Over 5+ years I&apos;ve shipped fintech, e-commerce, real
              estate, aviation and multi-tenant SaaS products, and I deploy them
              with Docker and CI/CD on AWS.
            </motion.p>

            <motion.div
              variants={heroChild}
              className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start"
            >
              <Button
                asChild
                size="lg"
                className="shadow-lg shadow-primary/25 transition-shadow hover:shadow-xl hover:shadow-primary/30"
              >
                <a href="#contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Get in touch
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="group">
                <a href="#projects">
                  View projects
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </Button>
            </motion.div>

            <motion.div
              variants={heroChild}
              className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground md:justify-start"
            >
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> Lalitpur, Nepal
              </span>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </motion.div>
          </div>

          <motion.div variants={heroChild} className="shrink-0">
            <div className="relative rounded-full bg-gradient-to-br from-primary via-sky-400/70 to-primary/20 p-[3px] shadow-2xl shadow-primary/25">
            <div className="relative h-44 w-44 overflow-hidden rounded-full bg-white ring-4 ring-background md:h-64 md:w-64">
              <Image
                src="/madan_ghimire.png"
                alt="Madan Ghimire"
                fill
                sizes="(min-width: 768px) 256px, 176px"
                className="translate-y-[6%] object-contain"
                priority
              />
            </div>
            </div>
          </motion.div>
        </div>

        {/* Core stack */}
        <motion.div variants={heroChild} className="mt-12 md:mt-16">
          <p className="mb-3 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground md:text-left">
            Core stack
          </p>
          <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
            {coreStack.map((t) => {
              const Icon = t.icon;
              return (
                <li
                  key={t.name}
                  className="flex items-center gap-2 rounded-full border bg-card px-3.5 py-1.5 text-sm font-medium shadow-sm transition-colors hover:border-primary/40"
                >
                  <Icon className="h-4 w-4" style={{ color: t.color }} />
                  {t.name}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------------- About ---------------- */

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-y bg-muted/40 px-4 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="Full stack, product-minded" />
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-4 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
            <p>
              I&apos;m a full stack developer who owns features from the
              database to the UI. On the frontend I focus on architecture with
              React and Next.js (SSR, SSG, ISR, Server Actions), type-safe
              TypeScript and accessible, reusable component systems.
            </p>
            <p>
              On the backend I design REST APIs with Node.js and Express.js,
              model data with Prisma ORM and PostgreSQL, and secure them with
              JWT, role-based access, input validation and sanitization. I keep
              them documented with Swagger.
            </p>
            <p>
              I ship with Docker and GitHub Actions to AWS (EC2, RDS, S3, IAM).
              I also review code, mentor junior developers, and use AI tools to
              automate repetitive work, then review the output myself before it
              merges.
            </p>
          </Reveal>

          <ul className="grid gap-3 self-start">
            {workPrinciples.map(({ title, text, icon: Icon }) => (
              <li key={title} className="card-elevated p-4 sm:p-5">
                <div className="mb-1.5 flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold">{title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */

function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          text="5+ years across fintech, aviation SaaS, payments and e-learning."
        />

        <ol className="relative space-y-6 border-l border-dashed pl-6 sm:pl-8">
          {experience.map((job) => (
            <motion.li
              key={job.company}
              className="relative"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-6 grid h-3.5 w-3.5 place-items-center rounded-full border-2 bg-background sm:-left-[39px] ${
                  job.current
                    ? "border-emerald-500 shadow-[0_0_0_4px] shadow-emerald-500/15"
                    : "border-border"
                }`}
              >
                {job.current && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                )}
              </span>

              <article className="card-elevated p-5 sm:p-7">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {job.role}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-primary">
                      <Briefcase className="h-3.5 w-3.5" />
                      {job.company}
                    </p>
                  </div>
                  <p className="w-fit shrink-0 rounded-full border bg-muted/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:mt-1">
                    {job.period}
                  </p>
                </div>

                <p className="mt-3 text-sm text-muted-foreground">
                  {job.summary}
                </p>

                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  className="mt-4 flex flex-wrap gap-1.5"
                  aria-label="Technologies used"
                >
                  {job.tech.map((t) => (
                    <TechChip key={t.name} t={t} />
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>

        <div className="card-elevated mt-8 flex items-start gap-4 p-5 sm:p-6">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
            <div>
              <h3 className="font-semibold">{education.degree}</h3>
              <p className="text-sm text-muted-foreground">
                {education.school}
              </p>
            </div>
            <p className="shrink-0 font-mono text-xs text-muted-foreground sm:pt-1">
              {education.period}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */

function SkillTile({ tech }: { tech: Tech }) {
  const Icon = tech.icon;
  const glow = tech.color === "currentColor" ? "#71717a" : tech.color;
  return (
    <li
      style={{ "--c": glow } as CSSProperties}
      className="group flex min-w-0 flex-col items-center justify-start gap-2 rounded-xl border bg-card px-1.5 py-3 text-center text-[11px] font-medium transition duration-200 hover:border-(--c) hover:shadow-[0_10px_28px_-10px_var(--c)] motion-safe:hover:-translate-y-1 sm:gap-2.5 sm:px-2 sm:py-4 sm:text-xs"
    >
      <Icon
        className="h-7 w-7 shrink-0 transition-transform duration-200 motion-safe:group-hover:scale-110 sm:h-8 sm:w-8"
        style={{ color: tech.color }}
      />
      <span className="wrap-break-word leading-tight">{tech.name}</span>
    </li>
  );
}

function FilterTabs<T extends string>({
  items,
  active,
  onChange,
  label,
}: {
  items: readonly T[];
  active: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div
      className="mb-6 flex flex-wrap gap-1.5 sm:mb-8 sm:gap-2"
      role="tablist"
      aria-label={label}
    >
      {items.map((c) => (
        <Button
          key={c}
          size="sm"
          role="tab"
          className="h-8 px-3 text-xs sm:h-9 sm:px-4 sm:text-sm"
          aria-selected={active === c}
          variant={active === c ? "default" : "outline"}
          onClick={() => onChange(c)}
        >
          {c}
        </Button>
      ))}
    </div>
  );
}

function Skills() {
  const [active, setActive] = useState("All");
  const groups =
    active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y bg-muted/40 px-4 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Skills & technologies"
          text="The tools I use across frontend, backend, databases, security and cloud."
        />

        <FilterTabs
          items={["All", ...skills.map((s) => s.category)]}
          active={active}
          onChange={setActive}
          label="Skill groups"
        />

        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="space-y-6 sm:space-y-8"
        >
          {groups.map((g) => (
            <div key={g.category}>
              <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
                {g.category}
              </h3>
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5 lg:grid-cols-7">
                {g.items.map((t) => (
                  <SkillTile key={t.name} tech={t} />
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mt-10">
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
            Working style
          </h3>
          <ul className="flex flex-wrap gap-1.5 sm:gap-2">
            {softSkills.map((s) => (
              <li
                key={s}
                className="rounded-md border bg-card px-2.5 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */

function ProjectCard({ p }: { p: Project }) {
  const Icon = p.icon;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className={`card-elevated flex flex-col overflow-hidden p-5 sm:p-7 ${
        p.featured ? "md:col-span-2" : ""
      }`}
      style={p.featured ? { borderColor: `${p.accent}55` } : undefined}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)`,
        }}
      />
      <div className="flex items-start gap-3">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1 ring-inset ring-current/15"
          style={{ backgroundColor: `${p.accent}1F`, color: p.accent }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold tracking-tight sm:text-xl">
            {p.title}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span
              className="rounded px-2 py-0.5 font-mono text-[11px] font-medium"
              style={{ backgroundColor: `${p.accent}1F`, color: p.accent }}
            >
              {p.category}
            </span>
            {p.featured && (
              <span className="flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-600 dark:text-amber-400">
                <Star className="h-3 w-3" /> Featured
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="mt-4 leading-relaxed text-muted-foreground">{p.summary}</p>

      <ul className="mt-4 space-y-1.5 text-sm leading-relaxed">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: p.accent }}
            />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <ul
        className="mt-5 flex flex-wrap gap-1.5 border-t pt-4"
        aria-label="Technologies used"
      >
        {p.tech.map((t) => (
          <TechChip key={t.name} t={t} />
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {p.links.length > 0 ? (
          p.links.map((l, i) => {
            const LIcon = linkIcon[l.kind];
            return (
              <Button
                key={l.href}
                asChild
                size="sm"
                variant={i === 0 ? "default" : "outline"}
              >
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  <LIcon className="mr-2 h-4 w-4" />
                  {l.label}
                </a>
              </Button>
            );
          })
        ) : (
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5" /> Client project, code under NDA
          </p>
        )}
      </div>
    </motion.article>
  );
}

function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const list =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-20 px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          text="Products I've built across fintech, aviation, real estate and education. Live demos and API docs are linked where the code isn't under NDA."
        />

        <FilterTabs
          items={projectFilters}
          active={filter}
          onChange={setFilter}
          label="Project type"
        />

        <div className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact & footer ---------------- */

function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-y bg-muted/40 px-4 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Contact
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Hiring for a React, Next.js or Node.js role? I&apos;m open to
            full-time roles, remote or onsite in Lalitpur and Kathmandu, Nepal,
            and usually reply within a day.
          </p>
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="outline" asChild>
            <a href={`mailto:${EMAIL}`}>
              <Mail className="mr-2 h-4 w-4" />
              {EMAIL}
            </a>
          </Button>
          <ResumeDialog />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Madan Ghimire</p>
        <p className="text-xs">Built with Next.js, TypeScript & Tailwind CSS</p>
        <div className="flex items-center gap-1">
          {[
            { href: GITHUB, label: "GitHub", Icon: Github },
            { href: LINKEDIN, label: "LinkedIn", Icon: Linkedin },
            { href: `mailto:${EMAIL}`, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <Button key={label} variant="ghost" size="icon" asChild>
              <a
                href={href}
                aria-label={label}
                title={label}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon className="h-4 w-4" />
              </a>
            </Button>
          ))}
        </div>
      </div>
      <BackToTopButton />
    </footer>
  );
}

/* ---------------- Page ---------------- */

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="bg-background">
        <Hero />
        <About />
        <ExperienceSection />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
