export declare const MINIMAX_H3_MODEL_ALIAS = "minimax-h3";
export declare const MINIMAX_H3_MODEL_ID = "MiniMax-H3";
export declare const MINIMAX_H3_MODEL_LABEL = "MiniMax H3";
export declare const MINIMAX_H3_MAX_MODEL_ALIAS = "minimax-h3-max";
export declare const MINIMAX_H3_MAX_MODEL_ID = "MiniMax-H3-Max";
export declare const MINIMAX_H3_MAX_MODEL_LABEL = "MiniMax H3 Max";
export declare const MINIMAX_H3_RESOLUTIONS: readonly ["768p", "2k"];
export type MiniMaxH3Resolution = (typeof MINIMAX_H3_RESOLUTIONS)[number];
export declare const MINIMAX_H3_MAX_RESOLUTIONS: readonly ["480p", "768p"];
export type MiniMaxH3MaxResolution = (typeof MINIMAX_H3_MAX_RESOLUTIONS)[number];
export type MiniMaxVideoResolution = MiniMaxH3MaxResolution | MiniMaxH3Resolution;
export declare const MINIMAX_H3_MIN_DURATION_SECONDS = 4;
export declare const MINIMAX_H3_MAX_DURATION_SECONDS = 15;
export declare const MINIMAX_H3_MAX_MIN_DURATION_SECONDS = 5;
export declare const MINIMAX_H3_MAX_MAX_DURATION_SECONDS = 15;
export declare const MINIMAX_H3_MAX_PROMPT_CHARACTERS = 7000;
export declare const MINIMAX_H3_MAX_REFERENCE_IMAGES = 9;
export declare const MINIMAX_H3_MAX_REFERENCE_VIDEOS = 3;
export declare const MINIMAX_H3_MAX_REFERENCE_AUDIOS = 3;
export declare const MINIMAX_H3_MAX_REFERENCE_FILES = 12;
export declare const MINIMAX_H3_REFERENCE_MEDIA_MIN_DURATION_SECONDS = 2;
export declare const MINIMAX_H3_REFERENCE_MEDIA_MAX_DURATION_SECONDS = 15;
export declare const MINIMAX_H3_REFERENCE_MEDIA_MAX_TOTAL_DURATION_SECONDS = 15;
export declare const MINIMAX_H3_MAX_AUDIO_REQUIRES_VISUAL_MESSAGE = "MiniMax H3 Max audio references need at least one image or video reference";
export declare const MINIMAX_H3_USD_PER_SECOND_BY_RESOLUTION: Record<MiniMaxH3Resolution, number>;
export declare const MINIMAX_H3_MAX_USD_PER_SECOND_BY_RESOLUTION: Record<MiniMaxH3MaxResolution, number>;
export declare const MINIMAX_H3_FREE_INPUT_IMAGES = 5;
export declare const MINIMAX_H3_USD_PER_EXTRA_INPUT_IMAGE = 0.04;
export declare const MINIMAX_H3_MAX_INPUT_VIDEO_USD_PER_SECOND_BY_RESOLUTION: Record<MiniMaxH3MaxResolution, number>;
export declare const MINIMAX_H3_MAX_FREE_INPUT_IMAGES = 2;
export declare const MINIMAX_H3_MAX_USD_PER_EXTRA_INPUT_IMAGE = 0.074;
export declare function getMiniMaxH3Resolution(resolution: unknown): MiniMaxH3Resolution;
export declare function getMiniMaxH3MaxResolution(resolution: unknown): MiniMaxH3MaxResolution;
export declare function isMiniMaxH3ModelAlias(model: unknown): boolean;
/**
 * MiniMax bills output and reference-video seconds at the selected output
 * tier. Audio references are free; the first five input images are free.
 */
export declare function estimateMiniMaxH3Usd(input: {
    durationSeconds: number;
    inputImageCount?: number;
    inputVideoDurationSeconds?: number;
    resolution?: string;
}): number;
export declare function estimateMiniMaxH3MaxUsd(input: {
    durationSeconds: number;
    inputImageCount?: number;
    inputVideoDurationSeconds?: number;
    resolution?: string;
}): number;
