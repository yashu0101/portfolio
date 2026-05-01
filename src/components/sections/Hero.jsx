import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, ArrowRight, Sparkles, Download } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const roles = [
  "Full-Stack Developer",
  "React.js Expert",
  "React Native Developer",
  "MERN Stack Developer",
  "Freelancer",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-purple-500/15 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 150 }}
          >
            <Badge
              variant="outline"
              className="mb-8 text-sm px-5 py-2 border-primary/30 bg-primary/5 glow"
            >
              <motion.span
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 mr-2.5 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
              />
              <Sparkles className="h-3.5 w-3.5 mr-1.5 text-primary" />
              Available for Freelance Projects
            </Badge>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6"
          >
            Hi, I'm{" "}
            <motion.span
              className="gradient-text-animate inline-block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
            >
              Yash Chavan
            </motion.span>
          </motion.h1>

          {/* Role typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="h-12 mb-4 relative flex items-center justify-center"
          >
            {roles.map((role, i) => (
              <motion.span
                key={role}
                className="absolute text-xl sm:text-2xl font-semibold text-muted-foreground"
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: [20, 0, 0, -20],
                  filter: ["blur(4px)", "blur(0px)", "blur(0px)", "blur(4px)"],
                }}
                transition={{
                  duration: 3,
                  delay: i * 3,
                  repeat: Infinity,
                  repeatDelay: (roles.length - 1) * 3,
                  times: [0, 0.1, 0.9, 1],
                }}
              >
                {role}
              </motion.span>
            ))}
          </motion.div>

          {/* Location */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-base text-muted-foreground mb-5 flex items-center justify-center gap-2"
          >
            <MapPin className="h-4 w-4 text-primary" />
            Pune, India
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            4+ years of experience building scalable web & mobile applications using
            <span className="text-foreground font-semibold"> React.js, React Native, Node.js & Firebase</span>.
            Specializing in production-grade design systems, RBAC-secured SaaS dashboards, payment integrations, and real-time features.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90 border-0 shadow-lg shadow-primary/25 text-base px-8"
              >
                <a href="#contact">
                  Let's Work Together <ArrowRight className="h-4 w-4 ml-2" />
                </a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="text-base px-8 border-primary/30 hover:bg-primary/5"
              >
                <a href="#projects">View My Work</a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="text-base px-8 border-primary/30 hover:bg-primary/5"
              >
                <a href={`${import.meta.env.BASE_URL}resume.pdf`} download="Yash_Chavan_Resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4 mr-2" />
                  Resume
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-16 grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-sm sm:max-w-lg mx-auto"
          >
            {[
              { target: "4", suffix: "+", label: "Years Experience" },
              { target: "13", suffix: "+", label: "Projects Delivered" },
              { target: "3", suffix: "", label: "Companies" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-16"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-primary/30 mx-auto flex items-start justify-center p-1.5"
            >
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-primary"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
