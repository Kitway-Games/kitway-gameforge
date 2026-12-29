import { useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import type { SkillEntry } from '../types/repo';
import { MarkdownView } from './MarkdownView';

interface SkillsExplorerProps {
  skills: SkillEntry[];
}

export function SkillsExplorer({ skills }: SkillsExplorerProps) {
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<string>('ALL');
  const [selectedId, setSelectedId] = useState<string>(skills[0]?.id ?? '');
  const [docMode, setDocMode] = useState<'skill' | 'guide'>('skill');
  const [copiedPath, setCopiedPath] = useState(false);

  const groups = useMemo(() => {
    const uniq = Array.from(new Set(skills.map((s) => s.group))).sort();
    return ['ALL', ...uniq];
  }, [skills]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter((s) => {
      if (groupFilter !== 'ALL' && s.group !== groupFilter) return false;
      if (!q) return true;
      return (
        s.id.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.include.some((term) => term.toLowerCase().includes(q))
      );
    });
  }, [skills, query, groupFilter]);

  const activeSkill = useMemo(() => {
    const found = filtered.find((s) => s.id === selectedId);
    return found ?? filtered[0] ?? null;
  }, [filtered, selectedId]);

  const activePath = activeSkill
    ? docMode === 'skill'
      ? `.agents/skills/${activeSkill.id}/SKILL.md`
      : `.agents/skills/${activeSkill.id}/references/specialist-guide.md`
    : '';

  const handleCopyPath = async () => {
    if (!activePath) return;
    try {
      await navigator.clipboard.writeText(activePath);
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 1600);
    } catch {
      setCopiedPath(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">Canonical Agent Skills</h1>
          <p className="mt-1 text-sm text-slate-400 tabular-nums">
            Showing {filtered.length} of {skills.length} skills under <span className="font-mono text-slate-300">.agents/skills/</span>
          </p>
        </div>
        <div className="w-full sm:w-80">
          <label htmlFor="skill-search" className="sr-only">
            Search skills by name, category, or trigger keyword
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="skill-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (e.g. vehicle, audio, phaser)"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 py-2 pr-3 pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter skills by group"
        className="flex flex-wrap items-center gap-1.5"
      >
        {groups.map((g) => {
          const active = groupFilter === g;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setGroupFilter(g)}
              aria-pressed={active}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-400 ${
                active
                  ? 'bg-teal-500 text-slate-950'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {g === 'ALL' ? 'All groups' : `Group ${g}`}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-200">No skills match your search.</p>
          <p className="mt-1 text-xs text-slate-400">Try clearing the search query or selecting All groups.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGroupFilter('ALL');
            }}
            className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-xs font-medium text-slate-100 hover:bg-slate-700 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div
            role="list"
            aria-label="Filtered skill list"
            className="max-h-[68vh] divide-y divide-slate-800/80 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950/60 lg:self-start"
          >
            {filtered.map((skill) => {
              const isSelected = activeSkill?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedId(skill.id)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`block w-full px-3.5 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-teal-400 ${
                    isSelected
                      ? 'bg-slate-800/90 text-slate-50'
                      : 'text-slate-300 hover:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate font-mono text-xs font-medium text-teal-300">
                      {skill.id}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500 tabular-nums">
                      #{String(skill.number).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-sm font-medium text-slate-100">{skill.title}</div>
                  <div className="mt-0.5 truncate text-xs text-slate-400">
                    Group {skill.group} · {skill.category}
                  </div>
                </button>
              );
            })}
          </div>

          {activeSkill && (
            <article className="min-w-0 rounded-lg border border-slate-800 bg-slate-900/40">
              <div className="flex flex-col gap-3 border-b border-slate-800 px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 tabular-nums">
                    Skill #{String(activeSkill.number).padStart(2, '0')} · Group {activeSkill.group} · {activeSkill.category}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-50">{activeSkill.title}</h2>
                  <p className="mt-1 break-all font-mono text-xs text-slate-400">{activePath}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <div className="flex rounded-md bg-slate-950 p-0.5">
                    <button
                      type="button"
                      onClick={() => setDocMode('skill')}
                      className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer ${
                        docMode === 'skill' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      SKILL.md
                    </button>
                    <button
                      type="button"
                      onClick={() => setDocMode('guide')}
                      className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer ${
                        docMode === 'guide' ? 'bg-teal-500 text-slate-950' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Specialist guide
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPath}
                    aria-label="Copy file path"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap cursor-pointer"
                  >
                    {copiedPath ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedPath ? 'Copied' : 'Copy path'}
                  </button>
                </div>
              </div>

              <div className="grid gap-3 border-b border-slate-800/80 bg-slate-950/40 px-5 py-3 text-xs sm:grid-cols-2">
                <div>
                  <span className="font-medium text-slate-400">Triggers: </span>
                  <span className="text-slate-300">{activeSkill.include.join(' · ')}</span>
                </div>
                <div>
                  <span className="font-medium text-slate-400">Primary standard: </span>
                  <span className="font-mono text-slate-300">{activeSkill.standard}</span>
                </div>
              </div>

              <div className="max-h-[58vh] overflow-y-auto px-5 py-4">
                <MarkdownView omitFirstH1 content={docMode === 'skill' ? activeSkill.skillMd : activeSkill.guideMd} />
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
