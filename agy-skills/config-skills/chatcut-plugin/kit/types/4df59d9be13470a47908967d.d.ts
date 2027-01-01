import { type VideoGenerationModel } from "./54a44096bff65d171d507721";
export declare const SEEDANCE25_MODEL_ALIAS: "seedance-2-5";
export declare const SEEDANCE25_MODEL_ID: "doubao-seedance-2-5-260628";
export declare const SEEDANCE25_FIXED_ASPECT_RATIOS: readonly ["1:1", "3:4", "4:3", "9:16", "16:9", "21:9"];
export declare const SEEDANCE25_MAX_DURATION_SECONDS = 30;
export declare const SEEDANCE25_MAX_REFERENCE_AUDIOS = 10;
export declare const SEEDANCE25_MAX_REFERENCE_IMAGES = 30;
export declare const SEEDANCE25_MAX_REFERENCE_VIDEOS = 10;
export declare const SEEDANCE25_MIN_DURATION_SECONDS = 4;
export declare const SEEDANCE25_OUTPUT_FORMATS: readonly ["mp4", "mov"];
export declare const SEEDANCE25_REFERENCE_AUDIO_MAX_DURATION_SECONDS = 30;
export declare const SEEDANCE25_RESOLUTIONS: readonly ["480p", "720p", "1080p", "4k"];
export declare const SEEDANCE25_DRAFT_FINAL_RESOLUTIONS: readonly ["1080p", "4k"];
export declare const SEEDANCE25_DEFAULT_DRAFT_FINAL_RESOLUTION: "1080p";
export declare const SEEDANCE25_CNY_PER_USD = 6.71;
export declare const SEEDANCE25_FLASH_MODEL_ALIAS: "seedance-2-5-flash";
export declare const SEEDANCE25_FLASH_MODEL_ID: "doubao-seedance-2-5-flash-261115";
export declare const SEEDANCE25_FLASH_MODEL_LABEL = "Seedance 2.5 Flash";
export declare const SEEDANCE25_FLASH_RESOLUTIONS: readonly ["480p", "720p"];
export declare const SEEDANCE25_FLASH_MAX_REFERENCE_AUDIOS = 5;
export declare const SEEDANCE25_FLASH_MAX_REFERENCE_IMAGES = 10;
export declare const SEEDANCE25_FLASH_MAX_REFERENCE_VIDEOS = 5;
export declare const SEEDANCE25_MODEL_LABEL = "Seedance 2.5";
/** Seedance 2.5 Flash, by alias or by any versioned Ark model id. */
export declare function isSeedance25FlashModel(model: unknown): boolean;
/** Any Seedance 2.5 family model (2.5 or Flash), by alias or Ark model id. */
export declare function isSeedance25Model(model: unknown): boolean;
export declare function isSeedance25Or26Model(model: unknown): boolean;
export declare function isSeedanceModel(model: VideoGenerationModel): boolean;
export declare function getSeedanceModelLabel(model: unknown): string;
export declare function getSeedanceResolutions(model: unknown): readonly Seedance25Resolution[];
type SeedanceReferenceLimits = {
    audios: number;
    images: number;
    videos: number;
};
export declare function getSeedance25ReferenceLimits(model: unknown): SeedanceReferenceLimits;
export declare function getSeedanceReferenceLimits(model: unknown): SeedanceReferenceLimits;
declare const SEEDANCE25_FRAME_SIZE: {
    readonly "480p": {
        readonly height: 480;
        readonly width: 854;
    };
    readonly "720p": {
        readonly height: 720;
        readonly width: 1280;
    };
    readonly "1080p": {
        readonly height: 1080;
        readonly width: 1920;
    };
    readonly "4k": {
        readonly height: 2160;
        readonly width: 3840;
    };
};
export type Seedance25OutputFormat = (typeof SEEDANCE25_OUTPUT_FORMATS)[number];
export type Seedance25Resolution = keyof typeof SEEDANCE25_FRAME_SIZE;
export type Seedance25DraftFinalResolution = (typeof SEEDANCE25_DRAFT_FINAL_RESOLUTIONS)[number];
/** How a draft final names its resolution to users ("1080p", "4K"). */
export declare function seedance25DraftFinalLabel(resolution: Seedance25DraftFinalResolution): string;
export declare function isSeedance25DraftFinalResolution(value: unknown): value is Seedance25DraftFinalResolution;
/**
 * Preflight price in CNY, the settlement formula applied to the tokens the
 * request will bill. Ark's published 5s examples omit the extra output frame,
 * so they sit under this by under 1%.
 */
export declare function estimateSeedance25CnyCost(input: {
    /** Alias or Ark model id; omit for 2.5. */
    model?: string;
    outputDurationSeconds: number;
    resolution: Seedance25Resolution;
    videoInputDurationSeconds?: number;
}): number;
/** CNY for one more second of output with no video input (24 frames). */
export declare function seedance25OutputCnyPerSecond(resolution: Seedance25Resolution, model?: string): number;
export declare function seedance25CnyToUsd(cny: number): number;
export declare function seedance25TokensToUsd(input: {
    hasVideoInput: boolean;
    /** Alias or Ark model id; omit for 2.5. */
    model?: string;
    resolution: Seedance25Resolution;
    totalTokens: number;
}): number;
export {};
