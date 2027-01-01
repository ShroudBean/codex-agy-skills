import type { ScreenplayRichTextDocumentModel } from "./3ed40d6a923706c0a29ff2b9";
import type { ChatHiddenContextMessage } from "./ba9cceb6723219f805c7d091";
import type { ProjectCallSheetEntryKind, ProjectCallSheetFieldId } from "./e438c24d091e9ae3e8709368";
export declare const WRITING_DOCUMENT_CONTEXT_KIND = "writing-document-context";
export declare function projectTextSynopsisKey(documentId: string): string;
export declare function projectDocumentNotesKey(documentId: string): string;
/** Anchor/head positions; zero-based UTF-16 offsets in literal Notes paragraph text. */
export type DocumentNotesRange = Readonly<{
    from: Readonly<{
        paragraphIndex: number;
        offset: number;
    }>;
    to: Readonly<{
        paragraphIndex: number;
        offset: number;
    }>;
}>;
export declare function isDocumentNotesRangeValid(notes: ScreenplayRichTextDocumentModel | undefined, range: DocumentNotesRange): boolean;
export declare function documentNotesRangeText(notes: ScreenplayRichTextDocumentModel | undefined, range?: DocumentNotesRange): string;
export declare function hasDocumentNotesRange(range: DocumentNotesRange | undefined): boolean;
export declare function parseCallSheetContextEntryKey(value: unknown, documentId: string): {
    kind: "field";
    id: ProjectCallSheetFieldId;
} | {
    kind: Exclude<ProjectCallSheetEntryKind, "field">;
    id: string;
} | undefined;
/** A display receipt, never a durable read handle or a substitute for a read. */
export type WritingDocumentContextReceipt = {
    id: string;
    name: string;
    excerpt: string;
} & ({
    documentKind: "writing-group";
    documentIds: string[];
    selectedPassages: boolean;
    stale: boolean;
} | {
    documentKind: "note";
    documentId: string;
    isCaret: boolean;
} | {
    documentKind: "text-synopsis";
    documentId: string;
    field: "synopsis";
    selectedRange: boolean;
    unavailable?: "composing" | "stale";
} | {
    documentKind: "document-notes";
    documentId: string;
    field: "notes";
    selectedRange: boolean;
    unavailable?: "composing" | "stale";
} | {
    documentKind: "reference";
    documentId: string;
    uri: string;
} | {
    documentKind: "production-plan";
    documentId: string;
    rowIds: string[];
    isGroup?: boolean;
} | {
    documentKind: "call-sheet";
    documentId: string;
    entryKeys: string[];
});
export declare function parseWritingDocumentContextReceipt(value: unknown): WritingDocumentContextReceipt | undefined;
export declare function extractWritingDocumentContextReceipt(messages: ChatHiddenContextMessage[] | undefined): WritingDocumentContextReceipt | undefined;
