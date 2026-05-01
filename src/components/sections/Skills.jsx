import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StaggerContainer, StaggerItem, SectionHeading } from "@/components/AnimatedSection";
import { Code2, Layout, Server, Palette, Plug, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages",
    gradient: "from-blue-500 to-cyan-400",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    icon: Layout,
    title: "Frontend",
    gradient: "from-purple-500 to-pink-400",
    skills: ["React.js", "React Native", "Next.js", "Vite", "Redux Toolkit", "Zustand", "TanStack Query", "React Hook Form", "Zod", "Context API"],
  },
  {
    icon: Server,
    title: "Backend",
    gradient: "from-green-500 to-emerald-400",
    skills: ["Node.js", "Express.js", "Firebase", "PostgreSQL", "Drizzle ORM", "Redis", "BullMQ", "REST APIs"],
  },
  {
    icon: Palette,
    title: "UI Frameworks",
    gradient: "from-orange-500 to-amber-400",
    skills: ["Tailwind CSS", "shadcn/ui", "Material UI", "Bootstrap", "KendoReact"],
  },
  {
    icon: Plug,
    title: "Integrations",
    gradient: "from-rose-500 to-pink-400",
    skills: ["Stripe Payments", "SendGrid Email", "SignalR", "Socket.io", "WebRTC", "XMPP", "Xero (OAuth2)", "SignNow", "Resend", "LeadByte"],
  },
  {
    icon: Wrench,
    title: "Tools & DevOps",
    gradient: "from-indigo-500 to-violet-400",
    skills: ["GitHub", "CI/CD", "VS Code", "Docker", "Railway", "Vercel", "Cloudflare R2", "Sentry", "Vitest", "Figma", "Husky", "ESLint", "Jira", "Notion", "Postman", "Chrome DevTools"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Tech Skills"
          subtitle="Technologies I work with on a daily basis"
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {skillCategories.map((cat) => (
            <StaggerItem key={cat.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Card className="h-full card-gradient glow-hover transition-all duration-300 overflow-hidden group">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                      <motion.div
                        className={`w-10 h-10 rounded-lg bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-md`}
                        whileHover={{ rotate: 15 }}
                      >
                        <cat.icon className="h-5 w-5 text-white" />
                      </motion.div>
                      <CardTitle className="text-base font-bold">{cat.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, i) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.06 }}
                          whileHover={{ scale: 1.1, y: -2 }}
                        >
                          <Badge
                            variant="secondary"
                            className="text-xs cursor-default hover:bg-primary/10 hover:text-primary transition-colors"
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/40 transition-all duration-500" />
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
