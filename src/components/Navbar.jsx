import { Terminal, Mail, Github, Linkedin, FileText, Sun, Moon } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b w-full px-5 sm:px-8 py-3 transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-blue-600 dark:text-blue-400 font-bold tracking-tight text-sm sm:text-base"
        >
          <Terminal size={17} />
          <span>PrajulVP.dev</span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl surface-muted font-mono text-xs font-semibold hover:border-blue-500/50 transition-all cursor-pointer"
            style={{ color: 'var(--text-primary)' }}
          >
            {theme === 'dark' ? (
              <Sun size={14} className="text-amber-400" />
            ) : (
              <Moon size={14} className="text-blue-600" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <a
            href="https://github.com/PrajulVP"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl surface-muted hover:border-blue-500/50 transition-all cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
            title="GitHub"
            aria-label="GitHub"
          >
            <Github size={15} />
          </a>

          <a
            href="https://linkedin.com/in/prajul-vp"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl surface-muted hover:border-blue-500/50 transition-all cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <Linkedin size={15} />
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl surface-muted font-mono text-xs hover:border-blue-500/50 transition-all cursor-pointer font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            <FileText size={13} className="text-blue-600 dark:text-blue-400" />
            <span>Resume</span>
          </a>

          <a
            href="mailto:prajulsankar4@gmail.com"
            className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs active:scale-95 transition-all cursor-pointer font-semibold shadow-sm"
          >
            <Mail size={13} />
            <span className="hidden sm:inline">Contact</span>
            <span className="sm:hidden">Email</span>
          </a>
        </div>
      </div>
    </header>
  );
}
