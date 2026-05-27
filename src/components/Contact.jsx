import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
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

const Linkedin = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    
    // Simulate API request delay
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      // Reset success status after 5s
      setTimeout(() => setStatus('idle'), 5000);
    }, 1800);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error once user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-black/20">
      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl tracking-tight"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-brand-500 to-brand-purple mx-auto mt-3 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Contact Details Left */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-slate-800 dark:text-white">
                Let's Talk About Your Projects
              </h3>
              <p className="text-sm sm:text-base text-slate-650 dark:text-slate-400 leading-relaxed">
                Whether you have an internship opening, a freelance project, or just want to say hi, feel free to drop a message. I am always open to discussing data analytical pipelines, Power BI dashboarding, and interactive web tools!
              </p>
            </div>

            {/* Quick Contact Links */}
            <div className="space-y-4.5 my-8">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-brand-500/10 text-brand-500">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Me</span>
                  <a href="mailto:aryanboga913@gmail.com" className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200 hover:text-brand-500 transition-colors">
                    aryanboga913@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-brand-accent/10 text-brand-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Call Me</span>
                  <a href="tel:+919769141827" className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200 hover:text-brand-500 transition-colors">
                    +91 9769141827
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-brand-purple/10 text-brand-purple">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</span>
                  <span className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200">
                    Mumbai, Maharashtra, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Badges Row */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/AryanBoga"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-650 dark:text-slate-300 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-500 transition-all duration-300 shadow-sm"
              >
                <Github className="h-5.5 w-5.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/aryan-boga/"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-650 dark:text-slate-300 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-500 transition-all duration-300 shadow-sm"
              >
                <Linkedin className="h-5.5 w-5.5" />
              </a>
            </div>

          </motion.div>

          {/* Form Right */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6.5 sm:p-8 border border-slate-200 dark:border-white/10 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-5.5">
              
              {/* Form Input fields */}
              <div className="relative">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4.5 py-3 rounded-xl border bg-white/20 dark:bg-black/20 text-slate-800 dark:text-white focus:outline-none transition-all duration-300 text-sm ${
                    errors.name
                      ? 'border-rose-500/50 focus:ring-1 focus:ring-rose-500'
                      : 'border-slate-200 dark:border-white/10 focus:border-brand-500 dark:focus:border-brand-500'
                  }`}
                />
                {errors.name && (
                  <span className="text-xs text-rose-500 mt-1 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.name}</span>
                  </span>
                )}
              </div>

              <div className="relative">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-4.5 py-3 rounded-xl border bg-white/20 dark:bg-black/20 text-slate-800 dark:text-white focus:outline-none transition-all duration-300 text-sm ${
                    errors.email
                      ? 'border-rose-500/50 focus:ring-1 focus:ring-rose-500'
                      : 'border-slate-200 dark:border-white/10 focus:border-brand-500 dark:focus:border-brand-500'
                  }`}
                />
                {errors.email && (
                  <span className="text-xs text-rose-500 mt-1 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.email}</span>
                  </span>
                )}
              </div>

              <div className="relative">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Aryan, I'd love to connect with you regarding..."
                  rows="4"
                  className={`w-full px-4.5 py-3 rounded-xl border bg-white/20 dark:bg-black/20 text-slate-800 dark:text-white focus:outline-none transition-all duration-300 text-sm ${
                    errors.message
                      ? 'border-rose-500/50 focus:ring-1 focus:ring-rose-500'
                      : 'border-slate-200 dark:border-white/10 focus:border-brand-500 dark:focus:border-brand-500'
                  }`}
                />
                {errors.message && (
                  <span className="text-xs text-rose-500 mt-1 flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.message}</span>
                  </span>
                )}
              </div>

              {/* Status Alert Notification */}
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm flex items-start space-x-3"
                  >
                    <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Message Sent Successfully!</p>
                      <p className="text-xs mt-0.5 opacity-90">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex justify-center items-center space-x-2 px-6 py-3.5 rounded-xl font-bold transition-all duration-300 bg-brand-500 text-white hover:bg-brand-600 shadow-lg shadow-brand-500/25 disabled:opacity-85 disabled:cursor-not-allowed hover:-translate-y-0.5 text-sm"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
