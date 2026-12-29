import { useState } from 'react';
import repoDataRaw from './data/repoIndex.json';
import type { AppTab, RepoIndex } from './types/repo';
import { OverviewTab } from './components/OverviewTab';
import { SkillsExplorer } from './components/SkillsExplorer';
import { CatalogTab } from './components/CatalogTab';
import { LiveCanvasLab } from './components/LiveCanvasLab';
import { PromptsGitHubTab } from './components/PromptsGitHubTab';

const repoData = repoDataRaw as unknown as RepoIndex;

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'skills', label: 'Skills' },
  { id: 'catalog', label: 'Catalog' },
  { id: 'lab', label: '2D Lab' },
  { id: 'prompts', label: 'Prompts' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('autostart') === '1') {
      return 'lab';
    }
    return 'overview';
  });

  return (
    <div className="min-h-screen bg-[#070d16] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#070d16]/95">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6 sm:py-3">
          <div className="flex items-center justify-between gap-4 sm:contents">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className="text-base font-semibold tracking-tight text-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-400"
            >
              Kitway GameForge
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('prompts')}
              className="rounded-lg bg-teal-500 px-3 py-1 text-xs font-medium text-slate-950 transition-colors hover:bg-teal-400 whitespace-nowrap shrink-0 cursor-pointer sm:order-3 sm:px-3.5 sm:py-1.5 focus-visible:outline-2 focus-visible:outline-teal-300"
            >
              Push Guide
            </button>
          </div>

          <nav
            aria-label="Primary sections"
            className="no-scrollbar flex items-center gap-4 overflow-x-auto text-sm font-medium sm:order-2 sm:gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`border-b-2 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-400 ${
                    active
                      ? 'border-teal-400 text-slate-50'
                      : 'border-transparent text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {activeTab === 'overview' && <OverviewTab data={repoData} onNavigate={setActiveTab} />}
        {activeTab === 'skills' && <SkillsExplorer skills={repoData.skills} />}
        {activeTab === 'catalog' && <CatalogTab data={repoData} />}
        {activeTab === 'lab' && <LiveCanvasLab />}
        {activeTab === 'prompts' && (
          <PromptsGitHubTab
            prompts={repoData.prompts}
            githubPublishing={repoData.githubPublishing}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-slate-800/80 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Kitway GameForge v{repoData.version} · Apache-2.0 · Local Repository Explorer</span>
          <span>Zero external AI API calls · {repoData.totalFiles} indexed files</span>
        </div>
      </footer>
    </div>
  );
}
