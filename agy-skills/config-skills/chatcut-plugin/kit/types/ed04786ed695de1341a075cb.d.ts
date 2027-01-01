import type { MemoryProjectModel } from "./3ed40d6a923706c0a29ff2b9";
export type { MemoryProjectModel } from "./3ed40d6a923706c0a29ff2b9";
export type PluginProjectSnapshot = Readonly<{
    revision: string;
    /** Detached and deeply frozen at runtime; the data type is the native model. */
    project: Readonly<MemoryProjectModel>;
}>;
export type PluginProjectUpdate = Readonly<{
    revision: string;
    changed: boolean;
}>;
export type PluginProjectOptions = Readonly<{
    signal?: AbortSignal;
}>;
/** One native model and the application's ordinary validation/history/persistence. */
export type PluginHostProject = Readonly<{
    /** Starts with the current snapshot, then yields latest states on demand.
     * Intermediate revisions may be coalesced. These are memory states, not save
     * receipts or a replayable edit log. Breaking iteration releases observation.
     */
    observe(options?: PluginProjectOptions): AsyncIterableIterator<PluginProjectSnapshot>;
    read(options?: PluginProjectOptions): Promise<PluginProjectSnapshot>;
    update(options: PluginProjectOptions & {
        expectedRevision: string;
    }, recipe: (draft: MemoryProjectModel) => void): Promise<PluginProjectUpdate>;
}>;
export declare class PluginProjectConflictError extends Error {
    readonly code = "project-conflict";
    constructor();
}
