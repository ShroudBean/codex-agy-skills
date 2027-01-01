export declare const HAPPYWAN_MODEL_ALIAS = "happywan";
export declare const HAPPYWAN_MODEL_ID = "happywan";
export declare const HAPPYWAN_MODEL_LABEL = "HappyWan";
export declare const HAPPYWAN_RESOLUTIONS: readonly ["480p", "720p", "1080p"];
export type HappyWanResolution = (typeof HAPPYWAN_RESOLUTIONS)[number];
export declare const HAPPYWAN_ASPECT_RATIOS: readonly ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"];
export declare const HAPPYWAN_MIN_DURATION_SECONDS = 2;
export declare const HAPPYWAN_MAX_DURATION_SECONDS = 45;
/**
 * Model Studio's "smart duration": the model picks 2-45s from the prompt and
 * media. Quotes and holds price the 45s ceiling; settlement bills the seconds
 * the provider reports.
 */
export declare const HAPPYWAN_AUTO_DURATION = -1;
export declare const HAPPYWAN_AUTO_DURATION_NOTE = "HappyWan picks the length (2-45s). The estimate is the 45s ceiling; the charge follows the seconds actually generated.";
export declare const HAPPYWAN_MAX_PROMPT_CHARACTERS = 25000;
export declare const HAPPYWAN_MAX_REFERENCE_IMAGES = 50;
export declare const HAPPYWAN_MAX_REFERENCE_VIDEOS = 10;
export declare const HAPPYWAN_MAX_REFERENCE_AUDIOS = 10;
export declare const HAPPYWAN_REFERENCE_MEDIA_MIN_DURATION_SECONDS = 2;
export declare const HAPPYWAN_REFERENCE_MEDIA_MAX_DURATION_SECONDS = 45;
export declare const HAPPYWAN_REFERENCE_MEDIA_MAX_TOTAL_DURATION_SECONDS = 45;
export declare const HAPPYWAN_VIDEO_MIN_SIDE_PX = 240;
export declare const HAPPYWAN_VIDEO_MAX_SIDE_PX = 4096;
export declare const HAPPYWAN_MEDIA_MAX_ASPECT = 8;
export type HappyWanReferenceTaskType = "auto" | "edit" | "extend" | "reference";
export declare function isHappyWanModel(model: unknown): boolean;
export declare function getHappyWanResolution(resolution: unknown): HappyWanResolution;
/** Model Studio spells resolutions in upper case. */
export declare function toHappyWanProviderResolution(resolution: HappyWanResolution): "1080P" | "480P" | "720P";
export declare function getHappyWanReferenceMediaDurationIssue(durationSeconds: number): "invalid" | "too_long" | "too_short" | null;
export declare const HAPPYWAN_CNY_PER_SECOND: Record<HappyWanResolution, number>;
export declare const HAPPYWAN_CNY_PER_USD = 6.71;
export declare function estimateHappyWanUsd(input: {
    durationSeconds: number;
    inputVideoDurationSeconds?: number;
    resolution?: string;
}): number;
