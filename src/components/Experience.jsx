import { motion } from 'framer-motion';
import { Calendar, Briefcase, ChevronRight, Award, Zap, Code, ShieldCheck } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: "Project Research Intern",
      company: "CDAC (Centre for Development of Advanced Computing)",
      location: "Mumbai, India",
      duration: "Present – October 2025",
      type: "Research & Development",
      tags: ["SVG Asset Design", "HTML5/CSS3", "JavaScript", "Virtual Simulations", "Web Accessibility"],
      bullets: [
        "Collaborated on designing and engineering interactive virtual laboratory applications for student digital learning.",
        "Created high-precision scalable vector graphics (SVG) coordinates and interfaces simulating physical laboratory equipment.",
        "Refined and optimized front-end web interfaces to ensure lightweight loading times and seamless, lag-free transitions.",
        "Conducted code modifications and interface tests resulting in enhanced accessibility standards across multiple client screen sizes.",
        "Leveraged interactive event-handling to trigger real-time physics measurements on virtual gauges and tools."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-black/20">
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
          >
            Professional <span className="text-gradient">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-brand-500 to-brand-purple mx-auto mt-3 rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              key={index}
              className="relative pl-8 sm:pl-10 pb-4 last:pb-0"
            >
              {/* Vertical line indicator */}
              <div className="absolute left-3.5 sm:left-[17px] top-2 bottom-0 w-0.5 bg-gradient-to-b from-brand-500 via-brand-accent to-slate-200 dark:to-white/5" />
              
              {/* Icon marker */}
              <div className="absolute left-0 top-0 h-8 sm:h-9 w-8 sm:w-9 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-lg shadow-brand-500/20 z-10">
                <Briefcase className="h-4 w-4" />
              </div>

              {/* Card content */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-white/10 shadow-lg hover:shadow-xl hover:border-slate-300 dark:hover:border-white/15 transition-all duration-300">
                
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-150 dark:border-white/5 mb-6">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-brand-500/10 text-brand-600 dark:text-brand-400 mb-2">
                      {exp.type}
                    </span>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-slate-800 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-slate-500 dark:text-slate-400 text-sm font-medium">
                    <div className="flex items-center space-x-1.5 sm:justify-end">
                      <Calendar className="h-4 w-4 text-brand-500" />
                      <span>{exp.duration}</span>
                    </div>
                    <span className="mt-1">{exp.location}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3.5 mb-6">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start text-sm sm:text-base text-slate-600 dark:text-slate-400">
                      <ChevronRight className="h-4.5 w-4.5 text-brand-accent mt-1 mr-2 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
