import type { AppTab, PerfProfile, RepoIndex } from '../types/repo';
import { ArrowRight } from 'lucide-react';

interface OverviewTabProps {
  data: RepoIndex;
  onNavigate: (tab: AppTab) => void;
}

const VERIFICATION_ROWS = [
  { area: 'TypeScript module unit tests (5 suites)', result: 'PASS — 15/15 passed' },
  { area: 'Python unit tests (6 suites)', result: 'PASS — 14/14 passed' },
  { area: 'Strict skill routing fixture', result: 'PASS — 154/154 passed' },
  { area: 'Repository static validator (links, JSON, secrets)', result: 'PASS — exit 0' },
  { area: 'Asset optimization & Canvas template audits', result: 'PASS — 0 errors' },
  { area: 'Physical mobile devices (iOS / Android)', result: 'NOT VERIFIED' },
  { area: 'Hardware GPU / WebGL / WebGPU FPS timings', result: 'NOT VERIFIED' },
  { area: 'Remote GitHub Actions workflow runs', result: 'NOT VERIFIED' },
  { area: 'Live LLM behavioral evals (224 scenarios)', result: 'NOT VERIFIED' },
  { area: 'Live Kitway staging / Cloudflare R2', result: 'NOT VERIFIED' },
];

export function OverviewTab({ data, onNavigate }: OverviewTabProps) {
  const profiles = Object.entries(data.perfProfiles as Record<string, PerfProfile>);
  const previewFiles = data.fileSample.slice(0, 28);

  const statItems = [
    { label: 'Canonical Skills', value: data.counts.skills, detail: 'Groups A–L (.agents/skills)' },
    { label: 'Standards', value: data.counts.standards, detail: 'MUST / SHOULD / MAY rules' },
    { label: 'Engine Packs', value: data.counts.engines, detail: '14 shared domain guides' },
    { label: 'Genre Blueprints', value: data.counts.blueprints, detail: 'Original 2D, 2.5D & 3D' },
    { label: 'Game Templates', value: data.counts.templates, detail: '2 playable + 10 scaffolds' },
    { label: 'Benchmarks', value: data.counts.benchmarks, detail: 'Canvas & asset labs' },
    { label: 'Eval Scenarios', value: data.counts.evals, detail: 'Pos / Neg / Edge / Multi' },
    { label: 'Indexed Repo Files', value: data.totalFiles, detail: `${data.counts.workflows} CI workflows` },
  ];

  return (
    <div className="space-y-10">
      <section className="flex flex-col gap-5 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium text-slate-400">
            kitway-gameforge · v{data.version} · Apache-2.0 · Default visibility: Private
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
            Master AI Browser Game Skills Repository
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            Local index of the complete GitHub-ready repository at the workspace root. Browse all 70 canonical
            agent skills, engineering standards, blueprints, templates, arranged prompt sequence, and a playable
            zero-dependency Canvas 2D lab. No external AI API calls run in this explorer.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('skills')}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-teal-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            Browse 70 Skills
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            Open 2D Lab
          </button>
        </div>
      </section>

      <section aria-labelledby="inventory-heading">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="inventory-heading" className="text-lg font-semibold text-slate-100">
            Repository Inventory
          </h2>
          <span className="text-xs text-slate-400 tabular-nums">
            {data.counts.configs} configs · {data.counts.schemas} JSON schemas · {data.counts.adrs} ADRs · {data.counts.tsModules} TS files
          </span>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-800 bg-slate-800 sm:grid-cols-4">
          {statItems.map((item) => (
            <div key={item.label} className="bg-slate-900/90 px-4 py-4">
              <div className="font-mono text-2xl font-medium text-slate-50 tabular-nums">{item.value}</div>
              <div className="mt-1 text-sm font-medium text-slate-200">{item.label}</div>
              <div className="mt-0.5 text-xs text-slate-400">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-lg font-semibold text-slate-100">Performance Budget Profiles</h2>
          <p className="mb-3 text-xs text-slate-400">
            Target budgets defined in <span className="font-mono text-slate-300">config/performance-profiles.json</span>. These are engineering targets, not measured runtime claims.
          </p>
          <div className="overflow-x-auto rounded-lg border border-slate-800">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-slate-900 text-slate-300">
                <tr>
                  <th className="border-b border-slate-800 px-3 py-2.5 font-medium">Profile</th>
                  <th className="border-b border-slate-800 px-3 py-2.5 text-right font-medium">Target FPS</th>
                  <th className="border-b border-slate-800 px-3 py-2.5 text-right font-medium">p95 ms</th>
                  <th className="border-b border-slate-800 px-3 py-2.5 text-right font-medium">Init MiB</th>
                  <th className="border-b border-slate-800 px-3 py-2.5 text-right font-medium">Playable s</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-950/60 text-slate-200">
                {profiles.map(([name, prof]) => (
                  <tr key={name} className="hover:bg-slate-900/50">
                    <td className="px-3 py-2.5 font-mono text-slate-200">{name}</td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {prof.target_fps} / {prof.fallback_fps}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {prof.target_p95_ms.toFixed(1)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {prof.initial_mib.toFixed(1)}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {prof.first_playable_seconds.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-slate-100">Honest Verification Matrix</h2>
          <p className="mb-3 text-xs text-slate-400">
            Local checks executed inside the container versus external environments kept explicitly <span className="font-mono text-slate-300">NOT VERIFIED</span>.
          </p>
          <div className="overflow-x-auto rounded-lg border border-slate-800">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-slate-900 text-slate-300">
                <tr>
                  <th className="border-b border-slate-800 px-3 py-2.5 font-medium">Check Area</th>
                  <th className="border-b border-slate-800 px-3 py-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-950/60">
                {VERIFICATION_ROWS.map((row) => {
                  const isPass = row.result.startsWith('PASS');
                  return (
                    <tr key={row.area} className="hover:bg-slate-900/50">
                      <td className="px-3 py-2.5 text-slate-200">{row.area}</td>
                      <td
                        className={`px-3 py-2.5 font-mono whitespace-nowrap ${
                          isPass ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {row.result}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-lg font-semibold text-slate-100">GitHub Actions Workflows</h2>
          <ul className="divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/60">
            {data.workflows.map((wf) => (
              <li key={wf} className="flex items-center justify-between px-3.5 py-2.5 font-mono text-xs text-slate-300">
                <span>{wf}</span>
                <span className="text-slate-500">Pending push</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-slate-100">
            Root File Sample ({previewFiles.length} of {data.totalFiles})
          </h2>
          <div className="max-h-56 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950/60 p-3 font-mono text-xs leading-6 text-slate-300">
            {previewFiles.map((file) => (
              <div key={file} className="truncate">
                {file}
              </div>
            ))}
            <div className="mt-2 border-t border-slate-800 pt-2 text-slate-500">
              Full snapshot written to docs/FILE_TREE.md
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
