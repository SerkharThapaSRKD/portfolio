import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Bug,
  CheckCircle,
  Database,
  ShieldCheck,
  ClipboardCheck,
  TestTube2,
} from "lucide-react";

const highlights = [
  {
    icon: Bug,
    title: "Defect Detection",
    desc: "Identifying bugs early to reduce production issues",
  },
  {
    icon: ClipboardCheck,
    title: "Test Case Design",
    desc: "Creating clear, effective, and reusable test cases",
  },
  {
    icon: TestTube2,
    title: "API & Functional Testing",
    desc: "Validating APIs and core functionality",
  },
  {
    icon: Database,
    title: "Database Validation",
    desc: "Verifying backend data using SQL queries",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Ensuring reliability, stability, and user satisfaction",
  },
  {
    icon: CheckCircle,
    title: "Regression Testing",
    desc: "Ensuring new changes don’t break existing features",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-orange-500">
            About Me
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-1 gap-16 items-center max-w-3xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Hey! I'm <strong className="text-orange-500 text-xl">Sekhar</strong>, a passionate{" "}
              <strong className="text-foreground">QA Engineer & Full-Stack Developer</strong> with a mission to build reliable, user-focused software. 
            </p>

            <div className="bg-gradient-to-r from-orange-500/10 to-amber-600/10 rounded-2xl p-6 mb-8 border border-orange-300/30">
              <p className="text-muted-foreground leading-relaxed">
                I love the detective work of finding bugs before they reach users. From crafting detailed test cases 
                and validating APIs with Postman, to writing SQL queries and collaborating in Agile teams — I bring 
                a thorough, methodical approach to quality assurance. When I'm not testing, I'm building full-stack 
                applications with React, Node.js, and MongoDB!
              </p>
            </div>

            <p className="text-center text-muted-foreground mb-12 font-medium">
              ✨ <span className="text-orange-500">What I bring to the table:</span> ✨
            </p>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="p-4 glass rounded-2xl hover-lift group border border-orange-300/40 hover:border-orange-400/60">
                  <item.icon className="w-8 h-8 text-orange-500 mb-3 group-hover:scale-110 transition-all group-hover:text-orange-600" />
                  <h3 className="font-semibold mb-1 text-foreground text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-12 text-center">
              <p className="text-muted-foreground italic mb-4">
                "Quality is not an act, it is a habit." — Building better software, one test at a time! 🚀
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
