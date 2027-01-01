import type { MemoryProjectModel } from "./3ed40d6a923706c0a29ff2b9";
export declare const PROJECT_DATA_SCHEMA: "project-edit/v1";
/** Client reads the editor's native project; mutations belong to Host project transactions. */
export type ProjectPluginData = Readonly<{
    schema: typeof PROJECT_DATA_SCHEMA;
    getSnapshot(): Readonly<MemoryProjectModel>;
    subscribe(listener: () => void): () => void;
}>;
