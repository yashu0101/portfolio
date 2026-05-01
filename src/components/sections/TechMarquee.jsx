import { motion } from "framer-motion";

const techStack = [
  "React.js", "React Native", "Next.js", "TypeScript", "Node.js", "Express.js",
  "PostgreSQL", "MongoDB", "Redis", "Firebase", "Tailwind CSS", "Vite",
  "Redux", "Zustand", "TanStack Query", "Docker", "Stripe", "Xero",
  "SignNow", "BullMQ", "Drizzle ORM", "Cloudflare R2", "WebRTC", "JWT",
];

export default function TechMarquee() {
  return (
    <section className="py-10 overflow-hidden border-y border-primary/10 relative">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 pointer-events-none" />
      <div className="flex gap-8 animate-marquee">
        {[...techStack, ...techStack].map((tech, i) => (
          <span
            key={i}
            className="text-xs sm:text-sm font-semibold text-muted-foreground/50 whitespace-nowrap flex items-center gap-2 select-none"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}
