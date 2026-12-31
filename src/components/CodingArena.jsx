import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, RotateCcw, Code2, Keyboard, Sparkles, ChevronRight, Copy, Check } from 'lucide-react';
import { projects } from '../data/projects';
import { skills, currentlyLearning } from '../data/skills';
import { achievements } from '../data/achievements';
import { certifications } from '../data/certifications';
import { experiences } from '../data/experience';

const SNIPPETS = [
  {
    id: 'react',
    lang: 'REACT.JSX',
    label: 'React State Hook',
    code: 'const [mode, setMode] = useState("GTA6_ARENA");',
  },
  {
    id: 'js',
    lang: 'NODE.JS',
    label: 'Async Fetch',
    code: 'const res = await fetch("/api/projects").then(r => r.json());',
  },
  {
    id: 'py',
    lang: 'PYTHON',
    label: 'List Comprehension',
    code: 'active = [s for s in skills if s.level == "ready"]',
  },
  {
    id: 'cpp',
    lang: 'C++ / IOT',
    label: 'EV Safety Alert',
    code: 'if (temp > MAX_SAFE || gas > THRESHOLD) triggerAlert();',
  },
];

const FILE_TABS = [
  {
    id: 'profile',
    name: 'profile.js',
    lang: 'JS',
    code: `const developer = {\n  name: "Haswin Singh A K",\n  role: "Full-Stack Developer & CSE Student",\n  college: "Sri Sairam Engineering College",\n  location: "Chennai, Tamil Nadu, India",\n  communities: ["IEEE BTS (Secretary)", "Code Club (Mastermind)", "Kaggle"],\n  email: "haswinsinghak@gmail.com",\n  status: "ONLINE // OPEN FOR OPPORTUNITIES"\n};\n\nexport default developer;`,
    output: [
      '▸ Compiled profile.js in 12ms',
      'NAME       :: Haswin Singh A K',
      'EDUCATION  :: CSE @ Sri Sairam Engineering College',
      'LOCATION   :: Chennai, Tamil Nadu, India',
      'LEADERSHIP :: Secretary (IEEE BTS) • Mastermind (Code Club)',
      'EMAIL      :: haswinsinghak@gmail.com',
      'STATUS     :: ONLINE — Available for Opportunities',
    ],
  },
  {
    id: 'projects',
    name: 'projects.json',
    lang: 'JSON',
    code: JSON.stringify(
      projects.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        stack: p.technologies.slice(0, 4),
      })),
      null,
      2
    ),
    output: [
      `▸ Loaded ${projects.length} featured project blueprints:`,
      ...projects.map(
        (p, i) => `  [0${i + 1}] ${p.title.padEnd(14)} :: ${p.shortDescription}`
      ),
      '▸ Tip: Scroll up to Projects to open any full Case Study.',
    ],
  },
  {
    id: 'arena',
    name: 'achievements.log',
    lang: 'LOG',
    code: achievements
      .map(
        (a, i) =>
          `[${String(i + 1).padStart(2, '0')}] ${a.category.padEnd(12)} | ${a.title}`
      )
      .join('\n') + `\n\n// Verified Certifications: ${certifications.length} badges\n// Active Community Roles: ${experiences.length} entries`,
    output: [
      `▸ Verified ${achievements.length} major highlights & ${certifications.length} credentials:`,
      '  ★ Best Student Volunteer Award 2025 (IEEE Foundation Day)',
      '  ★ Second Place — BIS Mock Committee (₹750 Cash Prize)',
      '  ★ Second Prize — Skill Forge: Spark Innovation Hackathon',
      `  ★ ${certifications.length} Google / MongoDB / ULSA Certifications`,
    ],
  },
];

const QUICK_CMDS = ['help', 'whoami', 'skills', 'projects', 'learning', 'contact', 'clear'];

const runCommand = (raw) => {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  whoami        — Identity & leadership summary',
        '  skills        — List real skills by category',
        '  projects      — List featured projects',
        '  achievements  — Awards & hackathon wins',
        '  certs         — Certification count & issuers',
        '  learning      — Active learning track',
        '  contact       — Email, phone & social links',
        '  clear         — Clear terminal history',
      ];
    case 'whoami':
      return [
        'Haswin Singh A K',
        'CSE Student @ Sri Sairam Engineering College (Chennai, IN)',
        'Full-Stack Developer • UI/UX • ML • Embedded/IoT',
        'Secretary — IEEE Broadcast Technology Society',
        'Magic Member (Mastermind) — Code Club SEC',
      ];
    case 'skills':
      return [
        `Programming : ${skills.programming.join(', ')}`,
        `Frontend    : ${skills.frontend.join(', ')}`,
        `Backend     : ${skills.backend.join(', ')}`,
        `Database    : ${skills.database.join(', ')}`,
        `UI / UX     : ${skills.uiux.join(', ')}`,
        `Tools       : ${skills.tools.join(', ')}`,
        `OS/Security : ${skills.os.join(', ')}`,
      ];
    case 'projects':
      return projects.map((p, i) => `[0${i + 1}] ${p.title} — ${p.shortDescription}`);
    case 'achievements':
      return achievements.map((a) => `★ ${a.title} (${a.category})`);
    case 'certs':
      return [
        `${certifications.length} verified certifications & badges`,
        'Issuers: Google, MongoDB, United Latino Students Association',
      ];
    case 'learning':
      return currentlyLearning.map((item) => `→ ${item}`);
    case 'contact':
      return [
        'Email     : haswinsinghak@gmail.com',
        'Phone     : +91 88380 48371',
        'GitHub    : github.com/Haswinsingh',
        'LinkedIn  : linkedin.com/in/haswin-singh-a-k-33266a328',
        'Instagram : instagram.com/_haswin_812_',
      ];
    default:
      return [`command not found: "${raw}". Type "help" for available commands.`];
  }
};

const CodingArena = () => {
  const [arenaMode, setArenaMode] = useState('terminal'); // 'terminal' | 'editor' | 'speed'
  const [activeTab, setActiveTab] = useState(FILE_TABS[0].id);
  const [runOutput, setRunOutput] = useState(FILE_TABS[0].output);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  // Interactive terminal state
  const [termInput, setTermInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'boot --arena vice-coast',
      lines: [
        'VICE CODING ARENA v2.6 // ONLINE',
        'Loaded real portfolio dataset: 3 projects, 14 certs, 9 roles.',
        'Type "help" or click any quick command below.',
      ],
    },
  ]);
  const termEndRef = useRef(null);

  // Typing speed mini-arena state
  const [snippetIdx, setSnippetIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [finishedTime, setFinishedTime] = useState(null);
  const [nowTick, setNowTick] = useState(Date.now());

  const currentFile = FILE_TABS.find((t) => t.id === activeTab) || FILE_TABS[0];
  const currentSnippet = SNIPPETS[snippetIdx];

  useEffect(() => {
    if (startTime && !finishedTime) {
      const id = setInterval(() => setNowTick(Date.now()), 120);
      return () => clearInterval(id);
    }
  }, [startTime, finishedTime]);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [history]);

  const handleSelectTab = (tabId) => {
    const tab = FILE_TABS.find((t) => t.id === tabId);
    setActiveTab(tabId);
    setRunOutput(tab ? tab.output : []);
    setCopied(false);
  };

  const handleRunFile = () => {
    setIsRunning(true);
    setRunOutput(['▸ Executing ' + currentFile.name + '...']);
    setTimeout(() => {
      setRunOutput(currentFile.output);
      setIsRunning(false);
    }, 320);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const execCommand = (cmdStr) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      setTermInput('');
      return;
    }
    const lines = runCommand(trimmed);
    setHistory((prev) => [...prev.slice(-11), { cmd: trimmed, lines }]);
    setTermInput('');
  };

  const handleTermSubmit = (e) => {
    e.preventDefault();
    execCommand(termInput);
  };

  const handleTypingChange = (e) => {
    const val = e.target.value;
    if (!startTime && val.length > 0) {
      setStartTime(Date.now());
      setNowTick(Date.now());
    }
    if (val.length <= currentSnippet.code.length) {
      setTyped(val);
      if (val === currentSnippet.code) {
        setFinishedTime(Date.now());
      }
    }
  };

  const resetArena = (nextIdx = snippetIdx) => {
    setSnippetIdx(nextIdx);
    setTyped('');
    setStartTime(null);
    setFinishedTime(null);
  };

  // Real-time WPM & accuracy calculation
  const elapsedSec = startTime
    ? Math.max(0.5, ((finishedTime || nowTick) - startTime) / 1000)
    : 0;
  const correctChars = typed
    .split('')
    .filter((ch, i) => ch === currentSnippet.code[i]).length;
  const accuracy =
    typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const wpm =
    startTime && typed.length > 0
      ? Math.round((correctChars / 5) / (elapsedSec / 60))
      : 0;

  return (
    <section id="arena" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div
        className="absolute -top-10 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full bg-[#FF2E7E]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[var(--border-color)]"
        >
          <div>
            <span className="section-eyebrow block mb-2">INTERACTIVE HUD // CODING ARENA</span>
            <h2 className="heading-2 mb-0">
              Code <span className="gta-gradient-text">Arena</span>
            </h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-md text-sm sm:text-base">
            Query my portfolio via live CLI, inspect code blueprints, or test your typing speed on real snippets.
          </p>
        </motion.div>

        {/* Arena Shell with GTA 6 Sunset Gradient Border */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#FFE066]/70 via-[#FF8A2B]/65 to-[#FF2E7E]/80 shadow-[0_30px_90px_rgba(8,2,18,0.68)]"
        >
          <div className="rounded-[15px] overflow-hidden bg-[#12061E]/95 backdrop-blur-xl">
            {/* Top Window Bar + Mode Switcher */}
            <div className="px-4 sm:px-5 py-3 bg-[#1B092C] border-b border-[#FF6588]/20 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF2E7E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF8A2B]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFE066]" />
                </div>
                <span className="font-label text-[11px] uppercase tracking-[0.14em] text-[#F0CBE0] hidden sm:inline">
                  haswin@vice-arena:~/portfolio
                </span>
              </div>

              <div className="flex items-center gap-1.5 bg-[#12061E] p-1 rounded-lg border border-white/10" role="tablist" aria-label="Coding Arena modes">
                <button
                  type="button"
                  role="tab"
                  aria-selected={arenaMode === 'terminal'}
                  onClick={() => setArenaMode('terminal')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-label text-[11px] uppercase tracking-wider transition-all ${
                    arenaMode === 'terminal'
                      ? 'bg-gradient-to-r from-[#FF7B29] to-[#FF2E7E] text-[#180512] font-bold'
                      : 'text-[#F0CBE0] hover:text-[#FFE066]'
                  }`}
                >
                  <Terminal size={13} aria-hidden="true" /> CLI
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={arenaMode === 'editor'}
                  onClick={() => setArenaMode('editor')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-label text-[11px] uppercase tracking-wider transition-all ${
                    arenaMode === 'editor'
                      ? 'bg-gradient-to-r from-[#FF7B29] to-[#FF2E7E] text-[#180512] font-bold'
                      : 'text-[#F0CBE0] hover:text-[#FFE066]'
                  }`}
                >
                  <Code2 size={13} aria-hidden="true" /> Code
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={arenaMode === 'speed'}
                  onClick={() => setArenaMode('speed')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-label text-[11px] uppercase tracking-wider transition-all ${
                    arenaMode === 'speed'
                      ? 'bg-gradient-to-r from-[#FF7B29] to-[#FF2E7E] text-[#180512] font-bold'
                      : 'text-[#F0CBE0] hover:text-[#FFE066]'
                  }`}
                >
                  <Keyboard size={13} aria-hidden="true" /> Speed Test
                </button>
              </div>
            </div>

            {/* MODE 1: INTERACTIVE CLI TERMINAL */}
            {arenaMode === 'terminal' && (
              <div className="p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-[10px] uppercase tracking-[0.16em] text-[#FFE066] mr-1">
                    Quick Run:
                  </span>
                  {QUICK_CMDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => execCommand(cmd)}
                      className="px-2.5 py-1 rounded-md bg-[#240B34] hover:bg-[#38124E] border border-[#FF8A2B]/35 hover:border-[#FFE066] text-[#F5DCEA] hover:text-[#FFE066] font-label text-[11px] transition-colors"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                <div
                  className="rounded-xl bg-[#0B0414] border border-white/10 p-4 sm:p-5 h-[290px] overflow-y-auto font-label text-xs sm:text-[13px] leading-relaxed space-y-3"
                  aria-live="polite"
                >
                  {history.length === 0 && (
                    <p className="text-[#BD8DB0]">Terminal cleared. Type &quot;help&quot; to begin.</p>
                  )}
                  {history.map((entry, idx) => (
                    <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                      <div className="flex items-center gap-2 text-[#FFE066]">
                        <ChevronRight size={13} aria-hidden="true" className="text-[#FF2E7E] shrink-0" />
                        <span className="font-semibold">{entry.cmd}</span>
                      </div>
                      <div className="pl-5 space-y-0.5 text-[#F2CFE2]">
                        {entry.lines.map((line, li) => (
                          <div key={li} className="break-words">{line}</div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div ref={termEndRef} />
                </div>

                <form onSubmit={handleTermSubmit} className="flex items-center gap-2.5">
                  <div className="flex-1 flex items-center gap-2 rounded-lg bg-[#0B0414] border border-[#FF6588]/35 focus-within:border-[#FFE066] px-3.5 py-2.5">
                    <span className="font-label text-xs text-[#FF8A2B] shrink-0">$</span>
                    <input
                      type="text"
                      value={termInput}
                      onChange={(e) => setTermInput(e.target.value)}
                      placeholder='Type a command (e.g. skills, projects, contact)...'
                      aria-label="Terminal command input"
                      className="w-full bg-transparent text-[#FFF4F8] placeholder:text-[#966894] font-label text-xs sm:text-sm focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary px-5 py-2.5 text-xs shrink-0"
                  >
                    RUN
                  </button>
                </form>
              </div>
            )}

            {/* MODE 2: INSPECTABLE CODE EDITOR + OUTPUT CONSOLE */}
            {arenaMode === 'editor' && (
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#FF6588]/20 flex flex-col">
                  {/* File tabs */}
                  <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#160725] border-b border-white/10 overflow-x-auto">
                    <div className="flex items-center gap-1.5">
                      {FILE_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleSelectTab(tab.id)}
                          className={`px-3 py-1.5 rounded-md font-label text-[11px] whitespace-nowrap transition-colors ${
                            activeTab === tab.id
                              ? 'bg-[#2E0F42] text-[#FFE066] border border-[#FF8A2B]/50'
                              : 'text-[#BD8DB0] hover:text-[#FFF4F8] border border-transparent'
                          }`}
                        >
                          {tab.name}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        aria-label="Copy code snippet"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white/5 hover:bg-white/10 text-[#F0CBE0] font-label text-[10px] uppercase tracking-wider"
                      >
                        {copied ? <Check size={12} className="text-[#FFE066]" /> : <Copy size={12} />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                      <button
                        type="button"
                        onClick={handleRunFile}
                        disabled={isRunning}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-gradient-to-r from-[#FF7B29] to-[#FF2E7E] text-[#180512] font-label text-[10px] font-bold uppercase tracking-wider"
                      >
                        <Play size={11} aria-hidden="true" /> Run
                      </button>
                    </div>
                  </div>

                  {/* Code view with line numbers */}
                  <div className="p-4 sm:p-5 overflow-x-auto bg-[#0D0417] max-h-[340px]">
                    <pre className="font-label text-xs leading-6 text-[#F5DCEA]">
                      {currentFile.code.split('\n').map((line, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="w-6 text-right select-none text-[#84557D] tabular-nums shrink-0">
                            {i + 1}
                          </span>
                          <span className="whitespace-pre">{line}</span>
                        </div>
                      ))}
                    </pre>
                  </div>
                </div>

                {/* Output Console */}
                <div className="lg:col-span-5 bg-[#0B0414] flex flex-col">
                  <div className="px-4 py-2.5 bg-[#160725] border-b border-white/10 flex items-center justify-between">
                    <span className="font-label text-[11px] uppercase tracking-[0.16em] text-[#FFE066]">
                      Output Console
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase text-[#FF9EC4]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFE066]" />
                      {isRunning ? 'RUNNING' : 'READY'}
                    </span>
                  </div>
                  <div className="p-4 sm:p-5 font-label text-xs leading-6 text-[#F2CFE2] space-y-1.5 flex-1">
                    {runOutput.map((line, i) => (
                      <div key={i} className={i === 0 ? 'text-[#FFE066] font-semibold' : ''}>
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MODE 3: MINI CODING TYPING SPEED ARENA */}
            {arenaMode === 'speed' && (
              <div className="p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {SNIPPETS.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => resetArena(idx)}
                        className={`px-3 py-1.5 rounded-md font-label text-[11px] uppercase tracking-wider border transition-colors ${
                          snippetIdx === idx
                            ? 'bg-[#2E0F42] border-[#FFE066] text-[#FFE066]'
                            : 'bg-[#180726] border-white/10 text-[#F0CBE0] hover:border-[#FF8A2B]/60'
                        }`}
                      >
                        {s.lang}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="text-right">
                      <span className="font-display text-3xl leading-none gta-gradient-text tabular-nums block">
                        {wpm}
                      </span>
                      <span className="font-label text-[10px] uppercase tracking-[0.16em] text-[#BD8DB0]">
                        WPM
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-display text-3xl leading-none text-[#FFE066] tabular-nums block">
                        {accuracy}%
                      </span>
                      <span className="font-label text-[10px] uppercase tracking-[0.16em] text-[#BD8DB0]">
                        Accuracy
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => resetArena(snippetIdx)}
                      aria-label="Restart typing test"
                      className="w-9 h-9 rounded-lg bg-[#240B34] border border-white/15 hover:border-[#FFE066] text-[#F5DCEA] hover:text-[#FFE066] flex items-center justify-center transition-colors"
                    >
                      <RotateCcw size={16} />
                    </button>
                  </div>
                </div>

                {/* Target Snippet Highlight */}
                <div className="rounded-xl bg-[#0B0414] border border-[#FF6588]/30 p-5 font-label text-sm sm:text-base md:text-lg leading-relaxed break-all select-none">
                  {currentSnippet.code.split('').map((ch, i) => {
                    let cls = 'text-[#84557D]';
                    if (i < typed.length) {
                      cls =
                        typed[i] === ch
                          ? 'text-[#FFE066]'
                          : 'text-[#FFF4F8] bg-[#FF2E7E]/50 rounded-[2px]';
                    } else if (i === typed.length) {
                      cls = 'text-[#FFF4F8] border-b-2 border-[#FF8A2B]';
                    }
                    return (
                      <span key={i} className={cls}>
                        {ch}
                      </span>
                    );
                  })}
                </div>

                <input
                  type="text"
                  value={typed}
                  onChange={handleTypingChange}
                  disabled={!!finishedTime}
                  placeholder="Start typing the snippet above..."
                  aria-label="Code typing arena input"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className="w-full rounded-xl bg-[#180726] border border-[#FF8A2B]/45 focus:border-[#FFE066] px-4 py-3.5 font-label text-sm text-[#FFF4F8] placeholder:text-[#966894] focus:outline-none disabled:opacity-65"
                />

                {finishedTime && (
                  <div
                    role="status"
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#FF7B29]/20 to-[#FF2E7E]/20 border border-[#FFE066]/45 text-xs sm:text-sm text-[#FFF4F8]"
                  >
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Sparkles size={16} className="text-[#FFE066]" aria-hidden="true" />
                      Snippet cleared at <strong>{wpm} WPM</strong> with <strong>{accuracy}% accuracy</strong>!
                    </span>
                    <button
                      type="button"
                      onClick={() => resetArena((snippetIdx + 1) % SNIPPETS.length)}
                      className="font-label text-xs uppercase tracking-wider text-[#FFE066] hover:underline"
                    >
                      Next Snippet →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingArena;
