import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Globe, Database, Brain, ArrowUpRight, Play, Eye } from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projectsData = [
  {
    id: 1,
    title: "Sales & Performance Dashboard",
    category: "powerbi",
    desc: "A business intelligence solution delivering deep visual analytics of company performance metrics, profit margins, and Year-To-Date (YTD) trends.",
    tech: ["Power BI", "DAX", "Excel", "Power Query"],
    features: [
      "Interactive KPI cards mapping target milestones",
      "Dynamic profit margin & revenue analysis",
      "YTD sales performance vs target tracking",
      "Automated ETL data cleaning in Power Query"
    ],
    demoUrl: "#",
    githubUrl: "#",
    // Custom mockup renderer in CSS/JSX
    mockup: (
      <div className="w-full h-44 bg-slate-900 border border-white/5 rounded-xl p-3 flex flex-col justify-between font-sans overflow-hidden">
        {/* Dashboard Header */}
        <div className="flex justify-between items-center pb-2 border-b border-white/5">
          <span className="text-[10px] font-bold text-white tracking-wider uppercase">Sales Performance Hub</span>
          <span className="px-1.5 py-0.5 rounded text-[8px] bg-emerald-500/20 text-emerald-400 font-semibold">Active Report</span>
        </div>
        
        {/* KPI Cards Row */}
        <div className="grid grid-cols-3 gap-2 py-2">
          <div className="bg-white/5 border border-white/5 rounded p-1.5 text-center">
            <span className="block text-[8px] text-slate-400 uppercase font-medium">YTD Sales</span>
            <span className="block text-xs font-bold text-brand-400">$2.45M</span>
          </div>
          <div className="bg-white/5 border border-white/5 rounded p-1.5 text-center">
            <span className="block text-[8px] text-slate-400 uppercase font-medium">Gross Margin</span>
            <span className="block text-xs font-bold text-emerald-400">24.5%</span>
          </div>
          <div className="bg-white/5 border border-white/5 rounded p-1.5 text-center">
            <span className="block text-[8px] text-slate-400 uppercase font-medium">Target Met</span>
            <span className="block text-xs font-bold text-purple-400">92.4%</span>
          </div>
        </div>

        {/* Chart representation */}
        <div className="flex-1 flex items-end space-x-1 pt-1">
          <div className="w-full h-8 bg-brand-500/20 hover:bg-brand-500/40 rounded-t transition-colors relative" style={{height: '60%'}}>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 text-[6px] text-slate-400">Q1</span>
          </div>
          <div className="w-full h-12 bg-brand-accent/20 hover:bg-brand-accent/40 rounded-t transition-colors relative" style={{height: '85%'}}>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 text-[6px] text-slate-400">Q2</span>
          </div>
          <div className="w-full h-10 bg-brand-purple/20 hover:bg-brand-purple/40 rounded-t transition-colors relative" style={{height: '70%'}}>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 text-[6px] text-slate-400">Q3</span>
          </div>
          <div className="w-full h-14 bg-indigo-500/20 hover:bg-indigo-500/40 rounded-t transition-colors relative" style={{height: '95%'}}>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 text-[6px] text-slate-400">Q4</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    title: "ApexRetail Analytics Web Hub",
    category: "analytics",
    desc: "A custom full-stack web application designed for automatic Excel report ingestion, parsing, cleaning, and reporting.",
    tech: ["Python", "Pandas", "React", "Tailwind CSS", "ChartJS"],
    features: [
      "Automated pivot table calculations on upload",
      "Dynamic Excel parsing (VLOOKUP/XLOOKUP merges)",
      "Interactive multi-variable charts generation",
      "One-click PDF/CSV business report export"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/AryanBoga",
    mockup: (
      <div className="w-full h-44 bg-slate-900 border border-white/5 rounded-xl p-3 flex flex-col justify-between font-mono overflow-hidden">
        {/* Interface code top bar */}
        <div className="flex justify-between items-center text-[8px] text-slate-400 border-b border-white/5 pb-2">
          <span>uploader.py</span>
          <div className="flex space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          </div>
        </div>

        {/* Code Snippet representation */}
        <div className="flex-1 text-[8px] text-slate-300 py-2 space-y-1 overflow-y-auto">
          <div className="text-brand-400">import pandas as pd</div>
          <div>df = pd.read_excel(file_path)</div>
          <div className="text-emerald-400"># Perform auto VLOOKUP join</div>
          <div>merged_df = df.merge(lookup_sheet, on='SKU_ID')</div>
          <div className="text-purple-400">pivot = merged_df.groupby('Region').sum()</div>
          <div className="text-amber-400">return pivot.to_json()</div>
        </div>

        {/* Upload success notification */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded px-2 py-1 text-[8px] flex items-center justify-between">
          <span>Dataset successfully ingested</span>
          <span className="font-bold">200 OK</span>
        </div>
      </div>
    )
  },
  {
    id: 3,
    title: "SimuLab: Virtual Physics Simulator",
    category: "webdev",
    desc: "An interactive, web-based physics simulator displaying physical laws through high-precision vector graphics and live calculations. Inspired by CDAC research.",
    tech: ["React.js", "Framer Motion", "SVG Coordinates", "Tailwind CSS"],
    features: [
      "High-precision interactive SVG apparatus design",
      "Real-time calculations for pendulum & friction forces",
      "Dynamic sliders to alter gravity, length, and mass",
      "Responsive accessibility conforming to CDAC designs"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/AryanBoga",
    mockup: (
      <div className="w-full h-44 bg-slate-900 border border-white/5 rounded-xl p-3 flex flex-col justify-between overflow-hidden relative">
        {/* Lab screen header */}
        <div className="flex justify-between items-center text-[8px] border-b border-white/5 pb-1 text-slate-400">
          <span className="font-semibold text-white">Experiment 4: Simple Pendulum</span>
          <span className="text-brand-accent">9.81 m/s²</span>
        </div>

        {/* SVG Pendulum Mockup animation */}
        <div className="flex-1 flex justify-center items-center py-2 relative">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {/* Stand */}
            <line x1="50" y1="5" x2="50" y2="15" stroke="#475569" strokeWidth="2" />
            <line x1="30" y1="5" x2="70" y2="5" stroke="#475569" strokeWidth="3" />
            {/* Swinging bob */}
            <g transform="translate(50,15)">
              <g className="animate-[spin_4s_ease-in-out_infinite]" style={{ transformOrigin: 'top center' }}>
                <line x1="0" y1="0" x2="0" y2="40" stroke="#38bdf8" strokeWidth="1.5" />
                <circle cx="0" cy="40" r="8" fill="url(#bobGrad)" stroke="#14b8a6" strokeWidth="1" />
              </g>
            </g>
            <defs>
              <radialGradient id="bobGrad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Slider Controls simulation */}
        <div className="flex space-x-2 pt-1 border-t border-white/5 text-[7px] text-slate-400">
          <span className="flex-1">String Length: 40cm</span>
          <span className="flex-1">Angle: 45°</span>
        </div>
      </div>
    )
  },
  {
    id: 4,
    title: "Predictive House Valuation Model",
    category: "ai",
    desc: "A beginner-friendly Machine Learning regression model deployed as an interactive dashboard forecasting housing prices based on localized variables.",
    tech: ["Python", "Scikit-Learn", "Streamlit", "Matplotlib"],
    features: [
      "Multi-variable linear & random forest regressions",
      "Interactive data filter sliders for ML inputs",
      "Correlation heatmaps analyzing key pricing drivers",
      "Calculates RMSE and R² metrics dynamically"
    ],
    demoUrl: "#",
    githubUrl: "https://github.com/AryanBoga",
    mockup: (
      <div className="w-full h-44 bg-slate-900 border border-white/5 rounded-xl p-3 flex flex-col justify-between font-sans overflow-hidden">
        {/* ML dashboard header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-2 text-slate-400 text-[8px]">
          <span className="font-bold text-white">HousePriceML v1.0</span>
          <span>R² Score: 0.89</span>
        </div>

        {/* Correlation heat map block */}
        <div className="grid grid-cols-4 gap-1.5 py-2">
          <div className="bg-rose-500/80 rounded h-5 flex items-center justify-center text-[7px] text-white font-bold">0.82</div>
          <div className="bg-rose-500/50 rounded h-5 flex items-center justify-center text-[7px] text-white font-bold">0.54</div>
          <div className="bg-blue-500/30 rounded h-5 flex items-center justify-center text-[7px] text-white font-bold">-0.2</div>
          <div className="bg-rose-500/90 rounded h-5 flex items-center justify-center text-[7px] text-white font-bold">0.89</div>
          
          <div className="col-span-4 text-[7px] text-slate-400 font-mono text-center">
            Correlation Matrix: SqFt vs Pricing
          </div>
        </div>

        {/* Model prediction result */}
        <div className="bg-brand-500/10 border border-brand-500/20 rounded p-1.5 flex items-center justify-between text-[8px]">
          <span className="text-slate-400">Predicted Price:</span>
          <span className="font-bold text-brand-400 text-xs">$420,500</span>
        </div>
      </div>
    )
  }
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const filteredProjects = filter === "all"
    ? projectsData
    : projectsData.filter(proj => proj.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
          >
            Featured <span className="text-gradient">Projects</span>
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
            Explore my technical portfolio spanning Business Dashboards, data systems, interactive applications, and ML algorithms.
          </motion.p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {[
            { id: "all", label: "All Projects" },
            { id: "powerbi", label: "Power BI Reports" },
            { id: "analytics", label: "Data Analytics" },
            { id: "webdev", label: "Web Apps" },
            { id: "ai", label: "AI/ML Model" }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-4.5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                filter === btn.id
                  ? "bg-brand-500 text-white shadow-md shadow-brand-500/25"
                  : "glass-card border border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="glass-card rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-lg hover:shadow-xl hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 flex flex-col"
              >
                
                {/* Mockup Display Box */}
                <div className="p-4 bg-slate-100 dark:bg-black/30 border-b border-slate-200 dark:border-white/5 flex items-center justify-center">
                  {project.mockup}
                </div>

                {/* Card Info Content */}
                <div className="p-6.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    
                    {/* Category Label */}
                    <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest bg-brand-500/10 text-brand-600 dark:text-brand-400">
                      {project.category === 'powerbi' ? 'BI & Dashboard' : project.category === 'analytics' ? 'Data Analytics' : project.category === 'webdev' ? 'Web Development' : 'AI / Machine Learning'}
                    </span>

                    {/* Title */}
                    <h3 className="font-display font-black text-xl text-slate-800 dark:text-white">
                      {project.title}
                    </h3>

                    {/* Desc */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.desc}
                    </p>

                    {/* Features checklist */}
                    <ul className="space-y-1.5">
                      {project.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center space-x-2 text-xs text-slate-650 dark:text-slate-350">
                          <span className="h-1 w-1 rounded-full bg-brand-accent flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions & Tech bottom row */}
                  <div className="mt-8 space-y-4.5">
                    {/* Tech tag row */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200/50 dark:bg-white/5 text-slate-700 dark:text-slate-450 border border-slate-250 dark:border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-4 pt-2 border-t border-slate-100 dark:border-white/5">
                      <a
                        href={project.demoUrl}
                        onClick={(e) => {
                          if (project.demoUrl === '#') {
                            e.preventDefault();
                            alert(`Demo page for ${project.title} (Simulated representation)`);
                          }
                        }}
                        className="flex-1 flex justify-center items-center space-x-1.5 py-2.5 rounded-lg text-xs font-bold transition-all bg-brand-500 text-white hover:bg-brand-600 shadow-md shadow-brand-500/10"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Interactive Demo</span>
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex justify-center items-center space-x-1.5 py-2.5 rounded-lg text-xs font-bold transition-all border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
