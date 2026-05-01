import { motion } from "framer-motion";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t py-10 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-primary/[0.02] to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-center gap-2">
          <Logo size={30} />
          <span className="text-muted-foreground">|</span>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Yash Chavan
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
