import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Manual Testing",
    color: "bg-orange-500",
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
    color: "bg-amber-600",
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
    color: "bg-yellow-700",
    skills: [
      { name: "SQL (Data Validation)", level: 88 },
      { name: "Jira", level: 92 },
      { name: "Qase / TestRail", level: 85 },
      { name: "Git (Basics)", level: 80 },
      { name: "Agile / Scrum", level: 90 },
    ],
  },
  {
    title: "MERN Stack",
    color: "bg-orange-600",
    skills: [
      { name: "React", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 78 },
      { name: "Full-Stack Development", level: 82 },
    ],
  },
  {
    title: "Angular",
    color: "bg-red-600",
    skills: [
      { name: "Angular Fundamentals", level: 75 },
      { name: "TypeScript", level: 80 },
      { name: "RxJS & Observables", level: 75 },
      { name: "Component Architecture", level: 78 },
      { name: "Services & Dependency Injection", level: 76 },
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
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
          className={`h-full ${color} rounded-full`}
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
          className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-orange-500">
            My Arsenal of Skills
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full" />
          <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
            From meticulous QA testing to building full-stack applications, here's what I can do for you:
          </p>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-4xl mx-auto">
          {[
            { label: "Years Experience", value: "3+" },
            { label: "Projects Tested", value: "50+" },
            { label: "Bugs Found", value: "1000+" },
            { label: "Happy Teams", value: "15+" }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-xl p-6 text-center border border-orange-300/30 hover:border-orange-400/60 transition-all">
              <h4 className="text-3xl font-bold text-orange-500 mb-2">{stat.value}</h4>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
              className="glass rounded-2xl p-6 hover-lift border-l-4"
              style={{ borderLeftColor: category.color.replace('bg-', '') }}>
              <h3 className="font-display text-xl font-bold mb-6 text-foreground">
                {category.title}
              </h3>
              {category.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={categoryIndex * 0.15 + skillIndex * 0.08}
                  color={category.color}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
