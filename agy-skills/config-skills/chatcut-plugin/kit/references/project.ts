import type { MemoryProjectModel } from "@chatcut/writing/model/contracts";
export type { MemoryProjectModel } from "@chatcut/writing/model/contracts";
export type PluginProjectSnapshot = Readonly<{
  revision: string;
  /** Detached and deeply frozen at runtime; the data type is the native model. */
  project: Readonly<MemoryProjectModel>;
}>;
export type PluginProjectUpdate = Readonly<{
  revision: string;
  changed: boolean;
}>;
export type PluginProjectOptions = Readonly<{ signal?: AbortSignal }>;
/** One native model and the application's ordinary validation/history/persistence. */
export type PluginHostProject = Readonly<{
  /** Starts with the current snapshot, then yields latest states on demand.
   * Intermediate revisions may be coalesced. These are memory states, not save
   * receipts or a replayable edit log. Breaking iteration releases observation.
   */
  observe(
    options?: PluginProjectOptions,
  ): AsyncIterableIterator<PluginProjectSnapshot>;
  read(options?: PluginProjectOptions): Promise<PluginProjectSnapshot>;
  update(
    options: PluginProjectOptions & { expectedRevision: string },
    recipe: (draft: MemoryProjectModel) => void,
  ): Promise<PluginProjectUpdate>;
}>;
export class PluginProjectConflictError extends Error {
  readonly code = "project-conflict";
  constructor() {
    super("Project changed; read a fresh snapshot before retrying");
    this.name = "PluginProjectConflictError";
  }
}
