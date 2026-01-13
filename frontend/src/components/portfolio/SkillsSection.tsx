import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Manual Testing",
    color: "neon-cyan",
    skills: [
      { name: "Test Case Design", level: 90 },
      { name: "Functional Testing", level: 88 },
      { name: "Regression Testing", level: 85 },
      { name: "Smoke & Sanity Testing", level: 82 },
      { name: "Bug Reporting & Tracking", level: 90 },
    ],
  },
  {
    title: "Automation & API Testing",
    color: "neon-purple",
    skills: [
      { name: "Selenium (Basics)", level: 75 },
      { name: "Postman (API Testing)", level: 90 },
      { name: "API Validation", level: 85 },
      { name: "Test Automation Concepts", level: 78 },
      { name: "Python (Basics)", level: 72 },
    ],
  },
  {
    title: "Database, Tools & Process",
    color: "neon-pink",
    skills: [
      { name: "SQL (Data Validation)", level: 88 },
      { name: "Jira", level: 92 },
      { name: "Qase / TestRail", level: 85 },
      { name: "Git (Basics)", level: 80 },
      { name: "Agile / Scrum", level: 90 },
    ],
  },
];

function SkillBar({
  name,
  level,
  delay,
  color,
}: {
  name: string;
  level: number;
  delay: number;
  color: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const colorMap: Record<string, string> = {
    "neon-cyan": "from-neon-cyan to-cyan-400",
    "neon-purple": "from-neon-purple to-purple-400",
    "neon-pink": "from-neon-pink to-pink-400",
  };

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-foreground font-medium">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${colorMap[color]} rounded-full`}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">QA Skills & Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              className="glass rounded-2xl p-6 hover-lift">
              <h3
                className={`font-display text-2xl font-bold mb-6 text-${category.color}`}>
                {category.title}
              </h3>
              {category.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={categoryIndex * 0.2 + skillIndex * 0.1}
                  color={category.color}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* QA Tool Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-6">
          {["🧪", "🐞", "🗄️", "📋", "🔁", "⚙️", "☁️"].map((icon, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="w-16 h-16 glass rounded-xl flex items-center justify-center text-3xl hover-lift">
              {icon}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute top-1/4 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-neon-purple/5 rounded-full blur-3xl" />
    </section>
  );
}
