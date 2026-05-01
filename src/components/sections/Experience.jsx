import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";
import { FadeInLeft, SectionHeading } from "@/components/AnimatedSection";

const experiences = [
  {
    company: "Octogle Technology",
    role: "Full Stack Developer",
    period: "Aug 2025 - Present",
    current: true,
    projects: [
      {
        name: "Travel & Tour Booking Platform",
        type: "Client Project | Full-Stack | Web + Mobile",
        description: "Platforms: Admin, Customer, Guide — Full-stack travel & tour management system with 3 role-based platforms for tour booking, management, and guided experiences.",
        highlights: [
          "Stripe payment gateway for secure tour booking & transactions",
          "Firebase Auth with Google & Facebook SSO login",
          "Role-based access control for Admin, Guide & Customer",
          "Tour creation, approval workflows, and booking flow",
        ],
        tech: ["React.js", "Next.js", "Redux", "Tailwind CSS", "REST API"],
      },
      {
        name: "Stato – Multi-Business ERP Platform",
        type: "Client Project | Full-Stack | Web",
        description: "Solo-built multi-module ERP system for a UK lead-generation business — 158 REST endpoints, 47 pages, 21-table PostgreSQL schema, covering invoicing, banking, campaigns, e-signatures, and compliance workflows.",
        highlights: [
          "Built Express 5 + TypeScript backend and React 19 + Vite frontend end-to-end as solo developer",
          "JWT access + refresh token rotation with RBAC across 5 roles (Owner, Finance Admin, Ops Manager, Client, Read-only)",
          "Integrated 8 third-party services: Xero, SignNow, LeadByte, Catchr, Resend, Cloudflare R2, Creditsafe, Endole",
          "Async job system with BullMQ + Redis (4 queues) and post-login Redis cache warm-up (~500ms → ~5ms)",
          "44 automated tests (Vitest + Supertest) with Dockerised Postgres/Redis/MinIO stack",
        ],
        tech: ["React 19", "Vite", "TypeScript", "Tailwind CSS", "Node.js", "Express 5", "PostgreSQL", "Drizzle ORM", "Redis", "BullMQ", "Xero", "SignNow", "Cloudflare R2"],
      },
      {
        name: "Beekey – Recruiter SaaS Platform",
        type: "Frontend | Web",
        description: "Recruiter-facing SaaS platform for recruitment agencies to manage candidates, submissions, bids, offers, and earnings through a unified dashboard.",
        highlights: [
          "Architected entire React 19 + TypeScript frontend from scratch with Vite and Go/Gin backend integration",
          "Dual-token auth (in-memory access + sessionStorage refresh) with silent refresh via Axios interceptors",
          "RBAC with 2 roles and 11 granular permissions enforced at route-loader and component levels",
          "Multi-step recruiter onboarding/vetting flow with persistent draft state using Zustand",
          "Custom design system on shadcn/ui — 13-variant badges, pipeline status badges, recruiter tier badges, drag-and-drop uploads",
        ],
        tech: ["React 19", "TypeScript", "Vite", "Tailwind v4", "shadcn/ui", "Zustand", "TanStack Query", "React Hook Form", "Zod", "Sentry"],
      },
      {
        name: "Work Chat - Corporate Communication",
        type: "Web + Mobile",
        description: "Enterprise communication platform similar to MS Teams with real-time chat, audio/video calling.",
        highlights: [
          "Real-time chat using XMPP protocol",
          "Audio & Video calling with WebRTC",
          "Calendar & Meeting Scheduler module",
          "Role-based platforms: Super Admin, Company Admin, End Users",
        ],
        tech: ["React.js", "React Native", "Redux Toolkit", "WebRTC", "XMPP", "Material UI"],
      },
    ],
  },
  {
    company: "Stepron Technologies",
    role: "Software Developer",
    period: "Sept 2023 - Aug 2025",
    projects: [
      {
        name: "Build ID",
        type: "Web + Mobile",
        description: "Comprehensive construction industry management platform with Google Maps, timesheets, and job postings.",
        tech: ["React.js", "Redux", "Material UI", "Firebase"],
      },
      {
        name: "Construction Database",
        type: "Admin Panel",
        description: "Robust admin panel with Kendo React components and full CRUD for construction operations.",
        tech: ["React.js", "Kendo React", "Redux", "Tailwind CSS"],
      },
      {
        name: "Construction Magazine",
        type: "Web",
        description: "Next.js blog and listings platform with SSR, SEO optimization, and rich-text content.",
        tech: ["Next.js", "React", "Tailwind CSS", "REST APIs"],
      },
    ],
  },
  {
    company: "Primal Infosys",
    role: "Software Developer",
    period: "Aug 2021 - Sept 2023",
    projects: [
      {
        name: "Vidspay",
        type: "Web",
        description: "Influencer payment and campaign management platform for Facebook, Instagram & YouTube.",
        tech: ["React.js", "Next.js", "Redux", "Facebook OAuth"],
      },
      {
        name: "Estore",
        type: "Full-Stack",
        description: "Full-stack eCommerce application with product management, cart, checkout & order tracking.",
        tech: ["React.js", "Node.js", "Express", "MongoDB", "JWT"],
      },
    ],
  },
  {
    company: "Freelance / Outside Projects",
    role: "Full Stack Developer",
    period: "2021 - Present",
    projects: [
      {
        name: "Step-Track – Office Inventory Management",
        type: "Full-Stack | Web",
        description: "Internal inventory and asset management system for IT and design teams to track office equipment, supplies, and resource allocation.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
      },
      {
        name: "Sarjya – Farmer-to-Customer Platform",
        type: "Full-Stack | Web",
        description: "Agricultural marketplace connecting farmers directly with customers in Goa. Features weather updates, farming material sales, real-time chat, and location-based services.",
        highlights: [
          "Direct farmer-to-customer selling platform eliminating middlemen",
          "Real-time chat between farmers and buyers",
          "Weather updates and location-based farming material marketplace",
        ],
        tech: ["React 19", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
      },
      {
        name: "NIB Pune – Company Platform",
        type: "Client Project | Web",
        description: "Corporate business platform for NIB Pune to showcase services, manage operations, and improve business growth through a digital presence.",
        tech: ["React.js", "Node.js", "Express.js", "Material UI", "REST APIs"],
      },
      {
        name: "NLS Pune – Company Platform",
        type: "Client Project | Web",
        description: "Business management platform for NLS Pune to streamline company operations, client engagement, and enhance their digital footprint.",
        tech: ["React.js", "Node.js", "Express.js", "Material UI", "REST APIs"],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Work Experience"
          subtitle="My professional journey and the projects I've delivered"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-purple-500/50 to-pink-500/50 hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, expIdx) => (
              <FadeInLeft key={exp.company} delay={expIdx * 0.15}>
                <div className="relative md:pl-20">
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, delay: expIdx * 0.2 }}
                    className="absolute left-0 md:left-[1.6rem] top-6 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-purple-500 border-4 border-background shadow-md hidden md:block z-10"
                  />
                  {exp.current && (
                    <motion.div
                      animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute left-0 md:left-[1.6rem] top-6 w-4 h-4 rounded-full bg-primary hidden md:block z-[9]"
                    />
                  )}

                  <Card className="overflow-hidden card-gradient glow-hover transition-all duration-300">
                    <CardHeader className="relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5" />
                      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-4">
                          <motion.div
                            className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center shadow-lg shadow-primary/20"
                            whileHover={{ rotate: 15, scale: 1.1 }}
                          >
                            <Briefcase className="h-6 w-6 text-white" />
                          </motion.div>
                          <div>
                            <CardTitle className="text-xl">{exp.company}</CardTitle>
                            <CardDescription className="text-sm font-medium">{exp.role}</CardDescription>
                          </div>
                        </div>
                        <Badge
                          className={`${
                            exp.current
                              ? "bg-gradient-to-r from-primary to-purple-500 text-white border-0"
                              : ""
                          } flex items-center gap-2 px-4 py-1.5`}
                          variant={exp.current ? "default" : "secondary"}
                        >
                          {exp.current && (
                            <motion.span
                              animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="w-2 h-2 rounded-full bg-green-300"
                            />
                          )}
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                        {exp.projects.map((project, pIdx) => (
                          <motion.div
                            key={project.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: pIdx * 0.1 + 0.2 }}
                            whileHover={{ y: -4 }}
                            className="p-5 rounded-xl border bg-background/50 hover:shadow-md transition-all duration-300 group/card"
                          >
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-bold text-sm group-hover/card:text-primary transition-colors">{project.name}</h4>
                              <Badge variant="outline" className="text-[10px] border-primary/30">
                                {project.type}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{project.description}</p>
                            {project.highlights && (
                              <ul className="text-xs text-muted-foreground mb-3 space-y-1.5">
                                {project.highlights.map((h, i) => (
                                  <li key={i} className="flex gap-2 items-start">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            <div className="flex flex-wrap gap-1.5">
                              {project.tech.map((t) => (
                                <Badge key={t} variant="secondary" className="text-[10px] px-2 py-0.5">
                                  {t}
                                </Badge>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </FadeInLeft>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
