/**
 * Wire types of the `processes` session projection, inlined so the browser
 * package stays independent of the host package (types only; erased at build).
 * The authoritative definitions live in dsh-processes (src/types.ts).
 * @module dsh-processes-web/client/projection-types
 */

/** One managed process in the browser projection (whole-value snapshot fields). */
export interface ProcessProjectionEntry {
  /** Opaque process id (for example `proc_ab12`). */
  readonly id: string
  /** Human display name chosen by the caller. */
  readonly name: string
  /** The shell command that was started. */
  readonly command: string
  /** Current lifecycle status. */
  readonly status: 'running' | 'terminating' | 'finished' | 'failed' | 'killed' | 'terminate_timeout'
  /** Exit code once settled; null while running or after a signal kill. */
  readonly exitCode: number | null
  /** Terminating signal name once settled; null on normal exit. */
  readonly exitSignal: string | null
  /** Epoch milliseconds when the process started. */
  readonly startedAt: number
  /** Epoch milliseconds when the process settled; null while live. */
  readonly stoppedAt: number | null
  /** The most recent delivered notification text; null when none was delivered. */
  readonly lastNotify: string | null
}

/** The `processes` session projection: a whole-value snapshot of managed processes. */
export interface ProcessesProjection {
  /** Every process the session started, in start order. */
  readonly processes: readonly ProcessProjectionEntry[]
  /** Live process count, for the dock badge. */
  readonly running: number
}
/** The `processes` key on the session projection table, declared here so the browser half typechecks standalone. */
declare module '@deepseek-ai/dsh-session-projection/types' {
  interface SessionProjectionMap {
    processes: ProcessesProjection
  }
}
