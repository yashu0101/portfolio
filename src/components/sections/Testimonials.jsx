import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/AnimatedSection";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Sam",
    role: "Founder, LeadGeneration.io",
    location: "United Kingdom",
    text: "Yash single-handedly built our entire ERP platform — Stato — from scratch. Backend, frontend, integrations, deployment — everything. The quality of work was exceptional, and he delivered consistently sprint after sprint. Highly recommend.",
    rating: 5,
    project: "Stato ERP Platform",
  },
  {
    name: "Client",
    role: "Startup Founder",
    location: "India",
    text: "Excellent full-stack developer who understands both the technical and business side. Delivered a complex travel booking platform with payment integration, multi-role access, and mobile apps on time.",
    rating: 5,
    project: "Travel & Tour Platform",
  },
  {
    name: "Client",
    role: "Product Manager",
    location: "Remote",
    text: "Yash built our recruiter SaaS platform with an incredible custom design system and rock-solid authentication. His attention to detail and ability to work independently made the entire process smooth.",
    rating: 5,
    project: "Beekey Recruiter Platform",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  function go(dir) {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  }

  const t = testimonials[current];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Client Feedback"
          subtitle="What people say about working with me"
        />

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -80 }}
              transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <Card className="card-gradient glow overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-purple-500 to-pink-500" />
                <CardContent className="pt-10 pb-10 px-8 sm:px-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/20"
                  >
                    <Quote className="h-7 w-7 text-white" />
                  </motion.div>

                  <div className="flex items-center justify-center gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 + i * 0.08, type: "spring" }}
                      >
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 italic">
                    "{t.text}"
                  </p>

                  <div className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {t.name[0]}
                    </div>
                    <p className="font-bold text-base mt-2">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                    <p className="text-xs text-primary font-medium mt-1">{t.project}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center hover:bg-primary/10 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-primary" />
            </motion.button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 h-2.5 bg-gradient-to-r from-primary to-purple-500"
                      : "w-2.5 h-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center hover:bg-primary/10 transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-primary" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
