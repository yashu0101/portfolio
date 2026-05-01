import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Smartphone, CreditCard, Shield } from "lucide-react";
import { StaggerContainer, StaggerItem, SectionHeading } from "@/components/AnimatedSection";

const highlights = [
  {
    icon: Code2,
    title: "MERN Stack",
    description: "Expert in MongoDB, Express, React & Node.js for full-stack development",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform",
    description: "React Native for iOS & Android mobile applications",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description: "Stripe payment gateway, booking flows & transaction handling",
    gradient: "from-green-500 to-emerald-400",
  },
  {
    icon: Shield,
    title: "Authentication",
    description: "JWT, SSO, Firebase Auth with Google & Facebook OAuth",
    gradient: "from-orange-500 to-amber-400",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="About Me"
          subtitle="Result-oriented Full-Stack Developer with hands-on experience in delivering production-ready web and mobile applications with secure payments, SSO authentication, and real-time features."
        />

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {highlights.map((item) => (
            <StaggerItem key={item.title}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Card className="text-center h-full card-gradient glow-hover transition-all duration-300 overflow-hidden group">
                  <CardContent className="pt-8 pb-8 relative">
                    <motion.div
                      className={`mx-auto w-14 h-14 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.7 }}
                    >
                      <item.icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>

                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/50 transition-all duration-500" />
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
