import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { PromptEntry } from '../types/repo';
import { MarkdownView } from './MarkdownView';

interface PromptsGitHubTabProps {
  prompts: PromptEntry[];
  githubPublishing: string;
}

const PUSH_COMMANDS = `# 1. Verify canonical skill count (expect 70)
find .agents/skills -mindepth 1 -maxdepth 1 -type d | wc -l

# 2. Run local validation suite
python3 scripts/validate_repository.py

# 3. Initialize Git and stage all files
git init -b main
git add .
git diff --cached --stat

# 4. Confirm hidden directories are tracked
git ls-files ".agents/skills/*/SKILL.md" | wc -l
git ls-files ".github/workflows/*"

# 5. Commit
git commit -m "Initial Kitway GameForge master skills repository (v0.1.0)"

# 6. Create private GitHub repository and push (GitHub CLI)
gh auth login
gh repo create kitway-gameforge --private --source=. --remote=origin --push`;

export function PromptsGitHubTab({ prompts, githubPublishing }: PromptsGitHubTabProps) {
  const [selectedName, setSelectedName] = useState(prompts[0]?.name ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activePrompt = prompts.find((p) => p.name === selectedName) ?? prompts[0];

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-8">
      <section className="border-b border-slate-800/80 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Arranged Prompt Sequence & Private GitHub Push
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Prompts are numbered in recommended execution order under <span className="font-mono text-slate-300">prompts/</span>. Run them sequentially when building or auditing games and skills.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
        <div className="divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/60">
          {prompts.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setSelectedName(p.name)}
              aria-current={activePrompt?.name === p.name ? 'true' : undefined}
              className={`block w-full px-3.5 py-3 text-left font-mono text-xs transition-colors cursor-pointer ${
                activePrompt?.name === p.name
                  ? 'bg-slate-800/90 text-teal-300'
                  : 'text-slate-300 hover:bg-slate-900/70'
              }`}
            >
              prompts/{p.name}
            </button>
          ))}
        </div>

        {activePrompt && (
          <article className="min-w-0 rounded-lg border border-slate-800 bg-slate-900/40">
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-3">
              <span className="truncate font-mono text-xs text-slate-300">
                prompts/{activePrompt.name}
              </span>
              <button
                type="button"
                onClick={() => copyText(activePrompt.name, activePrompt.content)}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap cursor-pointer"
              >
                {copiedId === activePrompt.name ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedId === activePrompt.name ? 'Copied' : 'Copy prompt'}
              </button>
            </div>
            <div className="max-h-[46vh] overflow-y-auto px-5 py-4">
              <MarkdownView content={activePrompt.content} />
            </div>
          </article>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Push to Private GitHub Repository</h2>
            <p className="text-xs text-slate-400">
              Review staged files and ensure hidden directories (<span className="font-mono text-slate-300">.agents/</span> and <span className="font-mono text-slate-300">.github/</span>) are tracked before pushing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => copyText('git-push', PUSH_COMMANDS)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500 px-3.5 py-2 text-xs font-medium text-slate-950 hover:bg-teal-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedId === 'git-push' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedId === 'git-push' ? 'Copied commands' : 'Copy git commands'}
          </button>
        </div>

        <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
          <code>{PUSH_COMMANDS}</code>
        </pre>

        <div className="rounded-lg border border-slate-800 bg-slate-900/30 p-5">
          <MarkdownView content={githubPublishing} />
        </div>
      </section>
    </div>
  );
}
