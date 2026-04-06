import { motion } from "framer-motion";
import { Heart, Bug } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center">
            <h4 className="font-semibold text-orange-500 mb-2">🎯 Philosophy</h4>
            <p className="text-sm text-muted-foreground">Find bugs before users do</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center">
            <h4 className="font-semibold text-orange-500 mb-2">🚀 Goal</h4>
            <p className="text-sm text-muted-foreground">Build reliable software</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center">
            <h4 className="font-semibold text-orange-500 mb-2">💪 Approach</h4>
            <p className="text-sm text-muted-foreground">Thorough & methodical</p>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8 border-t border-border/30">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted-foreground flex items-center gap-2 text-sm">
            Made with <Bug className="w-4 h-4 text-orange-500" /> and{" "}
            <Heart className="w-4 h-4 text-orange-500 fill-orange-500" /> by{" "}
            <span className="text-orange-500 font-semibold">Sekhar Thapa</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} · All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
