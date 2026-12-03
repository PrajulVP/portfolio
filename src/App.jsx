import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  FileText,
  Copy,
  Check,
  Cpu,
  Compass,
  Layers
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('summary');
  const [isHovering, setIsHovering] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedField, setCopiedField] = useState(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });
  const [isFinePointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false
  );

  const ringRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleCopy = (value, field) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  useEffect(() => {
    const sections = ['summary', 'projects', 'experience', 'skills', 'education'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-28% 0px -52% 0px', threshold: 0.05 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.06 }
    );

    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    revealEls.forEach((el) => revealObserver.observe(el));

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) sectionObserver.unobserve(el);
      });
      revealEls.forEach((el) => revealObserver.unobserve(el));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isFinePointer) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let rafId = null;
    let visible = false;

    const animate = () => {
      ringX += (mouseX - ringX) * 0.24;
      ringY += (mouseY - ringY) * 0.24;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = visible ? '1' : '0';
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.opacity = visible ? '1' : '0';
      }

      rafId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
    };

    const handleMouseLeave = () => {
      visible = false;
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isFinePointer]);

  const navRailItems = [
    { id: 'summary', label: 'Summary' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Tech Stack' },
    { id: 'education', label: 'Education' }
  ];

  return (
    <div
      className="min-h-screen antialiased relative overflow-x-hidden transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-secondary)' }}
    >
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none" style={{ backgroundColor: 'var(--border-subtle)' }}>
        <div
          className="h-full bg-blue-600 dark:bg-blue-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0" />

      {/* Always-Visible Slim Navigation Bar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Minute Floating Left Section Indicator Rail */}
      <nav
        aria-label="Section navigation"
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-2.5 py-2.5 px-1.5 rounded-full surface-card shadow-sm"
      >
        {navRailItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              className="group relative flex items-center justify-center p-1 cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2 h-5 bg-blue-600 dark:bg-blue-400'
                    : 'w-1.5 h-1.5 bg-zinc-400/60 dark:bg-zinc-600 group-hover:bg-blue-500 group-hover:scale-125'
                }`}
              />
              <span
                className="absolute left-7 scale-0 group-hover:scale-100 origin-left transition-transform duration-150 px-2 py-1 rounded-md text-[10px] font-mono font-semibold whitespace-nowrap shadow-md surface-card pointer-events-none"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Main Content Container (Full-width friendly max-w-7xl) */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 py-10 lg:py-14 flex flex-col gap-16 md:gap-20">
        {/* Hero Section with Portrait & Full Summary */}
        <section id="summary" className="scroll-mt-24 surface-card rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Bio, Summary & Actions */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 surface-muted px-3 py-1 rounded-full text-[11px] font-mono font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span style={{ color: 'var(--text-primary)' }}>Available for Software Engineer Roles</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono surface-muted px-3 py-1 rounded-full" style={{ color: 'var(--text-muted)' }}>
                  <MapPin size={12} className="text-blue-600 dark:text-blue-400" /> Kachery, Thrissur, Kerala
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  Prajul V P • Software Engineer
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight font-display" style={{ color: 'var(--text-primary)' }}>
                  Building reliable backend systems, REST APIs, and full-stack web applications.
                </h1>
                <p className="text-sm sm:text-[15px] leading-relaxed max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
                  Software Developer with hands-on experience building, enhancing, and maintaining client-facing web applications across the full development lifecycle. Specializing in complex backend business logic, database optimization, dynamic workflows, and streamlining deployments through CI/CD pipelines in Agile teams.
                </p>
              </div>

              {/* Action Buttons & Quick Copy */}
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs active:scale-95 transition-all shadow-sm font-bold cursor-pointer"
                >
                  <FileText size={14} />
                  <span>Resume (PDF)</span>
                </a>
                <a
                  href="mailto:prajulsankar4@gmail.com"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl surface-muted hover:border-blue-500/50 font-mono text-xs active:scale-95 transition-all font-bold cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Mail size={14} className="text-blue-600 dark:text-blue-400" />
                  <span>prajulsankar4@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('prajulsankar4@gmail.com', 'email')}
                  className="p-2.5 rounded-xl surface-muted hover:border-blue-500/50 transition-all cursor-pointer"
                  title="Copy email address"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {copiedField === 'email' ? <Check size={14} className="text-blue-500" /> : <Copy size={14} />}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy('+918921316882', 'phone')}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl surface-muted hover:border-blue-500/50 font-mono text-xs transition-all cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                  title="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={13} className="text-blue-500" /> : <Phone size={13} className="text-blue-600 dark:text-blue-400" />}
                  <span>{copiedField === 'phone' ? 'Copied!' : '+91 8921316882'}</span>
                </button>
              </div>
            </div>

            {/* Right: Clean Framed Portrait */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-full max-w-[280px] sm:max-w-[300px] rounded-2xl overflow-hidden surface-muted p-2 shadow-lg">
                <div className="aspect-[4/4.6] w-full rounded-xl overflow-hidden bg-zinc-900">
                  <img
                    src="/profile.jpg"
                    alt="Prajul V P"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-2 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-mono">
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Prajul V P</span>
                  <span style={{ color: 'var(--text-muted)' }}>1 yr 6 mos Exp</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Metric Bento Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 mt-6 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="p-3.5 rounded-2xl surface-muted flex items-center gap-3">
              <Briefcase size={18} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <div>
                <div className="text-sm font-bold font-display" style={{ color: 'var(--text-primary)' }}>1 yr 6 mos</div>
                <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>Work Experience</div>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl surface-muted flex items-center gap-3">
              <Layers size={18} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <div>
                <div className="text-sm font-bold font-display" style={{ color: 'var(--text-primary)' }}>2 Prod Systems</div>
                <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>Atom Wellness &amp; ERP</div>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl surface-muted flex items-center gap-3">
              <Cpu size={18} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <div>
                <div className="text-sm font-bold font-display" style={{ color: 'var(--text-primary)' }}>Laravel &amp; Django</div>
                <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>PHP, Python &amp; React</div>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl surface-muted flex items-center gap-3">
              <Compass size={18} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <div>
                <div className="text-sm font-bold font-display" style={{ color: 'var(--text-primary)' }}>MySQL &amp; Swagger</div>
                <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>APIs, Git &amp; CI/CD</div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Content Flow */}
        <main className="space-y-20 md:space-y-24 pb-8">
          <div className="reveal-on-scroll">
            <Projects />
          </div>

          <div className="reveal-on-scroll">
            <Experience />
          </div>

          <div className="reveal-on-scroll">
            <Skills />
          </div>

          <div className="reveal-on-scroll">
            <Education />
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full surface-card pt-10 pb-8 px-6 md:px-8 relative z-10 rounded-3xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
            <div className="md:col-span-7 space-y-3 text-left">
              <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-mono font-bold tracking-tight text-base">
                <span>&lt;PrajulVP.dev /&gt;</span>
              </div>
              <p className="text-xs max-w-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Software Developer focused on clean backend architecture, database optimization, and reliable client-facing web applications.
              </p>
            </div>

            <div className="md:col-span-5 space-y-3 text-left">
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold block" style={{ color: 'var(--text-muted)' }}>
                Connect
              </span>
              <div className="flex flex-col gap-2 text-xs font-mono">
                <a href="mailto:prajulsankar4@gmail.com" className="hover:underline flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                  <Mail size={12} className="text-blue-600 dark:text-blue-400" />
                  <span>prajulsankar4@gmail.com</span>
                </a>
                <a href="tel:+918921316882" className="hover:underline flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                  <Phone size={12} className="text-blue-600 dark:text-blue-400" />
                  <span>+91 8921316882</span>
                </a>
                <div className="flex items-center gap-3 pt-1">
                  <a href="https://github.com/PrajulVP" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }} className="hover:text-blue-500 transition-colors" aria-label="GitHub">
                    <Github size={16} />
                  </a>
                  <a href="https://linkedin.com/in/prajul-vp" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }} className="hover:text-blue-500 transition-colors" aria-label="LinkedIn">
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px my-5" style={{ backgroundColor: 'var(--border-subtle)' }} />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            <div>&copy; {new Date().getFullYear()} Prajul V P • Kachery, Thrissur, Kerala</div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded surface-muted">React</span>
              <span className="px-2 py-0.5 rounded surface-muted">Tailwind</span>
              <span className="px-2 py-0.5 rounded surface-muted">Vite</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Smooth GPU-Interpolated Mouse Ring & Ambient Spotlight */}
      {isFinePointer && (
        <>
          <div
            ref={glowRef}
            className="fixed top-0 left-0 pointer-events-none z-30 w-64 h-64 rounded-full bg-blue-500/[0.05] blur-3xl opacity-0 transition-opacity duration-300"
          />
          <div
            ref={ringRef}
            className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full border opacity-0 transition-[width,height,border-color,background-color] duration-200 ease-out ${
              isHovering
                ? 'w-9 h-9 border-blue-500/70 bg-blue-500/10'
                : 'w-5 h-5 border-zinc-400/40 bg-transparent'
            }`}
          />
        </>
      )}
    </div>
  );
}
