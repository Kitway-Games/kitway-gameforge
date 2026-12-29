import { DisposableScope } from './DisposableScope';

/** Minimal contract ensuring every scene cleans up all owned resources. */
export interface SceneContract {
  readonly id: string;
  mount(scope: DisposableScope): void;
  update(dtSeconds: number): void;
  render(alpha: number): void;
}

export class SceneManager {
  private current: SceneContract | null = null;
  private scope: DisposableScope | null = null;

  switchTo(next: SceneContract): void {
    this.dispose();
    const scope = new DisposableScope();
    this.current = next;
    this.scope = scope;
    next.mount(scope);
  }

  update(dtSeconds: number): void {
    this.current?.update(dtSeconds);
  }

  render(alpha: number): void {
    this.current?.render(alpha);
  }

  dispose(): void {
    this.scope?.dispose();
    this.scope = null;
    this.current = null;
  }

  get activeId(): string | null {
    return this.current?.id ?? null;
  }
}
