export declare const OMNI_FIXED_ASPECT_RATIOS: readonly ["9:16", "16:9"];
export declare const OMNI_MODEL_ID = "gemini-omni-1.1-flash-preview";
export declare const LEGACY_OMNI_MODEL_ID = "gemini-omni-flash-preview";
export declare const OMNI_MODEL_LABEL = "Gemini Omni 1.1 Flash";
export declare const OMNI_RESOLUTIONS: readonly ["360p", "720p", "1080p", "4k"];
export type OmniResolution = (typeof OMNI_RESOLUTIONS)[number];
export declare const OMNI_MAX_DURATION_SECONDS = 10;
export declare const OMNI_MIN_DURATION_SECONDS = 3;
export declare const OMNI_VIDEO_TOKENS_PER_SECOND_BY_RESOLUTION: {
    readonly "360p": 1931;
    readonly "720p": 5792;
    readonly "1080p": 8688;
    readonly "4k": 17376;
};
export declare const OMNI_INPUT_USD_PER_MILLION_TOKENS = 1.5;
export declare const OMNI_TEXT_USD_PER_MILLION_TOKENS = 9;
export declare const OMNI_VIDEO_USD_PER_MILLION_TOKENS = 17.5;
export declare const OMNI_IMAGE_INPUT_TOKENS = 1120;
/** Conservative media estimate; actual Vertex usage wins after generation. */
export declare function estimateOmniInputTokens(input: {
    prompt?: unknown;
    imageCount?: number;
    sourceDurationSeconds?: number;
}): number;
export declare function getOmniResolution(resolution: unknown): OmniResolution;
export declare function estimateOmniUsd(input: {
    durationSeconds: number;
    resolution?: string;
    inputTokens?: number;
    outputTokens?: number;
    textOutputTokens?: number;
}): number;
export declare const OMNI_MAX_SOURCE_DURATION_SECONDS = 10.6;
export declare const OMNI_MAX_REFERENCE_IMAGES = 3;
export declare const OMNI_EDIT_ROUND_WARNING_THRESHOLD = 4;
export type OmniFixedAspectRatio = (typeof OMNI_FIXED_ASPECT_RATIOS)[number];
