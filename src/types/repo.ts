export interface SkillEntry {
  id: string;
  number: number;
  title: string;
  group: string;
  category: string;
  include: string[];
  exclude: string[];
  outputs: string[];
  standard: string;
  related: string[];
  skillMd: string;
  guideMd: string;
}

export interface StandardEntry {
  id: string;
  path: string;
  preview: string;
}

export interface EngineEntry {
  id: string;
  name: string;
  license: string;
  status: string;
  readme: string;
}

export interface BlueprintEntry {
  id: string;
  category: string;
  path: string;
}

export interface TemplateEntry {
  id: string;
  path: string;
  readme: string;
}

export interface BenchmarkEntry {
  benchmark_id: string;
  title: string;
  status: string;
  baseline_recorded: boolean;
  requires_engine_install: boolean;
}

export interface PromptEntry {
  name: string;
  content: string;
}

export interface PerfProfile {
  target_fps: number;
  fallback_fps: number;
  target_p95_ms: number;
  fallback_p95_ms: number;
  initial_mib: number;
  first_playable_seconds: number;
}

export interface RepoIndex {
  version: string;
  totalFiles: number;
  counts: {
    skills: number;
    standards: number;
    engines: number;
    blueprints: number;
    templates: number;
    benchmarks: number;
    evals: number;
    workflows: number;
    configs: number;
    schemas: number;
    adrs: number;
    tsModules: number;
  };
  evalCounts: {
    positive: number;
    negative: number;
    edge: number;
    multi: number;
  };
  skills: SkillEntry[];
  standards: StandardEntry[];
  engines: EngineEntry[];
  blueprints: BlueprintEntry[];
  templates: TemplateEntry[];
  benchmarks: BenchmarkEntry[];
  prompts: PromptEntry[];
  workflows: string[];
  fileSample: string[];
  githubPublishing: string;
  perfProfiles: Record<string, PerfProfile> | PerfProfile[];
}

export type AppTab = 'overview' | 'skills' | 'catalog' | 'lab' | 'prompts';
