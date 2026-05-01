import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { FadeInRight, SectionHeading } from "@/components/AnimatedSection";

const education = [
  {
    degree: "Master of Computer Application (MCA)",
    university: "North Maharashtra University",
    location: "Nashik",
    period: "2021 - 2023",
    gradient: "from-primary to-purple-500",
  },
  {
    degree: "Bachelor of Computer Application (BCA)",
    university: "Tilak Maharashtra University",
    location: "Pune",
    period: "2019 - 2021",
    gradient: "from-purple-500 to-pink-500",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-pink-500/5 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Education" />

        <div className="max-w-2xl mx-auto space-y-6">
          {education.map((edu, i) => (
            <FadeInRight key={edu.degree} delay={i * 0.2}>
              <motion.div whileHover={{ x: 8, scale: 1.01 }} transition={{ duration: 0.3 }}>
                <Card className="card-gradient glow-hover transition-all duration-300 overflow-hidden group">
                  <div className={`h-1 w-full bg-gradient-to-r ${edu.gradient}`} />
                  <CardContent className="flex items-start gap-5 pt-7 pb-7">
                    <motion.div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center shrink-0 shadow-lg`}
                      whileHover={{ rotate: 15, scale: 1.1 }}
                    >
                      <GraduationCap className="h-7 w-7 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-muted-foreground font-medium mb-2">
                        {edu.university}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3 w-3 text-primary" />
                          {edu.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3 w-3 text-primary" />
                          {edu.period}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </FadeInRight>
          ))}
        </div>
      </div>
    </section>
  );
}
