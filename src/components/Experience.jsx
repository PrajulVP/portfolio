import { useState } from 'react';
import { Calendar, Building2, Clock, ChevronRight } from 'lucide-react';

export default function Experience() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const jobs = [
    {
      role: "Software Engineer",
      company: "Logiprompt Techno Solutions",
      location: "Trivandrum",
      period: "July 2025 – Oct 2026",
      duration: "1 yr 3 mos",
      stack: ["Laravel 12", "CodeIgniter 3", "MySQL", "Swagger", "Git", "Jira", "CI/CD"],
      points: [
        "Led development of client-facing Laravel and CodeIgniter applications, engineering Atom Wellness (a 6-role pharmaceutical delivery platform with Swagger APIs, GPS route matching, and OCR/AI integrations) and the Edusoft ERP system with eSSL biometric attendance and exam workflows.",
        "Delivered scalable, reusable code using Git and Jira while streamlining deployments through CI/CD pipelines to consistently meet deadlines."
      ]
    },
    {
      role: "IT Admin",
      company: "Esaf Cooperative",
      location: "Thrissur",
      period: "Mar 2025 – Jun 2025",
      duration: "3 mos",
      stack: ["System Maintenance", "Network Monitoring", "Firewall Logs", "CCTV", "IT Support"],
      points: [
        "Handled hands-on IT support, hardware/software troubleshooting, and daily system maintenance.",
        "Collaborated with the IT team on daily administrative tasks in a structured corporate environment.",
        "Assisted in monitoring network infrastructure, including firewall logs and CCTV systems."
      ]
    },
    {
      role: "PHP Full Stack Intern",
      company: "Inmakes Infotech",
      location: "Kochi",
      period: "Sep 2024 – Dec 2024",
      duration: "4 mos",
      stack: ["PHP", "Laravel", "CodeIgniter", "MySQL", "Authentication"],
      points: [
        "Built CRUD modules and integrated MySQL databases using PHP, Laravel, and CodeIgniter.",
        "Implemented user authentication protocols, form validations, and interactive internal tools."
      ]
    }
  ];

  const activeJob = jobs[selectedIdx];

  return (
    <section id="experience" className="scroll-mt-24 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <h3 className="text-xs uppercase tracking-widest font-bold font-mono" style={{ color: 'var(--text-muted)' }}>
            02 / Work Experience
          </h3>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded-full surface-muted" style={{ color: 'var(--text-muted)' }}>
          1 yr 6 mos (+ 4 mos Intern)
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0">
          {jobs.map((job, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`flex-shrink-0 lg:flex-shrink w-64 lg:w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                  isActive ? 'border-blue-500 shadow-sm' : 'surface-card hover:border-blue-500/40'
                }`}
                style={isActive ? { backgroundColor: 'var(--accent-soft)' } : undefined}
              >
                <div className="min-w-0">
                  <div
                    className="text-sm font-bold truncate"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--text-primary)' }}
                  >
                    {job.company}
                  </div>
                  <div className="text-xs truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {job.role}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-mono text-blue-600 dark:text-blue-400 mt-1.5 font-semibold">
                    <Clock size={10} />
                    <span>{job.duration}</span>
                  </div>
                </div>
                <ChevronRight
                  size={15}
                  className={`hidden lg:block flex-shrink-0 transition-transform ${
                    isActive ? 'text-blue-500 translate-x-0.5' : 'opacity-40'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 surface-card rounded-2xl p-6 sm:p-7 space-y-5 relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
            <div>
              <h4 className="text-lg sm:text-xl font-bold font-display" style={{ color: 'var(--text-primary)' }}>
                {activeJob.role}
              </h4>
              <div className="flex flex-wrap items-center gap-2 text-xs mt-1 font-medium" style={{ color: 'var(--text-secondary)' }}>
                <span className="flex items-center gap-1.5">
                  <Building2 size={13} className="text-blue-600 dark:text-blue-400" /> {activeJob.company}
                </span>
                <span>•</span>
                <span style={{ color: 'var(--text-muted)' }}>{activeJob.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start">
              <span className="flex items-center gap-1.5 text-[11px] font-mono text-blue-700 dark:text-blue-300 bg-blue-500/10 border border-blue-500/30 px-2.5 py-1 rounded-full">
                <Calendar size={11} />
                <span>{activeJob.period}</span>
              </span>
              <span className="flex items-center gap-1 text-[11px] font-mono text-blue-700 dark:text-blue-300 bg-blue-500/10 border border-blue-500/30 px-2.5 py-1 rounded-full font-semibold">
                <Clock size={11} />
                <span>{activeJob.duration}</span>
              </span>
            </div>
          </div>

          <ul className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {activeJob.points.map((pt, pIdx) => (
              <li key={pIdx} className="flex items-start gap-2.5">
                <span className="text-blue-600 dark:text-blue-400 select-none mt-1 text-[10px]">▪</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t flex flex-wrap gap-1.5" style={{ borderColor: 'var(--border-subtle)' }}>
            {activeJob.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-[10px] font-mono rounded-lg surface-muted"
                style={{ color: 'var(--text-secondary)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
