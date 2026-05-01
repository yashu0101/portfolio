import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, ExternalLink, Code2, Send, ArrowUpRight, MessageCircle } from "lucide-react";
import { StaggerContainer, StaggerItem, SectionHeading, ScaleIn } from "@/components/AnimatedSection";

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const phoneNumbers = [
  {
    value: "+91 8983071235",
    actions: [
      { icon: WhatsAppIcon, href: "https://wa.me/918983071235", title: "WhatsApp", color: "text-green-500 hover:bg-green-500/20" },
      { icon: Phone, href: "tel:+918983071235", title: "Call", color: "text-primary hover:bg-primary/20" },
    ],
  },
  {
    value: "+91 8806010199",
    actions: [
      { icon: Phone, href: "tel:+918806010199", title: "Call", color: "text-primary hover:bg-primary/20" },
    ],
  },
];

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "chavanyash0610@gmail.com",
    href: "mailto:chavanyash0610@gmail.com",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, India",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    icon: Code2,
    label: "GitHub",
    value: "yashu0101",
    href: "https://github.com/yashu0101",
    gradient: "from-purple-500 to-pink-400",
  },
];

const freelancePlatforms = [
  { name: "Upwork", href: "https://www.upwork.com" },
  { name: "Freelancer", href: "https://www.freelancer.com" },
  { name: "Fiverr", href: "https://www.fiverr.com" },
  { name: "LinkedIn", href: "https://www.linkedin.com" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Let's Work Together"
          subtitle="I'm available for freelance projects, contract work, and full-time opportunities. Let's build something great together."
        />

        <div className="max-w-3xl mx-auto">
          {/* CTA Card */}
          <ScaleIn>
            <Card className="mb-10 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-pink-500/5" />
              <CardContent className="relative py-6 sm:py-8 lg:py-10 text-center">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary/25"
                >
                  <Send className="h-7 w-7 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-3">Got a project in mind?</h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  I'd love to hear about your project. Send me a message and let's create something amazing.
                </p>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90 border-0 shadow-lg shadow-primary/25 text-base px-10"
                  >
                    <a href="mailto:chavanyash0610@gmail.com">
                      Send a Message <ArrowUpRight className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </ScaleIn>

          {/* Contact cards */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-10">
            {/* Phone card with both numbers */}
            <StaggerItem>
              <motion.div whileHover={{ y: -5, scale: 1.02 }} transition={{ duration: 0.3 }}>
                <Card className="card-gradient glow-hover transition-all duration-300 group">
                  <CardContent className="pt-6 pb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div
                        className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center shrink-0 shadow-lg"
                        whileHover={{ scale: 1.15, rotate: 10 }}
                      >
                        <Phone className="h-5 w-5 text-white" />
                      </motion.div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Phone</p>
                    </div>
                    <div className="space-y-3 ml-1">
                      {phoneNumbers.map((phone) => (
                        <div key={phone.value} className="flex items-center justify-between">
                          <span className="text-xs sm:text-sm font-semibold">{phone.value}</span>
                          <div className="flex items-center gap-2">
                            {phone.actions.map((action) => (
                              <motion.a
                                key={action.title}
                                href={action.href}
                                target={action.href.startsWith("http") ? "_blank" : undefined}
                                rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                title={action.title}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                className={`w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center transition-colors ${action.color}`}
                              >
                                <action.icon className="h-4 w-4" />
                              </motion.a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>

            {/* Other contact cards */}
            {contactInfo.map((item) => (
              <StaggerItem key={item.label}>
                <motion.div whileHover={{ y: -5, scale: 1.02 }} transition={{ duration: 0.3 }}>
                  <Card className="card-gradient glow-hover transition-all duration-300 group">
                    <CardContent className="flex items-center gap-4 pt-6 pb-6">
                      <motion.div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shrink-0 shadow-lg`}
                        whileHover={{ scale: 1.15, rotate: 10 }}
                      >
                        <item.icon className="h-5 w-5 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-sm font-semibold hover:text-primary transition-colors group-hover:text-primary"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold">{item.value}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Freelance platforms */}
          <ScaleIn delay={0.2}>
            <div className="text-center">
              <p className="text-sm text-muted-foreground font-medium mb-5 uppercase tracking-wider">
                Find me on freelance platforms
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {freelancePlatforms.map((platform, i) => (
                  <motion.div
                    key={platform.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.08, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      asChild
                      className="border-primary/20 hover:border-primary/50 hover:bg-primary/5 px-6"
                    >
                      <a href={platform.href} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2 text-primary" />
                        {platform.name}
                      </a>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScaleIn>
        </div>
      </div>
    </section>
  );
}
