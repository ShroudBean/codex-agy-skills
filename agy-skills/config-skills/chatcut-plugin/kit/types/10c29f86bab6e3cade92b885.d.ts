export interface HiddenContextSections {
    editorState?: string;
    executionContext?: string;
    projectContext?: string;
    references?: string;
    runtimeContext?: string;
    userText: string;
}
export interface ParsedUserEntry {
    ordinal: number;
    sections: HiddenContextSections;
    uuid: string;
}
export interface ToolDetail {
    args?: unknown;
    isError?: boolean;
    result?: unknown;
}
interface SdkEntry {
    createdAt: string;
    entry: unknown;
    id: string;
}
export declare function extractToolDetails(entries: readonly SdkEntry[]): Map<string, ToolDetail>;
export declare function extractUserTextEntries(entries: readonly SdkEntry[]): ParsedUserEntry[];
export declare function splitUserEntryText(text: string): HiddenContextSections;
export {};
