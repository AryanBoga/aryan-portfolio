import { motion } from 'framer-motion';
import { User, ShieldAlert, Award, FileSpreadsheet, MapPin, Mail, Phone, Calendar } from 'lucide-react';

export default function About() {
  const stats = [
    { value: "2023 - 2027", label: "Academic Term" },
    { value: "1", label: "Research Internship" },
    { value: "5+", label: "Power BI Reports" },
    { value: "8+", label: "Projects Completed" }
  ];

  const highlights = [
    "Data Analytics & Reporting",
    "Power BI Dashboards (DAX)",
    "Full-Stack Web Development",
    "Interactive UI/UX & SVG Design",
    "Process Improvement",
    "Interactive Digital Learning"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-brand-500 to-brand-purple mx-auto mt-3 rounded-full"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Bio text left */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-display font-bold text-slate-800 dark:text-white"
            >
              Data-Driven Computer Engineering Student
            </motion.h3>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              I am Aryan Boga, a Computer Engineering student based in Mumbai, India, who is deeply passionate about bridging the gap between raw data analytics and modern web experiences. I love extracting insights from complex datasets and designing seamless digital products.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              During my tenure as a <span className="font-semibold text-brand-600 dark:text-brand-400">CDAC Project Research Intern</span>, I combined my engineering foundation and creative design skills to build engaging virtual lab simulations. By designing high-precision SVG assets and optimizing web interfaces, I helped enhance accessibility and performance across multiple devices for digital learning systems.
            </motion.p>

            {/* Quick stats list */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-300">
                  <div className="h-2 w-2 rounded-full bg-brand-accent" />
                  <span className="text-sm font-medium">{highlight}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Quick Info / Stats cards right */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Details Card */}
            <motion.div
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-lg space-y-4"
            >
              <h4 className="text-lg font-bold font-display text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-white/5">
                Personal Information
              </h4>
              <div className="space-y-3.5">
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4.5 w-4.5 text-brand-500 flex-shrink-0" />
                  <span className="text-sm">Mumbai, Maharashtra, India</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                  <Mail className="h-4.5 w-4.5 text-brand-500 flex-shrink-0" />
                  <a href="mailto:aryanboga913@gmail.com" className="text-sm hover:text-brand-500 transition-colors">
                    aryanboga913@gmail.com
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                  <Phone className="h-4.5 w-4.5 text-brand-500 flex-shrink-0" />
                  <a href="tel:+919769141827" className="text-sm hover:text-brand-500 transition-colors">
                    +91 9769141827
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                  <Calendar className="h-4.5 w-4.5 text-brand-500 flex-shrink-0" />
                  <span className="text-sm">Age: 20 Years</span>
                </div>
              </div>
            </motion.div>

            {/* Metrics grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-white/10 text-center shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="font-display font-black text-2xl sm:text-3xl text-gradient">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}
