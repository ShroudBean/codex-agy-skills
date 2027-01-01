import type { ChatHiddenContextMessage } from "./ba9cceb6723219f805c7d091";
export declare const SCREENPLAY_CONTEXT_KIND = "screenplay-context";
export type ScreenplayProductionItemTarget = {
    elementId: string;
    catalogElementId?: string;
    field?: "name" | "description";
    sceneId?: string;
};
export type ScreenplayProductionItemReceipt = ScreenplayProductionItemTarget & {
    name: string;
};
export type ScreenplayContextReceipt = {
    id: string;
    documentId?: string;
    scriptNoteId?: string;
    synopsisSceneId?: string;
    productionItem?: ScreenplayProductionItemReceipt;
    excerpt: string;
    isCaret: boolean;
    sceneCount?: number;
    shotIds?: string[];
};
export declare function extractScreenplayContextReceipt(messages: ChatHiddenContextMessage[] | undefined): ScreenplayContextReceipt | undefined;
