import { Mail } from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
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
    width="18"
    height="18"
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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-black/30 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Logo Copyright */}
        <div className="flex flex-col items-center sm:items-start space-y-1">
          <span className="font-display font-extrabold text-lg text-gradient">
            Aryan Boga
          </span>
          <span className="text-xs text-slate-400">
            &copy; {currentYear} Aryan Boga. All rights reserved.
          </span>
        </div>

        {/* Quick Footer Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <a href="#home" className="hover:text-brand-500 transition-colors">Home</a>
          <a href="#about" className="hover:text-brand-500 transition-colors">About</a>
          <a href="#skills" className="hover:text-brand-500 transition-colors">Skills</a>
          <a href="#experience" className="hover:text-brand-500 transition-colors">Experience</a>
          <a href="#projects" className="hover:text-brand-500 transition-colors">Projects</a>
          <a href="#education" className="hover:text-brand-500 transition-colors">Education</a>
          <a href="#contact" className="hover:text-brand-500 transition-colors">Contact</a>
        </div>

        {/* Social Badges */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/AryanBoga"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-slate-200 dark:border-white/5 text-slate-500 hover:text-brand-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="h-4.5 w-4.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/aryan-boga/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-slate-200 dark:border-white/5 text-slate-500 hover:text-brand-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-4.5 w-4.5" />
          </a>
          <a
            href="mailto:aryanboga913@gmail.com"
            className="p-2 rounded-full border border-slate-200 dark:border-white/5 text-slate-500 hover:text-brand-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            aria-label="Email Me"
          >
            <Mail className="h-4.5 w-4.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
