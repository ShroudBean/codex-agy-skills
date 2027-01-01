import { type PixVerseAspectRatio, type PixVerseResolution } from "./38cd3a34070c74555e41d754";
import type { Kling45PreviewAspectRatio, Kling45PreviewResolution } from "./45221d389944470db3fac916";
import type { Kling4AspectRatio, Kling4MiddleFrame, Kling4MiddleFramesIssue, Kling4Resolution, KlingFixedAspectRatio, KlingVideoMode } from "./90406a7c2db89b6b60648a69";
import type { HappyWanReferenceTaskType, HappyWanResolution } from "./39eba3352ba785ea89f72a57";
import type { Magi2AspectRatio, Magi2Resolution } from "./1823514eb8d73045b1ded14d";
import type { MiniMaxH3MaxResolution, MiniMaxH3Resolution } from "./5ea75a5eb1bff62b967fd683";
import type { OmniFixedAspectRatio, OmniResolution } from "./aab2f3b564df3ed210f295cf";
import type { Seedance2AspectRatio, Seedance2FixedAspectRatio, Seedance2FunctionMode } from "./b108747106c69665c2efd58d";
import type { Seedance25OutputFormat } from "./4df59d9be13470a47908967d";
export { formatLastFrameReceipt, formatVideoDraftReceiptNote, getSeedanceDraftArgsError, isSeedanceDraft, isVideoDraft, normalizeVideoGenerationPrompt, type SeedanceDraftArgs, } from "./247c6a1f4f8b81f361d097c1";
import { SUPPORTED_VIDEO_GENERATION_MODELS, VIDEO_GENERATION_MODELS, type VideoGenerationModel } from "./54a44096bff65d171d507721";
import { isSeedanceModel } from "./4df59d9be13470a47908967d";
export declare const SEEDANCE2_RESOLUTIONS: readonly ["480p", "720p", "1080p", "4k"];
export declare const SEEDANCE2_MINI_RESOLUTIONS: readonly ["480p", "720p"];
export declare const DEFAULT_VIDEO_RESOLUTION: "720p";
export type VideoGenerationAspectRatio = Seedance2FixedAspectRatio | PixVerseAspectRatio;
export type VideoGenerationResolution = PixVerseResolution | (typeof SEEDANCE2_RESOLUTIONS)[number] | MiniMaxH3MaxResolution | MiniMaxH3Resolution | OmniResolution;
export declare function getResolutionsForModel(model: VideoGenerationModel): readonly VideoGenerationResolution[];
/** One resolution rule for every surface, so Desktop cannot submit what Web rejects. */
export declare function getSeedanceResolutionError(model: VideoGenerationModel, resolution: string): string | undefined;
export { isSeedanceModel, SUPPORTED_VIDEO_GENERATION_MODELS, VIDEO_GENERATION_MODELS, type VideoGenerationModel, };
export declare function isKlingModel(model: VideoGenerationModel): boolean;
export type VideoGenerationAssetRole = "first_frame" | "last_frame" | "middle_frame" | "reference_audio" | "reference_image" | "reference_video";
export type VideoGenerationFunctionMode = Seedance2FunctionMode;
export type VideoGenerationInputMode = "first_frame" | "first_last_frames" | "last_frame" | "references" | "text";
export type VideoGenerationMediaType = "audio" | "image" | "video";
export type VideoGenerationReferenceMode = "frames" | "references";
export type VideoGenerationTaskMode = "edit" | "extend" | "generate";
export interface VideoGenerationAssetSpec<TAsset> {
    asset: TAsset;
    /** Middle frames only: when the clip shows this image. */
    atSeconds?: number;
    duration?: number;
    mediaType: VideoGenerationMediaType;
    role: VideoGenerationAssetRole;
}
export interface OmniSourceVideoInput {
    assetId?: string;
    durationSeconds?: number;
    remoteUrl: string;
}
export interface VideoGenerationRequestInput<TAsset> {
    aspectRatio: VideoGenerationAspectRatio;
    duration: number;
    firstFrame: null | TAsset;
    /** Kling 4.0 at 1080p or 4K only. */
    hdr?: boolean;
    klingMode?: KlingVideoMode;
    lastFrame: null | TAsset;
    middleFrames?: ReadonlyArray<{
        asset: TAsset;
        atSeconds: number;
    }>;
    model?: VideoGenerationModel;
    omniSourceVideo?: null | OmniSourceVideoInput;
    outputFormat?: Seedance25OutputFormat;
    prompt: string;
    referenceFiles: Array<{
        asset: TAsset;
        duration?: number;
        mediaType: VideoGenerationMediaType;
    }>;
    referenceMode: VideoGenerationReferenceMode;
    resolution?: VideoGenerationResolution;
    taskMode?: VideoGenerationTaskMode;
}
export interface VideoGenerationRequestMetrics {
    activeAssetCount: number;
    hasFirstFrame: boolean;
    hasLastFrame: boolean;
    middleFrameCount: number;
    referenceAudioCount: number;
    referenceCount: number;
    referenceImageCount: number;
    referenceVideoCount: number;
}
export interface VideoGenerationRequestPlan<TAsset> {
    aspectRatio: VideoGenerationAspectRatio;
    assetSpecs: VideoGenerationAssetSpec<TAsset>[];
    duration: number;
    functionMode: VideoGenerationFunctionMode;
    hdr?: true;
    inputMode: VideoGenerationInputMode;
    klingMode: KlingVideoMode;
    metrics: VideoGenerationRequestMetrics;
    model: VideoGenerationModel;
    omniSourceVideo?: OmniSourceVideoInput;
    outputFormat?: Seedance25OutputFormat;
    prompt: string;
    referenceMode: VideoGenerationReferenceMode;
    resolution: VideoGenerationResolution;
    taskMode: VideoGenerationTaskMode;
    usesAdaptiveAspectRatio: boolean;
}
export interface Kling45PreviewVideoGenerationSubmitParams {
    aspectRatio: Kling45PreviewAspectRatio;
    draft?: true;
    duration: number;
    image?: string;
    imageTail?: string;
    prompt: string;
    resolution: Kling45PreviewResolution;
}
export interface Kling4VideoGenerationSubmitParams {
    aspectRatio: Kling4AspectRatio;
    duration: number;
    hdr?: true;
    image?: string;
    imageTail?: string;
    middleFrames?: Kling4MiddleFrame[];
    prompt: string;
    referenceImages?: string[];
    referenceVideoDurations?: number[];
    referenceVideos?: string[];
    resolution: Kling4Resolution;
}
export interface KlingVideoGenerationSubmitParams {
    aspectRatio: KlingFixedAspectRatio;
    duration: number;
    image?: string;
    imageTail?: string;
    mode: KlingVideoMode;
    prompt: string;
    referenceImages?: string[];
}
export interface OmniVideoGenerationSubmitParams {
    aspectRatio: OmniFixedAspectRatio;
    duration: number;
    image?: string;
    imageTail?: string;
    prompt: string;
    referenceImages?: string[];
    resolution: VideoGenerationResolution;
    task: "generate";
}
export interface OmniEditSubmitParams {
    duration?: number;
    prompt: string;
    sourceAssetId?: string;
    sourceVideoUrl: string;
    sourceDuration?: number;
    resolution: VideoGenerationResolution;
    task: "edit" | "extend";
}
export interface MiniMaxH3VideoGenerationSubmitParams {
    aspectRatio: Seedance2AspectRatio;
    duration: number;
    image?: string;
    imageTail?: string;
    prompt: string;
    referenceAudioDurations?: number[];
    referenceAudios?: string[];
    referenceImages?: string[];
    referenceVideoDurations?: number[];
    referenceVideos?: string[];
    resolution: MiniMaxH3MaxResolution | MiniMaxH3Resolution;
}
export interface HappyWanVideoGenerationSubmitParams {
    aspectRatio: Seedance2AspectRatio;
    /** With duration -1: the seconds the quote holds before the provider reports usage. */
    billingDuration?: number;
    /** -1 matches the source clip (edit) or lets the model pick 2-45s. */
    duration: number;
    image?: string;
    imageTail?: string;
    prompt: string;
    referenceAudioDurations?: number[];
    referenceAudios?: string[];
    referenceImages?: string[];
    referenceVideoDurations?: number[];
    referenceVideos?: string[];
    referenceTaskType: HappyWanReferenceTaskType;
    resolution: HappyWanResolution;
}
export interface Magi2VideoGenerationSubmitParams {
    aspectRatio: Magi2AspectRatio;
    duration: number;
    image?: string;
    imageTail?: string;
    prompt: string;
    referenceAudioDurations?: number[];
    referenceAudios?: string[];
    referenceImages?: string[];
    referenceVideoDurations?: number[];
    referenceVideos?: string[];
    resolution: Magi2Resolution;
}
export type PixVerseVideoGenerationSubmitParams = Omit<Magi2VideoGenerationSubmitParams, "imageTail" | "aspectRatio" | "resolution"> & {
    aspectRatio?: PixVerseAspectRatio;
    resolution: PixVerseResolution;
};
export type AnyVideoGenerationSubmitParams = PixVerseVideoGenerationSubmitParams | HappyWanVideoGenerationSubmitParams | Kling45PreviewVideoGenerationSubmitParams | Kling4VideoGenerationSubmitParams | KlingVideoGenerationSubmitParams | Magi2VideoGenerationSubmitParams | MiniMaxH3VideoGenerationSubmitParams | OmniEditSubmitParams | OmniVideoGenerationSubmitParams | VideoGenerationSubmitParams;
export interface VideoGenerationSubmitParams {
    aspectRatio: Seedance2AspectRatio;
    billingDuration?: number;
    duration: number;
    functionMode: VideoGenerationFunctionMode;
    image?: string;
    imageTail?: string;
    outputFormat?: Seedance25OutputFormat;
    prompt: string;
    referenceAudios?: string[];
    referenceImages?: string[];
    referenceVideoDurations?: number[];
    referenceVideos?: string[];
    resolution: VideoGenerationResolution;
}
export type VideoPromptLengthIssue = {
    code: "kling4_weighted_limit";
    maxEnglishCharacters: number;
    maxNonEnglishCharacters: number;
    model: VideoGenerationModel;
} | {
    code: "max_characters";
    length: number;
    maxCharacters: number;
    model: VideoGenerationModel;
};
/**
 * Shared prompt-length check for every video-generation surface (Desktop, Web,
 * and MCP tools), matching backend provider normalization so over-limit prompts
 * are caught before quoting or uploading reference media.
 */
export declare function getVideoPromptLengthIssue(input: {
    durationSeconds?: number;
    hasFirstFrame?: boolean;
    hasLastFrame?: boolean;
    middleFrames?: readonly {
        atSeconds: number;
    }[];
    model: VideoGenerationModel;
    prompt: string;
    taskMode?: VideoGenerationTaskMode;
}): VideoPromptLengthIssue | undefined;
export declare function formatVideoPromptLengthError(issue: VideoPromptLengthIssue): string;
export type VideoGenerationRequestPlanErrorCode = "AUDIO_REQUIRES_VISUAL" | "EMPTY_REQUEST" | "INVALID_ASPECT_RATIO" | "INVALID_DURATION" | "INVALID_HDR" | "INVALID_KLING_MODE" | "INVALID_MODEL" | "INVALID_OUTPUT_FORMAT" | "INVALID_PROMPT" | "INVALID_REFERENCE_FILES" | "INVALID_REFERENCE_MEDIA_TYPE" | "INVALID_REFERENCE_MODE" | "INVALID_RESOLUTION" | "INVALID_TASK_MODE" | "KLING_REJECTS_AUDIO_REFERENCES" | "KLING_REJECTS_VIDEO_REFERENCES" | "KLING_TOO_MANY_IMAGE_INPUTS" | "OMNI_INVALID_SOURCE" | "OMNI_REJECTS_FRAME_WITH_REFERENCES" | "OMNI_REJECTS_REFERENCES" | "OMNI_SOURCE_TOO_LONG" | "OMNI_SOURCE_WITH_FRAMES" | "LAST_FRAME_REQUIRES_FIRST_FRAME" | "MIDDLE_FRAMES_INVALID" | "PREPARED_ASSET_MISMATCH" | "PROMPT_TOO_LONG" | "TOO_MANY_AUDIO_REFERENCES" | "TOO_MANY_REFERENCE_FILES" | "TOO_MANY_IMAGE_REFERENCES" | "TOO_MANY_VIDEO_REFERENCES" | "VIDEO_TASK_REQUIRES_PROMPT" | "VIDEO_TASK_REQUIRES_VIDEO" | "VIDEO_TASK_SOURCE_DURATION";
export declare class VideoGenerationRequestPlanError extends Error {
    readonly code: VideoGenerationRequestPlanErrorCode;
    readonly middleFramesIssue?: Kling4MiddleFramesIssue | undefined;
    readonly promptLengthIssue?: VideoPromptLengthIssue | undefined;
    constructor(code: VideoGenerationRequestPlanErrorCode, middleFramesIssue?: Kling4MiddleFramesIssue | undefined, promptLengthIssue?: VideoPromptLengthIssue | undefined);
}
export declare function createVideoGenerationRequestPlan<TAsset>(input: VideoGenerationRequestInput<TAsset>): VideoGenerationRequestPlan<TAsset>;
export declare function buildVideoGenerationSubmitParams<TAsset>(plan: VideoGenerationRequestPlan<TAsset>, preparedAssets: ReadonlyArray<{
    remoteUrl: string;
    role: VideoGenerationAssetRole;
}>): AnyVideoGenerationSubmitParams;
export declare function validateOmniSourceVideo(source: null | OmniSourceVideoInput | undefined): OmniSourceVideoInput | undefined;
/** HappyWan edits can also take reference images and audio beside the source. */
export declare function editTakesReferenceMedia(model: string): boolean;
/**
 * Agents and users can declare a Seedance 2.5 or 2.6 edit or extension directly in
 * the prompt ("Edit the video: ..." / "Edit @Video1 ..." / "Extend the video:
 * ..." / "Extend @Video1 ...") without also passing `taskMode`. Ark treats
 * those prompts as edit/extend tasks and requires `ratio: "adaptive"` (and
 * `duration: -1` for single-video edits).
 */
export declare function inferSeedance25PromptTaskMode(input: {
    model: unknown;
    prompt?: string;
    referenceVideoCount: number;
}): "edit" | "extend" | undefined;
export declare function formatVideoTaskPrompt(taskMode: VideoGenerationTaskMode, prompt: string): string;
export declare const DURATION_BOUNDS_BY_MODEL: Readonly<Record<VideoGenerationModel, {
    readonly max: number;
    readonly min: number;
}>>;
export { describeVideoFrameRatioMismatch, getVideoFrameRatioMismatchIssue, isVideoFrameLockedAspectRoute, } from "./59b2967edb4a22976f9c2361";
