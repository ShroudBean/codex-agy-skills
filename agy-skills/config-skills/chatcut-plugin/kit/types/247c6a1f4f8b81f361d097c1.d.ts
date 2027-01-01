import type { VideoGenerationModel } from "./54a44096bff65d171d507721";
export interface SeedanceDraftArgs {
    continueFrom?: string;
    durationSeconds?: unknown;
    firstFrame?: string;
    fromDraft?: string;
    lastFrame?: string;
    model: VideoGenerationModel;
    prompt?: string;
    ratio?: string;
    refAudios?: string[];
    refImages?: string[];
    refVideos?: string[];
    resolution?: string;
    returnLastFrame?: boolean;
    taskMode?: "edit" | "extend" | "generate";
}
/**
 * A Seedance 2.5 480p clip is always an Ark draft: it costs the same as a
 * plain 480p clip and can later become the matching 1080p or 4K final.
 */
export declare function isSeedanceDraft(model: string, resolution?: string): boolean;
/**
 * A Seedance 2.5 or Kling 4.5 Preview 480p clip is a draft that can later
 * become the matching high-resolution final via `fromDraft`.
 */
export declare function isVideoDraft(model: string, resolution?: string): boolean;
export declare function formatLastFrameReceipt(jobId: string): string;
/** Receipt guidance printed after submitting a 480p draft video job. */
export declare function formatVideoDraftReceiptNote(model: string, assetIdPlaceholder: string): string;
/**
 * Strip invisible zero-width and non-whitespace control characters before
 * trimming so prompts containing only format characters (such as U+200B from
 * rich-text copy/paste) are treated as empty while preserving interior
 * joiners used by emoji sequences and scripts.
 */
export declare function normalizeVideoGenerationPrompt(prompt: string): string;
/** Shared by Web and Desktop so both reject the same draft mistakes before a quote. */
export declare function getSeedanceDraftArgsError(args: SeedanceDraftArgs): undefined | {
    hint: string;
    message: string;
};
