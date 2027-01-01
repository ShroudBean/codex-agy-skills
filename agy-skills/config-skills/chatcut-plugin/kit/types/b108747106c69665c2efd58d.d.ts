export declare const SEEDANCE2_FIXED_ASPECT_RATIOS: readonly ["1:1", "3:4", "4:3", "9:16", "16:9", "21:9"];
export declare const SEEDANCE2_FUNCTION_MODES: readonly ["first_frame", "first_last_frames", "omni_reference"];
export declare const SEEDANCE2_MAX_DURATION_SECONDS = 15;
export declare const SEEDANCE2_MODEL_ID = "doubao-seedance-2-0-260128";
export declare const SEEDANCE2_MINI_MODEL_ID = "doubao-seedance-2-0-mini-260615";
export declare const SEEDANCE2_FAST_MODEL_ID = "doubao-seedance-2-0-fast-260128";
export declare const SEEDANCE2_FAST_MAX_DURATION_SECONDS = 15;
export declare const SEEDANCE2_FAST_MIN_DURATION_SECONDS = 4;
export declare const SEEDANCE2_MAX_REFERENCE_AUDIOS = 3;
export declare const SEEDANCE2_MAX_REFERENCE_IMAGES = 9;
export declare const SEEDANCE2_MAX_REFERENCE_VIDEOS = 3;
export declare const SEEDANCE2_MIN_DURATION_SECONDS = 4;
export type Seedance2FixedAspectRatio = (typeof SEEDANCE2_FIXED_ASPECT_RATIOS)[number];
export type Seedance2AspectRatio = Seedance2FixedAspectRatio | "adaptive";
export type Seedance2FunctionMode = (typeof SEEDANCE2_FUNCTION_MODES)[number];
export declare const SEEDANCE_SPEED_TIER_PROMO: {
    readonly endsAt: number;
    readonly fastMultiplier: 0.75;
    readonly miniMultiplier: 0.4;
    readonly startsAt: number;
};
export declare function seedanceSpeedTierPromoMultiplier(tier: "fast" | "mini", now: number): number;
/**
 * Asset id of the last-frame image a Seedance job saves with returnLastFrame.
 * Derived from the job id so the submit receipt, Web finalize and Desktop
 * import name the same asset before it exists.
 */
export declare function deriveSeedanceLastFrameAssetId(jobId: string): string;
export declare const SEEDANCE_CNY_PER_USD = 6.71;
export declare const SEEDANCE_FRAMES_PER_SECOND = 24;
type SeedanceFrameSize = {
    readonly height: number;
    readonly width: number;
};
declare const SEEDANCE2_FRAME_SIZE: {
    readonly "480p": SeedanceFrameSize;
    readonly "720p": SeedanceFrameSize;
    readonly "1080p": SeedanceFrameSize;
    readonly "4k": SeedanceFrameSize;
};
/**
 * The frame Ark renders. A fixed ratio has its own size; an adaptive one
 * follows the source media: 2.0 snaps to the nearest fixed ratio, while 2.5
 * keeps the source's shape at that ratio's pixel count, each side rounded and
 * then made even. Both matched every sampled production source (2026-11).
 * Undefined when Ark's frame cannot be known (an unseen 4K ratio, or an
 * adaptive ratio without source dimensions).
 */
export declare function seedanceFrameSize(input: {
    aspectRatio: string;
    resolution: string;
    seedance25: boolean;
    sourceSize?: {
        height: number;
        width: number;
    };
}): SeedanceFrameSize | undefined;
export type Seedance2PricingTier = "fast" | "mini" | "standard";
export type Seedance2PricedResolution = keyof typeof SEEDANCE2_FRAME_SIZE;
export interface SeedanceTokenRates {
    withoutVideoInput: number;
    withVideoInput: number;
}
export declare const SEEDANCE_UNMEASURED_VIDEO_INPUT_SECONDS = 4;
/**
 * Whole seconds of input video Ark bills: the reference's whole seconds, but
 * never less than two thirds of the output, rounded up. Fitted to 226 of 227
 * fixed-ratio production settlements (2026-11-07..14); the published 5s
 * examples, where 2-4s of input share one price, are the 5s case of it.
 */
export declare function seedanceMinimumBilledVideoInputSeconds(outputDurationSeconds: number): number;
/**
 * Tokens Ark bills for a clip. The output counts its first frame as well (a 4s
 * clip is 97 frames); input video counts whole seconds of frames, at least
 * {@link seedanceMinimumBilledVideoInputSeconds} of them. A fractional output
 * duration lands within one frame of Ark's integer count.
 */
export declare function seedanceBilledTokens(input: {
    height: number;
    outputDurationSeconds: number;
    videoInputDurationSeconds?: number;
    width: number;
}): number;
/**
 * The size of the media an adaptive Seedance frame follows: the first frame,
 * else the last frame, else the first reference video. Sent with the request
 * so a quote can price the frame Ark will render.
 */
export declare function seedanceAdaptiveSourceSize(inputs: {
    firstFrame?: {
        height?: number;
        width?: number;
    } | null;
    lastFrame?: {
        height?: number;
        width?: number;
    } | null;
    refVideos?: ReadonlyArray<{
        height?: number;
        width?: number;
    }>;
}): {
    height: number;
    width: number;
} | undefined;
/**
 * Output frames of an edit, which follows its source clip: the largest 4n+1
 * count within the source's frames at 24fps. Ark bills them twice, as output
 * and, less one frame, as input.
 */
export declare function seedanceEditOutputFrames(sourceSeconds: number): number;
/**
 * The whole tokens Ark bills for a request, from what is known before it is
 * submitted: the same number settlement charges on. An extension continues
 * its source, so its output has no extra first frame.
 */
export declare function seedanceQuoteTokens(input: {
    editSourceSeconds?: number;
    extension?: boolean;
    frame: SeedanceFrameSize;
    outputDurationSeconds: number;
    videoInputDurationSeconds?: number;
}): number;
export declare function getSeedance2PricingTier(model: string | undefined): Seedance2PricingTier | undefined;
/**
 * Preflight price in CNY, the settlement formula applied to the tokens the
 * request will bill: equal to the charge on Ark's reported tokens for the same
 * clip. Ark's published 5s examples omit the extra output frame, so they sit
 * under this by under 1%.
 */
export declare function estimateSeedance2CnyCost(input: {
    outputDurationSeconds: number;
    resolution: string;
    tier: Seedance2PricingTier;
    videoInputDurationSeconds?: number;
}): number;
/** CNY for one more second of output with no video input (24 frames). */
export declare function seedance2OutputCnyPerSecond(input: {
    resolution: string;
    tier: Seedance2PricingTier;
}): number;
export declare function seedance2TokensToUsd(input: {
    hasVideoInput: boolean;
    resolution: string;
    tier: Seedance2PricingTier;
    totalTokens: number;
}): number;
export {};
