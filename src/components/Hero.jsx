import { Cpu, Compass, Briefcase } from 'lucide-react';

export default function Hero() {
  return (
    <section id="summary" className="scroll-mt-24 space-y-8">
      <div className="flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-teal-500"></span>
        <h3 className="text-xs uppercase tracking-widest font-bold font-mono" style={{ color: 'var(--text-muted)' }}>
          01 / Profile Summary
        </h3>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug max-w-3xl font-display" style={{ color: 'var(--text-primary)' }}>
          Building reliable web applications, backend business logic,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 dark:from-teal-400 dark:via-cyan-300 dark:to-emerald-400">
            and optimized database workflows.
          </span>
        </h2>

        <p className="leading-relaxed text-sm sm:text-base max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
          Software Developer with hands-on experience building, enhancing, and maintaining client-facing web applications across the full development lifecycle. Focused on clean backend architecture, database optimization, CI/CD pipelines, and delivering reusable code in Agile teams.
        </p>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <div className="surface-card-interactive p-5 rounded-2xl flex flex-col gap-1.5 col-span-2">
          <span className="text-teal-600 dark:text-teal-400 font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <Cpu size={14} /> Core Stack
          </span>
          <span className="font-display text-lg font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
            Laravel, CodeIgniter &amp; Django
          </span>
          <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
            PHP &amp; Python backend systems
          </span>
        </div>

        <div className="surface-card-interactive p-5 rounded-2xl flex flex-col gap-1.5 col-span-2">
          <span className="text-cyan-600 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5">
            <Compass size={14} /> Databases &amp; APIs
          </span>
          <span className="font-display text-lg font-bold mt-0.5" style={{ color: 'var(--text-primary)' }}>
            MySQL, SQLite &amp; REST
          </span>
          <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
            Query optimization &amp; Swagger docs
          </span>
        </div>

        <div className="surface-card-interactive p-5 rounded-2xl flex flex-col items-center justify-center text-center col-span-1">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>1.5+</span>
          <span className="text-[9px] font-mono uppercase tracking-wider mt-1 leading-tight" style={{ color: 'var(--text-muted)' }}>
            Years Exp
          </span>
        </div>

        <div className="surface-card-interactive p-5 rounded-2xl flex flex-col items-center justify-center text-center col-span-1">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>2</span>
          <span className="text-[9px] font-mono uppercase tracking-wider mt-1 leading-tight" style={{ color: 'var(--text-muted)' }}>
            Prod Systems
          </span>
        </div>
      </div>

      <div className="surface-card rounded-2xl p-5 relative overflow-hidden">
        <div className="flex items-start gap-3">
          <Briefcase size={17} className="text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
          <p className="leading-relaxed text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>Recent Role: </strong>
            Served as a Software Engineer at Logiprompt Techno Solutions (1 yr 3 mos), leading Laravel &amp; CodeIgniter client applications including Atom Wellness and Edusoft ERP, while streamlining deployments via Git, Jira, and CI/CD pipelines.
          </p>
        </div>
      </div>
    </section>
  );
}
