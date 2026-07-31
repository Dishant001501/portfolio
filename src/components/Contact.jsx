import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send } from 'lucide-react';
import { portfolioConfig } from '../portfolioConfig';

const LinkedInIcon = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="36" width="36" xmlns="http://www.w3.org/2000/svg">
    <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="36" width="36" xmlns="http://www.w3.org/2000/svg">
    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
  </svg>
);

const contactPlatforms = [
  {
    name: "LinkedIn",
    key: "linkedin",
    icon: <LinkedInIcon />,
    description: "Professional networking and industry connections.",
    label: "Connect on LinkedIn"
  },
  {
    name: "WhatsApp",
    key: "whatsapp",
    icon: <MessageCircle size={36} />,
    description: "Direct messaging for projects or feedback.",
    label: "Chat on WhatsApp"
  },
  {
    name: "Instagram",
    key: "instagram",
    icon: <InstagramIcon />,
    description: "Visual portfolio updates and updates.",
    label: "Follow on Instagram"
  }
];

export default function Contact() {
  const contactLinks = portfolioConfig.contact;

  return (
    <section id="contact" className="py-24 relative overflow-hidden px-6 bg-transparent">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-black uppercase tracking-[0.25em] text-white drop-shadow-md"
          >
            Connect
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2.5px] bg-white/80 mx-auto mt-4 rounded-full shadow-sm"
          />
          <p className="text-xs tracking-[0.1em] text-zinc-400 mt-6 max-w-md mx-auto uppercase font-mono font-bold">
            Get in touch via professional & creative channels.
          </p>
        </div>

        {/* Contact Method Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactPlatforms.map((platform, idx) => {
            const link = contactLinks[platform.key] || "#";
            return (
              <motion.a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover rounded-3xl p-8 border border-white/10 flex flex-col justify-between items-start space-y-6 group transition-all duration-500 hover:-translate-y-2 hover:border-white/30 shadow-lg h-full"
              >
                {/* Icon background wrapper */}
                <div className="p-4 rounded-2xl bg-white/10 text-white transition-all duration-500 group-hover:scale-105 group-hover:bg-white group-hover:text-black border border-white/20 shadow-md">
                  {platform.icon}
                </div>

                <div className="space-y-2 font-sans">
                  <h3 className="text-lg font-black uppercase tracking-wider text-white font-display">
                    {platform.name}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                    {platform.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 text-xs font-bold text-white group-hover:underline font-sans">
                  {platform.label} <Send size={12} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

