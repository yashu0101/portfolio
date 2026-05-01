import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading, FadeIn } from "@/components/AnimatedSection";
import { MessageSquare, PenTool, Code2, Rocket, Headphones } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Discovery",
    description: "Understand your requirements, goals, and timeline. Define scope, tech stack, and deliverables.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Architecture",
    description: "Design system architecture, database schema, API contracts, and UI wireframes before writing code.",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: Code2,
    step: "03",
    title: "Development",
    description: "Build in vertical slices — DB, API, UI, and tests shipped together every sprint. Daily updates included.",
    gradient: "from-green-500 to-emerald-400",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Deployment",
    description: "CI/CD pipeline setup, staging & production environments, performance optimization, and launch.",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    icon: Headphones,
    step: "05",
    title: "Support",
    description: "Post-launch bug fixes, feature iterations, monitoring setup, and knowledge transfer documentation.",
    gradient: "from-rose-500 to-pink-400",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="How I Work"
          subtitle="A proven process that ensures quality delivery every time"
        />

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
            {steps.map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <Card className="h-full card-gradient glow-hover transition-all duration-300 overflow-hidden group relative text-center">
                    <CardContent className="pt-8 pb-8 px-5">
                      {/* Step number */}
                      <motion.span
                        className="text-5xl font-black text-primary/[0.07] absolute top-3 right-4 select-none"
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + 0.2 }}
                      >
                        {step.step}
                      </motion.span>

                      <motion.div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mx-auto mb-5 shadow-lg relative z-10`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <step.icon className="h-7 w-7 text-white" />
                      </motion.div>

                      <h3 className="text-base font-bold mb-2 group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
