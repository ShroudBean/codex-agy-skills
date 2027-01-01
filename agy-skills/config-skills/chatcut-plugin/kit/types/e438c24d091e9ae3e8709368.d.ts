import type { MemoryProjectModel, ProjectCallSheetModel } from "./3ed40d6a923706c0a29ff2b9";
type SheetProject = Pick<MemoryProjectModel, "documents" | "productionCatalog">;
export type ProjectCallSheetEntryKind = "source" | "person" | "location" | "field";
export type ProjectCallSheetFieldId = "date" | "callTime" | "notes";
export declare class ProjectCallSheetSourceError extends Error {
    readonly code = "call-sheet-source-changed";
    constructor(message: string);
}
export declare function validateProjectCallSheetReferences(project: SheetProject, body: ProjectCallSheetModel, previous?: ProjectCallSheetModel): void;
export declare function projectCallSheetEntryKey(documentId: string, kind: "field", id: ProjectCallSheetFieldId): string;
export declare function projectCallSheetEntryKey(documentId: string, kind: Exclude<ProjectCallSheetEntryKind, "field">, id: string): string;
export {};
