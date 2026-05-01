import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { StaggerContainer, StaggerItem, SectionHeading } from "@/components/AnimatedSection";
import { Globe, Smartphone, Server, Paintbrush, Zap, Shield } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Applications",
    description: "Full-stack web apps with React.js, Next.js, and Node.js. From SaaS dashboards to ERP systems — production-ready and scalable.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Cross-platform mobile apps with React Native. Shared codebase for iOS and Android with native performance.",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description: "RESTful APIs with Express.js, PostgreSQL, Redis, and real-time features using WebSocket, XMPP, and WebRTC.",
    gradient: "from-green-500 to-emerald-400",
  },
  {
    icon: Paintbrush,
    title: "Design Systems",
    description: "Custom component libraries with shadcn/ui, Tailwind CSS, and Radix UI. Pixel-perfect Figma-to-code implementation.",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    icon: Zap,
    title: "Third-Party Integrations",
    description: "Stripe payments, Xero accounting, SignNow e-signatures, OAuth2, email services, and lead-gen platform APIs.",
    gradient: "from-rose-500 to-pink-400",
  },
  {
    icon: Shield,
    title: "Auth & Security",
    description: "JWT with refresh token rotation, RBAC with granular permissions, multi-tenant data isolation, and audit trails.",
    gradient: "from-indigo-500 to-violet-400",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="What I Offer"
          subtitle="End-to-end development services — from architecture to deployment"
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Card className="h-full card-gradient glow-hover transition-all duration-300 overflow-hidden group relative">
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                  <CardContent className="pt-8 pb-8">
                    <motion.div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-lg`}
                      whileHover={{ rotate: 10, scale: 1.1 }}
                    >
                      <service.icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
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
