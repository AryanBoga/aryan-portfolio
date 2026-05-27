import { motion } from 'framer-motion';
import { Languages as LangIcon } from 'lucide-react';

export default function Languages() {
  const languages = [
    { name: "Telugu", level: "Native", percentage: 100, color: "stroke-brand-500 text-brand-500" },
    { name: "English", level: "Fluent", percentage: 95, color: "stroke-brand-accent text-brand-accent" },
    { name: "Hindi", level: "Fluent", percentage: 95, color: "stroke-brand-purple text-brand-purple" },
    { name: "Marathi", level: "Fluent", percentage: 85, color: "stroke-indigo-500 text-indigo-500" }
  ];

  return (
    <section id="languages" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
          >
            Language <span className="text-gradient">Fluency</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-brand-500 to-brand-purple mx-auto mt-3 rounded-full"
          />
        </div>

        {/* Circular Gauges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto justify-items-center">
          {languages.map((lang, index) => {
            const radius = 40;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference - (lang.percentage / 100) * circumference;

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={lang.name}
                className="glass-card rounded-2xl p-6.5 border border-slate-200 dark:border-white/10 shadow-md text-center hover:scale-105 transition-all duration-300 w-44"
              >
                {/* SVG Gauge */}
                <div className="relative w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    {/* Background Ring */}
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      className="stroke-slate-200 dark:stroke-white/5 fill-none"
                      strokeWidth="6"
                    />
                    {/* Animated foreground ring */}
                    <motion.circle
                      cx="48"
                      cy="48"
                      r={radius}
                      className={`fill-none ${lang.color.split(' ')[0]}`}
                      strokeWidth="6"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* Percentage label in middle */}
                  <div className="absolute inset-0 flex flex-col justify-center items-center">
                    <span className="text-lg font-mono font-bold text-slate-800 dark:text-white">
                      {lang.percentage}%
                    </span>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-base text-slate-800 dark:text-white">
                  {lang.name}
                </h3>
                <span className={`text-xs font-semibold uppercase tracking-wider ${lang.color.split(' ')[1]} mt-1 block`}>
                  {lang.level}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
