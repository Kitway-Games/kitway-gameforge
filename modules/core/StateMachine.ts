/** Explicit finite state machine preventing invalid transitions and ghost callbacks. */
export interface StateHandler<S extends string> {
  onEnter?: (prev: S | null) => void;
  onExit?: (next: S) => void;
}

export class StateMachine<S extends string> {
  private current: S;

  constructor(
    initial: S,
    private readonly transitions: Record<S, readonly S[]>,
    private readonly handlers: Partial<Record<S, StateHandler<S>>> = {},
  ) {
    this.current = initial;
    this.handlers[initial]?.onEnter?.(null);
  }

  get state(): S {
    return this.current;
  }

  canTransition(next: S): boolean {
    return this.transitions[this.current].includes(next);
  }

  transition(next: S): boolean {
    if (next === this.current || !this.canTransition(next)) return false;
    const prev = this.current;
    this.handlers[prev]?.onExit?.(next);
    this.current = next;
    this.handlers[next]?.onEnter?.(prev);
    return true;
  }
}
