import { motion } from "framer-motion";
import { Heart, Bug } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted-foreground flex items-center gap-2">
            Ensuring quality with <Bug className="w-4 h-4 text-neon-cyan" /> and{" "}
            <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" /> by{" "}
            <span className="text-gradient font-semibold">Sekhar Thapa</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} · QA Engineer Portfolio · All rights
            reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
