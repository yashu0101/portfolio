import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, MessageSquare, Building2, Newspaper, Video, ShoppingCart, ExternalLink, BarChart3, Users, Package, Leaf, Landmark, Building } from "lucide-react";
import { StaggerContainer, StaggerItem, SectionHeading } from "@/components/AnimatedSection";

const projects = [
  {
    icon: Users,
    title: "Beekey – Recruiter SaaS Platform",
    category: "Frontend | Web",
    description:
      "Recruiter-facing SaaS with candidate pipeline management, job marketplace, submissions tracking, earnings, and a custom design system with recruiter tier badges.",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind v4", "shadcn/ui", "Zustand", "TanStack Query", "Zod", "Sentry"],
    gradient: "from-amber-500 to-yellow-400",
  },
  {
    icon: BarChart3,
    title: "Stato – Multi-Business ERP Platform",
    category: "Full-Stack | Web",
    description:
      "Solo-built multi-module ERP for a UK lead-generation business with invoicing, Xero accounting sync, e-signatures, campaign management, and compliance workflows.",
    tech: ["React 19", "TypeScript", "Express 5", "PostgreSQL", "Drizzle ORM", "Redis", "BullMQ", "Xero", "SignNow", "Cloudflare R2"],
    gradient: "from-teal-500 to-cyan-400",
  },
  {
    icon: Globe,
    title: "Travel & Tour Booking Platform",
    category: "Full-Stack | Web + Mobile",
    description:
      "Multi-platform travel management system with Stripe payments, Firebase SSO, role-based access for Admin, Customer & Guide.",
    tech: ["React.js", "Next.js", "React Native", "Redux", "Stripe", "Firebase Auth", "Tailwind CSS"],
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: MessageSquare,
    title: "Work Chat - Corporate Communication",
    category: "Frontend | Web + Mobile",
    description:
      "Enterprise communication platform with real-time XMPP chat, WebRTC audio/video calls, meeting scheduler.",
    tech: ["React.js", "React Native", "Redux Toolkit", "WebRTC", "XMPP", "JWT", "Material UI"],
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: Building2,
    title: "Build ID - Construction Platform",
    category: "Full-Stack | Web + Mobile",
    description:
      "Construction industry platform with Google Maps integration, timesheet management, expense tracking.",
    tech: ["React.js", "Redux", "Material UI", "Firebase", "Google Maps"],
    gradient: "from-green-500 to-emerald-400",
  },
  {
    icon: Newspaper,
    title: "Construction Magazine",
    category: "Frontend | Web",
    description:
      "Next.js blogging and listings platform with rich text editing, SSR for SEO, and real-time interactions.",
    tech: ["Next.js", "React", "Tailwind CSS", "SSR", "REST APIs"],
    gradient: "from-orange-500 to-amber-400",
  },
  {
    icon: Video,
    title: "Vidspay - Influencer Platform",
    category: "Frontend | Web",
    description:
      "Influencer payment and campaign management for Facebook, Instagram & YouTube with OAuth.",
    tech: ["React.js", "Next.js", "Redux", "Facebook OAuth", "Tailwind CSS"],
    gradient: "from-rose-500 to-pink-400",
  },
  {
    icon: ShoppingCart,
    title: "Estore - eCommerce App",
    category: "Full-Stack | Web",
    description:
      "Full-stack eCommerce with product browsing, cart, checkout, order tracking, and booking management.",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    gradient: "from-indigo-500 to-violet-400",
  },
  {
    icon: Package,
    title: "Step-Track – Inventory Management",
    category: "Full-Stack | Web",
    description:
      "Office inventory and asset management system for IT and design teams to track equipment, supplies, and resource allocation.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    gradient: "from-sky-500 to-blue-400",
  },
  {
    icon: Leaf,
    title: "Sarjya – Farmer Marketplace",
    category: "Full-Stack | Web",
    description:
      "Agricultural platform connecting Goa farmers directly with customers — weather updates, farming material sales, real-time chat, and location services.",
    tech: ["React 19", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    gradient: "from-lime-500 to-green-400",
  },
  {
    icon: Landmark,
    title: "NIB Pune – Business Platform",
    category: "Client Project | Web",
    description:
      "Corporate platform for NIB Pune to showcase services, manage operations, and drive business growth digitally.",
    tech: ["React.js", "Node.js", "Express.js", "Material UI"],
    gradient: "from-slate-500 to-zinc-400",
  },
  {
    icon: Building,
    title: "NLS Pune – Business Platform",
    category: "Client Project | Web",
    description:
      "Business management platform for NLS Pune to streamline operations, client engagement, and digital presence.",
    tech: ["React.js", "Node.js", "Express.js", "Material UI"],
    gradient: "from-stone-500 to-neutral-400",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Projects"
          subtitle="Production applications I've built and contributed to"
        />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-7">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Card className="h-full flex flex-col card-gradient glow-hover transition-all duration-300 overflow-hidden group relative">
                  {/* Top gradient bar */}
                  <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`} />

                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-3">
                      <motion.div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-lg`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.7 }}
                      >
                        <project.icon className="h-6 w-6 text-white" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ExternalLink className="h-4 w-4 text-primary" />
                      </motion.div>
                    </div>
                    <CardTitle className="text-base font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-xs font-medium">{project.category}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm text-muted-foreground mb-5 flex-1 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="text-[10px] hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
