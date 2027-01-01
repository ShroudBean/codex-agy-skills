export declare const KLING45_PREVIEW_MODEL_ALIAS: "kling-4-5-preview";
export declare const KLING45_PREVIEW_MODEL_ID: "kling-4.5-preview";
export declare const KLING45_PREVIEW_MODEL_LABEL = "Kling 4.5 Preview";
export declare const KLING45_PREVIEW_RESOLUTIONS: readonly ["480p", "1080p"];
export declare const KLING45_PREVIEW_DEFAULT_RESOLUTION: "1080p";
export declare const KLING45_PREVIEW_DRAFT_RESOLUTION: "480p";
export declare const KLING45_PREVIEW_DRAFT_FINAL_RESOLUTION: "1080p";
export type Kling45PreviewResolution = (typeof KLING45_PREVIEW_RESOLUTIONS)[number];
export declare const KLING45_PREVIEW_FIXED_ASPECT_RATIOS: readonly ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"];
export declare const KLING45_PREVIEW_ASPECT_RATIOS: readonly ["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"];
export type Kling45PreviewAspectRatio = (typeof KLING45_PREVIEW_ASPECT_RATIOS)[number];
export declare const KLING45_PREVIEW_MIN_DURATION_SECONDS = 3;
export declare const KLING45_PREVIEW_MAX_DURATION_SECONDS = 45;
export declare const KLING45_PREVIEW_MAX_ENGLISH_PROMPT_CHARACTERS = 52000;
export declare const KLING45_PREVIEW_MAX_NON_ENGLISH_PROMPT_CHARACTERS = 22000;
export declare const KLING45_PREVIEW_USD_PER_SECOND: Record<Kling45PreviewResolution, number>;
export declare function isKling45PreviewModel(model: unknown): boolean;
/**
 * A Kling 4.5 Preview 480p clip is a Draft Mode output that can be converted to
 * its matching 1080p final via `POST /draft-to-video/kling-4.5-preview`.
 */
export declare function isKling45PreviewDraft(model: unknown, resolution?: unknown): boolean;
export declare function isKling45PreviewDraftFinalResolution(resolution: unknown): resolution is typeof KLING45_PREVIEW_DRAFT_FINAL_RESOLUTION;
export declare function getKling45PreviewResolution(resolution: unknown): Kling45PreviewResolution;
export declare function isKling45PreviewPromptWithinLimit(prompt: string): boolean;
export declare function estimateKling45PreviewUsd(input: {
    durationSeconds: number;
    resolution?: string;
}): number;
