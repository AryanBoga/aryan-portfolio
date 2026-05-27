import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, BarChart2, Code, Database, Cpu, Terminal } from 'lucide-react';
import avatarSvg from '../assets/avatar-placeholder.svg';

const roles = [
  "Computer Engineering Student",
  "Data Analytics Enthusiast",
  "Power BI Developer",
  "Frontend & Backend Developer"
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const activeRole = roles[currentRoleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(activeRole.substring(0, currentText.length - 1));
      }, 35);
    } else {
      timer = setTimeout(() => {
        setCurrentText(activeRole.substring(0, currentText.length + 1));
      }, 70);
    }

    if (!isDeleting && currentText === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-mesh"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Left */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-card border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-semibold uppercase tracking-wider"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              <span>Available for Internships & Projects</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-3"
            >
              <h3 className="text-xl sm:text-2xl font-medium text-slate-500 dark:text-slate-400">
                Hi, I am <span className="font-display font-bold text-slate-900 dark:text-white">Aryan Boga</span>
              </h3>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
                <span className="text-gradient">Turning Data</span> into Insights <br />
                & Ideas into Digital Experiences
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-8 flex items-center"
            >
              <p className="text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-300">
                I'm a <span className="text-brand-500 dark:text-brand-400 font-semibold typing-cursor">{currentText}</span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl"
            >
              Computer Engineering student passionate about Data Analytics, Power BI, Web Development, and creating impactful digital solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2"
            >
              <a
                href="#projects"
                className="flex justify-center items-center space-x-2 px-6 py-3.5 rounded-full font-semibold transition-all duration-300 bg-brand-500 text-white hover:bg-brand-600 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="flex justify-center items-center space-x-2 px-6 py-3.5 rounded-full font-semibold transition-all duration-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Aryan's Resume Download Initiated (Simulated)");
                }}
                className="flex justify-center items-center space-x-2 px-6 py-3.5 rounded-full font-semibold transition-all duration-300 bg-white/40 dark:bg-white/5 border border-brand-500/10 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Profile Right */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="w-72 sm:w-80 lg:w-96 h-72 sm:h-80 lg:h-96 relative flex items-center justify-center"
            >
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-brand-500/20 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-dashed border-brand-accent/20 animate-[spin_40s_linear_infinite_reverse]" />
              
              {/* Avatar Container */}
              <div className="w-[90%] h-[90%] rounded-full overflow-hidden border border-brand-500/30 shadow-2xl relative z-10">
                <img
                  src={avatarSvg}
                  alt="Aryan Boga avatar"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Tech Badges around avatar */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[8%] left-[2%] z-20 p-2.5 rounded-full glass-card border border-brand-500/30 text-brand-500 shadow-xl"
              >
                <BarChart2 className="h-5 w-5" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-[10%] left-[8%] z-20 p-2.5 rounded-full glass-card border border-brand-accent/30 text-brand-accent shadow-xl"
              >
                <Code className="h-5 w-5" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-[20%] right-[0%] z-20 p-2.5 rounded-full glass-card border border-brand-purple/30 text-brand-purple shadow-xl"
              >
                <Database className="h-5 w-5" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-[22%] right-[2%] z-20 p-2.5 rounded-full glass-card border-brand-500/30 border text-blue-500 shadow-xl"
              >
                <Cpu className="h-5 w-5" />
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
