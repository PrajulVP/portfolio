import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  SiLaravel,
  SiCodeigniter,
  SiDjango,
  SiReact,
  SiMysql,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithubactions,
  SiPhp,
  SiPython,
  SiJavascript,
  SiPostman,
  SiJira,
  SiSqlite
} from 'react-icons/si';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState('Laravel');

  const categories = [
    { id: 'all', label: 'All Stack' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'data', label: 'Databases & DevOps' }
  ];

  const allSkills = [
    {
      name: "Laravel",
      category: "backend",
      icon: <SiLaravel size={17} className="text-[#FF2D20]" />,
      context: "Primary framework for Atom Wellness — 6-role RBAC, REST APIs, queues, and automated PDF billing."
    },
    {
      name: "CodeIgniter 3",
      category: "backend",
      icon: <SiCodeigniter size={17} className="text-[#EE4326]" />,
      context: "Built Edusoft Institutional ERP — student/staff modules, eSSL biometric attendance, and exam workflows."
    },
    {
      name: "PHP 8.2",
      category: "backend",
      icon: <SiPhp size={17} className="text-[#777BB4]" />,
      context: "Core server-side language across client-facing enterprise web applications and API integrations."
    },
    {
      name: "Django",
      category: "backend",
      icon: <SiDjango size={17} className="text-[#44B78B]" />,
      context: "NSDC-certified Python full-stack development, REST endpoints, ORM modeling, and auth flows."
    },
    {
      name: "Python",
      category: "backend",
      icon: <SiPython size={17} className="text-[#3776AB]" />,
      context: "Backend scripting, Django web services, and integrating external Python AI/OCR microservices."
    },
    {
      name: "React.js",
      category: "frontend",
      icon: <SiReact size={17} className="text-[#0EA5E9]" />,
      context: "Component-driven SPAs, interactive state management, and responsive UI (including this portfolio)."
    },
    {
      name: "JavaScript",
      category: "frontend",
      icon: <SiJavascript size={17} className="text-[#EAB308] rounded-sm" />,
      context: "Dynamic client workflows, AJAX/Fetch integrations, interactive maps, and data tables."
    },
    {
      name: "HTML5",
      category: "frontend",
      icon: <SiHtml5 size={17} className="text-[#E34F26]" />,
      context: "Semantic markup, accessible forms, and Blade/React template structures."
    },
    {
      name: "CSS3 / Tailwind",
      category: "frontend",
      icon: <SiCss size={17} className="text-[#1572B6]" />,
      context: "Responsive layouts, utility-first styling, and dark/light theme systems."
    },
    {
      name: "MySQL",
      category: "data",
      icon: <SiMysql size={19} className="text-[#4479A1]" />,
      context: "Relational schema design, indexing, query optimization, and transactional order/stock ledgers."
    },
    {
      name: "SQLite",
      category: "data",
      icon: <SiSqlite size={17} className="text-[#0EA5E9]" />,
      context: "Lightweight local & testing databases for rapid prototyping and Django applications."
    },
    {
      name: "REST APIs / Swagger",
      category: "backend",
      icon: <SiPostman size={17} className="text-[#FF6C37]" />,
      context: "OpenAPI 3.0 (L5-Swagger) documentation, JWT/Sanctum auth, and Postman API testing."
    },
    {
      name: "Git",
      category: "data",
      icon: <SiGit size={17} className="text-[#F05032]" />,
      context: "Branching workflows, pull requests, and collaborative version control in Agile teams."
    },
    {
      name: "Jira",
      category: "data",
      icon: <SiJira size={17} className="text-[#2684FF]" />,
      context: "Sprint planning, issue tracking, and coordinated feature delivery with cross-functional teams."
    },
    {
      name: "CI/CD Pipelines",
      category: "data",
      icon: <SiGithubactions size={17} className="text-[#2088FF]" />,
      context: "Automated build checks and deployment workflows to ship updates reliably."
    }
  ];

  const filteredSkills =
    activeCategory === 'all'
      ? allSkills
      : allSkills.filter((s) => s.category === activeCategory);

  const activeSkillObj =
    allSkills.find((s) => s.name === selectedSkill) || filteredSkills[0] || allSkills[0];

  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <h3 className="text-xs uppercase tracking-widest font-bold font-mono" style={{ color: 'var(--text-muted)' }}>
            03 / Interactive Tech Stack
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5 surface-muted p-1 rounded-xl self-start sm:self-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                const firstInCat =
                  cat.id === 'all'
                    ? allSkills[0]
                    : allSkills.find((s) => s.category === cat.id);
                if (firstInCat) setSelectedSkill(firstInCat.name);
              }}
              className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id ? 'bg-blue-600 text-white shadow-sm' : ''
              }`}
              style={activeCategory !== cat.id ? { color: 'var(--text-secondary)' } : undefined}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {filteredSkills.map((skill) => {
          const isSelected = activeSkillObj.name === skill.name;
          return (
            <button
              key={skill.name}
              type="button"
              onClick={() => setSelectedSkill(skill.name)}
              onMouseEnter={() => setSelectedSkill(skill.name)}
              className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-blue-500 shadow-sm -translate-y-0.5'
                  : 'surface-card hover:border-blue-500/40'
              }`}
              style={
                isSelected
                  ? { backgroundColor: 'var(--accent-soft)' }
                  : undefined
              }
            >
              <div className="flex-shrink-0">{skill.icon}</div>
              <span
                className="font-mono text-xs font-semibold truncate"
                style={{ color: isSelected ? 'var(--accent)' : 'var(--text-primary)' }}
              >
                {skill.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="surface-card rounded-xl px-4 py-3.5 flex items-start sm:items-center gap-3 border-l-4 border-l-blue-500">
        <Sparkles size={15} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <strong className="font-mono mr-1.5" style={{ color: 'var(--text-primary)' }}>
            {activeSkillObj.name}:
          </strong>
          {activeSkillObj.context}
        </p>
      </div>
    </section>
  );
}
