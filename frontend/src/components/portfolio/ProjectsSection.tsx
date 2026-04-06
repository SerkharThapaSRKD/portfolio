import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: '3D Portfolio',
    description: 'An immersive 3D portfolio website built with Three.js and React, featuring interactive animations and particle effects.',
    tags: ['React', 'Three.js', 'Framer Motion', 'TypeScript'],
    color: 'from-neon-cyan to-blue-500',
    emoji: '🌌',
  },
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory, payment processing, and admin dashboard.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
    color: 'from-neon-purple to-pink-500',
    emoji: '🛒',
  },
  {
    title: 'QA Testing Suite',
    description: 'Comprehensive testing framework with automated API tests, SQL validation, and regression testing capabilities.',
    tags: ['Selenium', 'Postman', 'Python', 'SQL'],
    color: 'from-neon-pink to-orange-500',
    emoji: '🧪',
  },
  {
    title: 'Social Media App',
    description: 'A real-time social platform with live chat, notifications, and content sharing capabilities.',
    tags: ['React Native', 'Firebase', 'Node.js', 'Socket.io'],
    color: 'from-green-400 to-neon-cyan',
    emoji: '📱',
  },
];

function ProjectCard({ project, index, isActive }: { project: typeof projects[0]; index: number; isActive: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: isActive ? 1 : 0.85 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative w-full max-w-lg mx-auto transition-all duration-500 ${isActive ? 'z-10' : 'z-0 opacity-50'}`}
    >
      <div className="glass rounded-2xl overflow-hidden group hover-lift">
        {/* Project Visual */}
        <div className="h-48 bg-slate-700 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-50 group-hover:scale-125 transition-transform duration-500">
            {project.emoji}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-50" />
          
          {/* Hover Actions */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-cosmic-dark/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 glass rounded-full border border-orange-500/50"
            >
              <Github className="w-6 h-6 text-foreground" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 glass rounded-full border border-orange-500/50"
            >
              <ExternalLink className="w-6 h-6 text-foreground" />
            </motion.button>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display text-2xl font-bold text-foreground mb-3">{project.title}</h3>
          <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs glass rounded-full text-neon-cyan border border-neon-cyan/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextProject = () => setActiveIndex((prev) => (prev + 1) % projects.length);
  const prevProject = () => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-orange-500">
            Work I'm Proud Of
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full" />
          <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
            A showcase of projects where I've tested quality assurance, built full-stack solutions, and made an impact.
          </p>
        </motion.div>

        {/* Project Carousel */}
        <div className="relative">
          <div className="flex items-center justify-center gap-8 overflow-hidden">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`transition-all duration-500 ${
                  index === activeIndex ? 'block' : 'hidden md:block'
                }`}
              >
                <ProjectCard project={project} index={index} isActive={index === activeIndex} />
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevProject}
              className="p-3 glass rounded-full border border-orange-500/50"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </motion.button>
            
            <div className="flex gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-neon-cyan w-8'
                      : 'bg-muted hover:bg-muted-foreground'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextProject}
              className="p-3 glass rounded-full border border-orange-500/50"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
