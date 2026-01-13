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
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - QA Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple opacity-30 blur-2xl animate-pulse" />
              <div className="absolute inset-0 rounded-full border-2 border-neon-cyan/30 animate-spin-slow" />
              <div
                className="absolute inset-4 rounded-full border-2 border-neon-purple/30 animate-spin-slow"
                style={{ animationDirection: "reverse" }}
              />

              <div className="absolute inset-8 rounded-full glass-strong neon-border flex items-center justify-center overflow-hidden">
                <img
                  src="/sekhar.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Floating QA Tags */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-4 py-2 glass rounded-full text-sm text-neon-cyan">
                Postman
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute top-1/2 -left-8 px-4 py-2 glass rounded-full text-sm text-neon-purple">
                Selenium
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 left-1/4 px-4 py-2 glass rounded-full text-sm text-neon-pink">
                SQL
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - QA Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I am a detail-oriented{" "}
              <strong>QA Engineer and Tech Enthusiast</strong> with hands-on
              experience in manual testing, API testing, SQL validation, and
              Agile Scrum environments. I focus on understanding requirements,
              designing effective test cases, and identifying defects early to
              ensure high-quality software delivery. I enjoy collaborating with
              developers and product owners to build reliable, user-focused,
              bug-free applications.
            </p>

            {/* QA Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="p-4 glass rounded-xl hover-lift group">
                  <item.icon className="w-8 h-8 text-neon-cyan mb-3 group-hover:text-neon-purple transition-colors" />
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl -translate-y-1/2" />
    </section>
  );
}
