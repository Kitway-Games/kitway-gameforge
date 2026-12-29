import { useState } from 'react';
import type { RepoIndex } from '../types/repo';
import { MarkdownView } from './MarkdownView';

interface CatalogTabProps {
  data: RepoIndex;
}

type CatalogSection = 'standards' | 'engines' | 'blueprints' | 'templates' | 'benchmarks' | 'evals';

export function CatalogTab({ data }: CatalogTabProps) {
  const [section, setSection] = useState<CatalogSection>('standards');
  const [selectedEngineId, setSelectedEngineId] = useState(data.engines[0]?.id ?? '');
  const [selectedTemplateId, setSelectedTemplateId] = useState(data.templates[0]?.id ?? '');

  const tabs: { id: CatalogSection; label: string; count: number }[] = [
    { id: 'standards', label: 'Standards', count: data.standards.length },
    { id: 'engines', label: 'Engines', count: data.engines.length },
    { id: 'blueprints', label: 'Blueprints', count: data.blueprints.length },
    { id: 'templates', label: 'Templates', count: data.templates.length },
    { id: 'benchmarks', label: 'Benchmarks', count: data.benchmarks.length },
    { id: 'evals', label: 'Evals', count: data.counts.evals },
  ];

  const activeEngine = data.engines.find((e) => e.id === selectedEngineId) ?? data.engines[0];
  const activeTemplate = data.templates.find((t) => t.id === selectedTemplateId) ?? data.templates[0];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800/80 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">Engineering Catalog</h1>
        <p className="mt-1 text-sm text-slate-400">
          Explore standards, engine packs, genre blueprints, starter templates, benchmark labs, and evaluation scenario counts.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Catalog sections"
        className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-3"
      >
        {tabs.map((t) => {
          const active = section === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSection(t.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer tabular-nums transition-colors ${
                active ? 'bg-teal-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {t.label} ({t.count})
            </button>
          );
        })}
      </div>

      {section === 'standards' && (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Standard ID</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Path</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-950/60">
              {data.standards.map((std) => (
                <tr key={std.id} className="hover:bg-slate-900/50">
                  <td className="px-3.5 py-2.5 font-mono text-teal-300 whitespace-nowrap">{std.id}</td>
                  <td className="px-3.5 py-2.5 font-mono text-slate-400 whitespace-nowrap">{std.path}</td>
                  <td className="px-3.5 py-2.5 text-slate-300">
                    {std.preview.replace(/^#.*\n+/, '').replace(/\s+/g, ' ').slice(0, 120)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section === 'engines' && activeEngine && (
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/60">
            {data.engines.map((eng) => (
              <button
                key={eng.id}
                type="button"
                onClick={() => setSelectedEngineId(eng.id)}
                className={`block w-full px-3.5 py-3 text-left cursor-pointer transition-colors ${
                  eng.id === activeEngine.id ? 'bg-slate-800/90 text-white' : 'text-slate-300 hover:bg-slate-900/60'
                }`}
              >
                <div className="text-sm font-medium">{eng.name}</div>
                <div className="mt-0.5 text-xs text-slate-400">
                  {eng.license} · {eng.status}
                </div>
              </button>
            ))}
          </div>
          <div className="min-w-0 rounded-lg border border-slate-800 bg-slate-900/40 p-5">
            <p className="text-xs text-slate-400">
              knowledge/engines/{activeEngine.id}/ · {activeEngine.license} · {activeEngine.status}
            </p>
            <MarkdownView content={activeEngine.readme} />
          </div>
        </div>
      )}

      {section === 'blueprints' && (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Blueprint</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Dimension / Category</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Repository Path</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-950/60">
              {data.blueprints.map((bp) => (
                <tr key={bp.path} className="hover:bg-slate-900/50">
                  <td className="px-3.5 py-2.5 font-medium text-slate-100">{bp.id}</td>
                  <td className="px-3.5 py-2.5 text-slate-300">{bp.category}</td>
                  <td className="px-3.5 py-2.5 font-mono text-slate-400">{bp.path}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section === 'templates' && activeTemplate && (
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/60">
            {data.templates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedTemplateId(tpl.id)}
                className={`block w-full px-3.5 py-2.5 text-left cursor-pointer transition-colors ${
                  tpl.id === activeTemplate.id ? 'bg-slate-800/90 text-white' : 'text-slate-300 hover:bg-slate-900/60'
                }`}
              >
                <div className="font-mono text-xs text-teal-300">{tpl.id}</div>
                <div className="mt-0.5 text-xs text-slate-400">{tpl.path}</div>
              </button>
            ))}
          </div>
          <div className="min-w-0 rounded-lg border border-slate-800 bg-slate-900/40 p-5">
            <p className="font-mono text-xs text-slate-400">{activeTemplate.path}</p>
            <MarkdownView content={activeTemplate.readme} />
          </div>
        </div>
      )}

      {section === 'benchmarks' && (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Benchmark ID</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Title</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Status</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Baseline Recorded</th>
                <th className="border-b border-slate-800 px-3.5 py-2.5 font-medium">Engine Install</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 bg-slate-950/60">
              {data.benchmarks.map((b) => (
                <tr key={b.benchmark_id} className="hover:bg-slate-900/50">
                  <td className="px-3.5 py-2.5 font-mono text-teal-300 whitespace-nowrap">{b.benchmark_id}</td>
                  <td className="px-3.5 py-2.5 text-slate-100">{b.title}</td>
                  <td className="px-3.5 py-2.5 text-slate-300">{b.status}</td>
                  <td className="px-3.5 py-2.5 font-mono text-slate-400">
                    {b.baseline_recorded ? 'Yes' : 'Not recorded'}
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-slate-400">
                    {b.requires_engine_install ? 'Required' : 'Zero-dep'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section === 'evals' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-800 bg-slate-800 sm:grid-cols-4">
            <div className="bg-slate-900/90 px-4 py-4">
              <div className="font-mono text-2xl font-medium text-slate-50 tabular-nums">{data.evalCounts.positive}</div>
              <div className="mt-1 text-sm text-slate-200">Positive Triggers</div>
              <div className="text-xs text-slate-400">evals/scenarios/*-positive.json</div>
            </div>
            <div className="bg-slate-900/90 px-4 py-4">
              <div className="font-mono text-2xl font-medium text-slate-50 tabular-nums">{data.evalCounts.negative}</div>
              <div className="mt-1 text-sm text-slate-200">Negative Triggers</div>
              <div className="text-xs text-slate-400">evals/negative-triggers/</div>
            </div>
            <div className="bg-slate-900/90 px-4 py-4">
              <div className="font-mono text-2xl font-medium text-slate-50 tabular-nums">{data.evalCounts.edge}</div>
              <div className="mt-1 text-sm text-slate-200">Edge Cases</div>
              <div className="text-xs text-slate-400">evals/scenarios/*-edge.json</div>
            </div>
            <div className="bg-slate-900/90 px-4 py-4">
              <div className="font-mono text-2xl font-medium text-slate-50 tabular-nums">{data.evalCounts.multi}</div>
              <div className="mt-1 text-sm text-slate-200">Multi-Skill Flows</div>
              <div className="text-xs text-slate-400">evals/multi-skill/</div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-300">
            Deterministic routing fixture passed <span className="font-mono text-emerald-400">154/154</span> checks via{' '}
            <span className="font-mono text-slate-200">python3 scripts/evaluate_routing.py evals/fixtures/sample-routing.json</span>.
            Live LLM behavioral runs across all 224 scenarios remain <span className="font-mono text-amber-400">NOT VERIFIED</span>.
          </div>
        </div>
      )}
    </div>
  );
}
