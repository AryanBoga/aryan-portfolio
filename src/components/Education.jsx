import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin, Award } from 'lucide-react';

export default function Education() {
  const coursework = [
    "Data Structures",
    "Algorithms",
    "Computer Networks",
    "Operating Systems",
    "Software Engineering",
    "Business Intelligence"
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-black/20">
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
          >
            Education & <span className="text-gradient">Academics</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-brand-500 to-brand-purple mx-auto mt-3 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Degree Card (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-white/10 shadow-lg flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-purple text-white shadow-lg">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest bg-brand-500/10 text-brand-600 dark:text-brand-400 mb-1">
                    Bachelor of Science
                  </span>
                  <h3 className="font-display font-black text-lg sm:text-xl text-slate-800 dark:text-white">
                    Computer Engineering
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <h4 className="font-display font-bold text-base text-slate-700 dark:text-slate-200">
                  Shah and Anchor Kutchi Engineering College
                </h4>
                
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="h-4 w-4 text-brand-500" />
                    <span>Mumbai, India</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="h-4 w-4 text-brand-500" />
                    <span>2023 – 2027</span>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-650 dark:text-slate-400 leading-relaxed pt-2">
                Engaging in core algorithms, database optimization theories, and data science architectures. Currently maintaining an outstanding scholastic record with a strong focus on practical laboratory operations and software applications.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center space-x-2 text-brand-600 dark:text-brand-400">
              <Award className="h-5 w-5" />
              <span className="text-sm font-bold tracking-wide uppercase">First Class Distinction Track</span>
            </div>
          </motion.div>

          {/* Relevant Coursework Card (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-white/10 shadow-lg flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3.5 mb-2 pb-4 border-b border-slate-100 dark:border-white/5">
                <div className="p-3 rounded-lg bg-brand-accent/10 text-brand-accent">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">
                  Relevant Coursework
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2">
                {coursework.map((course) => (
                  <div
                    key={course}
                    className="flex items-center space-x-2.5 p-3 rounded-xl bg-slate-100/50 dark:bg-white/5 border border-slate-200/40 dark:border-white/5"
                  >
                    <div className="h-2 w-2 rounded-full bg-brand-purple" />
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-350">
                      {course}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 text-xs text-slate-400 font-mono text-center">
              Curriculum aligned with IEEE / ACM standards
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
