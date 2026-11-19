import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BookOpen, Heart, Award } from 'lucide-react';
import { portfolioConfig } from '../portfolioConfig';

export default function About() {
  const { name, education, bio, interests, location, stats } = portfolioConfig.profile;
  const skills = portfolioConfig.skills;
  const experiences = portfolioConfig.experience;

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden px-6 bg-transparent">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-black uppercase tracking-[0.25em] text-white drop-shadow-md"
          >
            About
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2.5px] bg-white/80 mx-auto mt-4 rounded-full shadow-sm"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left bio & statistics card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black uppercase tracking-wider text-white font-display flex items-center gap-2">
                  <Award className="text-white" size={20} /> Profile
                </h3>
                <span className="flex items-center gap-1.5 text-xs text-zinc-300 font-mono font-bold">
                  <MapPin size={14} className="text-white" /> {location}
                </span>
              </div>
              <p className="text-zinc-200 leading-relaxed text-sm sm:text-base font-sans font-medium">
                {bio}
              </p>
              
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs uppercase tracking-wider font-bold text-zinc-400 font-mono">Education</p>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-white/10 text-white border border-white/20 mt-1 shadow-sm">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{education.degree}</h4>
                    <p className="text-xs text-zinc-400 font-medium">{education.institution} • {education.period}</p>
                  </div>
                </div>
              </div>

              {/* Interests list */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <p className="text-xs uppercase tracking-wider font-bold text-zinc-400 font-mono flex items-center gap-1.5">
                  <Heart size={14} className="text-white" /> Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full border border-white/15 bg-white/10 text-zinc-200 hover:bg-white hover:text-black transition-all duration-300 font-semibold"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass-panel glass-panel-hover p-4 sm:p-6 rounded-2xl border border-white/10 text-center shadow-md transition-all duration-300"
                >
                  <p className="text-xl sm:text-3xl font-black text-white font-display">
                    {stat.value}
                  </p>
                  <p className="text-[9px] text-zinc-400 tracking-wider uppercase font-mono mt-1 font-bold">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Skills & Timeline details */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Animated skill bars */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10 shadow-lg"
            >
              <h3 className="text-lg font-black uppercase tracking-wider text-white font-display mb-6 flex items-center justify-between">
                <span>Expertise</span>
                <span className="text-xs font-mono text-zinc-400 font-bold">STACK</span>
              </h3>
              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-zinc-200 font-sans">{skill.name}</span>
                      <span className="font-mono text-white font-bold">{skill.level}%</span>
                    </div>
                    {/* Progress track */}
                    <div className="h-[5px] w-full bg-white/10 overflow-hidden relative rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                        className="h-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Experience Timeline snippet */}
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel glass-panel-hover p-8 rounded-3xl border border-white/10"
            >
              <h3 className="text-lg font-black uppercase tracking-wider text-white font-display mb-6">Timeline</h3>
              <div className="relative border-l border-white/20 pl-6 space-y-6">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative">
                    {/* Minimalist dot timeline indicator */}
                    <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
                    <div>
                      <div className="flex justify-between items-start flex-wrap gap-1">
                        <h4 className="text-sm font-bold text-white font-display">{exp.role}</h4>
                        <span className="text-[9px] font-mono border border-white/20 text-white bg-white/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-bold shadow-xs">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-zinc-300 mt-0.5">{exp.company}</p>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-sans">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}

