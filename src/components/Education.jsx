import { GraduationCap, Award, Globe2, BookOpen } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 space-y-8">
      <div className="flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
        <h3 className="text-xs uppercase tracking-widest font-bold font-mono" style={{ color: 'var(--text-muted)' }}>
          04 / Education &amp; Credentials
        </h3>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest font-bold font-mono flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
            <GraduationCap size={16} className="text-blue-600 dark:text-blue-400" /> Academic Background
          </h4>

          <div className="space-y-4">
            <div className="surface-card rounded-2xl p-5 relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />
              <h5 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                Bachelor of Computer Applications (BCA)
              </h5>
              <p className="text-xs mt-1 font-medium" style={{ color: 'var(--text-muted)' }}>University of Kerala</p>
              <p className="text-xs font-mono mt-3" style={{ color: 'var(--text-muted)' }}>
                Graduated: <span className="text-blue-600 dark:text-blue-400 font-semibold">2023</span> | CGPA:{' '}
                <span style={{ color: 'var(--text-secondary)' }}>6.43 (61.08%)</span>
              </p>
            </div>

            <div className="surface-card rounded-2xl p-5 relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-400/50 group-hover:bg-blue-500 transition-colors" />
              <h5 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                Higher Secondary Education
              </h5>
              <p className="text-xs mt-1 font-medium" style={{ color: 'var(--text-muted)' }}>DHSE Kerala</p>
              <p className="text-xs font-mono mt-3" style={{ color: 'var(--text-muted)' }}>
                Graduated: <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>2020</span> | Aggregate:{' '}
                <span style={{ color: 'var(--text-secondary)' }}>72.92%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold font-mono flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
              <Award size={16} className="text-blue-600 dark:text-blue-400" /> Professional Credentials
            </h4>

            <div className="surface-card rounded-2xl p-5 group">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h5 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    Python Full Stack Development Certification
                  </h5>
                  <p className="text-xs mt-1 font-medium" style={{ color: 'var(--text-muted)' }}>
                    NSDC (National Skill Development Corporation)
                  </p>
                  <p className="text-xs font-mono mt-3" style={{ color: 'var(--text-muted)' }}>
                    Completed: <span className="text-blue-600 dark:text-blue-400 font-semibold">2024</span>
                  </p>
                </div>
                <div className="p-2 rounded-lg surface-muted text-blue-600 dark:text-blue-400 flex-shrink-0">
                  <BookOpen size={14} />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-bold font-mono flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
              <Globe2 size={16} className="text-blue-600 dark:text-blue-400" /> Languages
            </h4>

            <div className="surface-card rounded-2xl p-5">
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                {[
                  { lang: 'English', level: 'Professional' },
                  { lang: 'Malayalam', level: 'Native' },
                  { lang: 'Hindi', level: 'Intermediate' },
                  { lang: 'Tamil', level: 'Conversational' },
                ].map((item) => (
                  <div
                    key={item.lang}
                    className="p-2.5 rounded-xl surface-muted flex items-center justify-between"
                  >
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{item.lang}</span>
                    <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{item.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
