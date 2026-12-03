import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

export default function TerminalConsole() {
  const [history, setHistory] = useState([
    { type: 'input', text: 'help' },
    { type: 'output', text: "Welcome to Prajul's interactive console. Type a command or click a shortcut below." },
    { type: 'output', text: 'Commands: [about], [skills], [projects], [contact], [resume], [clear]' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const scrollContainerRef = useRef(null);

  const commandResponses = {
    help: 'Available commands:\n  about    - Show summary & experience\n  skills   - List technical skills and tools\n  projects - View production projects\n  contact  - Get contact details\n  resume   - Open resume (PDF)\n  clear    - Clear terminal history',
    about: 'Prajul V P - Software Engineer (1.5+ yrs exp).\nLogiprompt Techno Solutions (1 yr 3 mos) | Esaf Cooperative (3 mos) | Inmakes Infotech (4 mos).\nSpecializes in Laravel, CodeIgniter, Django, React, REST APIs, and MySQL.',
    skills: 'Languages & Frameworks:\n  - PHP (Laravel, CodeIgniter)\n  - Python (Django)\n  - JavaScript (React.js), HTML/CSS, SQL\nTools & Databases:\n  - Git, Jira, CI/CD, REST APIs / Swagger, MySQL, SQLite',
    projects: 'Production Projects:\n  - Atom Wellness (B2B Pharma Platform - Laravel, MySQL, OSRM, AI/OCR)\n  - Edusoft Institutional ERP (CodeIgniter 3, eSSL biometric, MySQL)',
    contact: 'Contact Information:\n  - Email: prajulsankar4@gmail.com\n  - Phone: +91 8921316882\n  - Location: Kachery, Thrissur, Kerala, India',
    resume: "Opening Prajul's Resume (PDF) in a new tab..."
  };

  const handleCommand = (cmdText) => {
    const trimmedCmd = cmdText.trim().toLowerCase();
    if (!trimmedCmd) return;

    let newHistory = [...history, { type: 'input', text: trimmedCmd }];

    if (trimmedCmd === 'clear') {
      newHistory = [];
    } else if (trimmedCmd === 'resume') {
      window.open('/resume.pdf', '_blank');
      newHistory.push({ type: 'output', text: commandResponses.resume });
    } else if (commandResponses[trimmedCmd]) {
      newHistory.push({ type: 'output', text: commandResponses[trimmedCmd] });
    } else {
      newHistory.push({ type: 'output', text: `Command not found: "${trimmedCmd}". Type "help" for a list of commands.` });
    }

    setHistory(newHistory);
    setInputValue('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(inputValue);
  };

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [history]);

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg dark:shadow-2xl border border-slate-800 bg-[#0B1120] font-mono text-xs flex flex-col w-full h-[310px]">
      {/* Terminal Title Bar */}
      <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <TerminalIcon size={13} className="text-blue-400" />
          <span className="text-slate-300 font-semibold tracking-tight text-[11px]">prajul@console:~</span>
        </div>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
        </div>
      </div>

      {/* Terminal Outputs */}
      <div
        ref={scrollContainerRef}
        className="flex-1 p-4 overflow-y-auto space-y-2 text-slate-300"
      >
        {history.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap leading-relaxed">
            {line.type === 'input' ? (
              <div className="flex items-center gap-1.5 text-blue-400 font-semibold">
                <span>prajulvp@dev:~$</span>
                <span className="text-slate-100">{line.text}</span>
              </div>
            ) : (
              <div className="text-slate-400 pl-3 border-l border-slate-800">{line.text}</div>
            )}
          </div>
        ))}
      </div>

      {/* Shortcuts Toolbar */}
      <div className="px-4 py-2 bg-slate-950/70 border-t border-slate-800/80 flex flex-wrap gap-1.5 items-center">
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mr-1">Run:</span>
        {['about', 'skills', 'projects', 'contact', 'resume'].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => handleCommand(cmd)}
            className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 hover:text-blue-400 hover:border-blue-500/50 active:scale-95 transition-all cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Input */}
      <form onSubmit={handleSubmit} className="bg-slate-950 border-t border-slate-800/80 flex items-center px-4 py-2.5">
        <ChevronRight size={14} className="text-blue-400 flex-shrink-0" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a command..."
          className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-slate-200 ml-1 font-mono text-xs placeholder-slate-600"
        />
      </form>
    </div>
  );
}
