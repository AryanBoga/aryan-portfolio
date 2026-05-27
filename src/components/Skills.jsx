import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Code, Globe, Database, Brain, ArrowUpRight } from 'lucide-react';

const skillCategories = [
  {
    id: "data",
    name: "Data Analytics & BI",
    icon: BarChart3,
    color: "from-teal-400 to-emerald-500",
    skills: [
      { name: "Power BI (DAX, Modeling)", level: 90 },
      { name: "Excel (Pivot Tables, V/XLOOKUP, IF)", level: 95 },
      { name: "Data Cleaning & ETL", level: 88 },
      { name: "Data Visualization & Dashboard Design", level: 92 },
      { name: "Business Intelligence & Reporting", level: 85 }
    ]
  },
  {
    id: "programming",
    name: "Programming",
    icon: Code,
    color: "from-sky-400 to-blue-500",
    skills: [
      { name: "Python (Pandas, Numpy)", level: 85 },
      { name: "C++ (OOPs, DS)", level: 80 },
      { name: "JavaScript (ES6+, Async)", level: 88 }
    ]
  },
  {
    id: "web",
    name: "Web Development",
    icon: Globe,
    color: "from-purple-400 to-indigo-500",
    skills: [
      { name: "React.js", level: 85 },
      { name: "HTML5 & CSS3 (Flex/Grid)", level: 92 },
      { name: "Tailwind CSS & Glassmorphism", level: 90 },
      { name: "Node.js & Express", level: 75 }
    ]
  },
  {
    id: "databases",
    name: "Databases",
    icon: Database,
    color: "from-pink-400 to-rose-500",
    skills: [
      { name: "MySQL (Queries, Joins)", level: 85 },
      { name: "MongoDB", level: 78 }
    ]
  },
  {
    id: "soft",
    name: "Soft Skills",
    icon: Brain,
    color: "from-amber-400 to-orange-500",
    skills: [
      { name: "Problem Solving", level: 95 },
      { name: "Data Interpretation", level: 92 },
      { name: "Team Coordination", level: 90 },
      { name: "Time Management", level: 88 },
      { name: "Critical Thinking", level: 92 }
    ]
  }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredCategories = activeTab === "all"
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
          >
            My Technical <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-brand-500 to-brand-purple mx-auto mt-3 rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-500 dark:text-slate-400 mt-4 text-sm sm:text-base max-w-lg mx-auto"
          >
            A breakdown of my technical capabilities across analysis tools, coding environments, and interface stacks.
          </motion.p>
        </div>

        {/* Tab switchers */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4.5 py-2.5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 ${
              activeTab === "all"
                ? "bg-brand-500 text-white shadow-md shadow-brand-500/20"
                : "glass-card border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center space-x-2 px-4.5 py-2.5 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-300 ${
                  activeTab === category.id
                    ? "bg-brand-500 text-white shadow-md shadow-brand-500/20"
                    : "glass-card border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={category.id}
                  className="glass-card rounded-2xl p-6.5 border border-slate-200 dark:border-white/10 shadow-lg hover:shadow-xl hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300"
                >
                  <div className="flex items-center space-x-3.5 mb-6 pb-4 border-b border-slate-150 dark:border-white/5">
                    <div className={`p-3.5 rounded-xl bg-gradient-to-tr ${category.color} text-white shadow-md`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">
                        {category.name}
                      </h3>
                      <span className="text-xs text-brand-500 font-semibold uppercase tracking-wider">
                        {category.skills.length} competencies
                      </span>
                    </div>
                  </div>

                  {/* Skills lists inside category */}
                  <div className="space-y-4.5">
                    {category.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-sm font-semibold text-slate-700 dark:text-slate-300">
                          <span>{skill.name}</span>
                          <span className="text-brand-500 font-mono">{skill.level}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
