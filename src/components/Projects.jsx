import React from 'react';
import { motion } from 'framer-motion';
import { Code } from 'lucide-react';
import { portfolioConfig } from '../portfolioConfig';


const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 100
    }
  }
};

export default function Projects() {
  const projects = portfolioConfig.projects;

  return (
    <section id="projects" className="py-24 relative overflow-hidden px-6 bg-transparent">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-black uppercase tracking-[0.25em] text-white drop-shadow-md"
          >
            Works
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2.5px] bg-white/80 mx-auto mt-4 rounded-full shadow-sm"
          />
          <p className="text-xs tracking-[0.1em] text-zinc-400 mt-6 max-w-md mx-auto uppercase font-mono font-bold">
            A selection of architectural & digital engineering concepts.
          </p>
        </div>

        {/* Project Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col group h-full shadow-lg"
            >
              {/* Project Image Wrapper */}
              <div className="relative h-52 overflow-hidden border-b border-white/10">
                <div className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-black/80 text-white border border-white/20 shadow-md">
                  <Code size={14} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-20 transition-opacity" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Card Details */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                <div className="space-y-2 font-sans">
                  <h3 className="text-base font-black uppercase tracking-wider text-white font-display">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[9px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-zinc-200 font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

