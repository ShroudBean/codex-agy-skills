import type { ChatHiddenContextMessage } from "./ba9cceb6723219f805c7d091";
import { type ChatReference } from "./288ef0e5658f7404152efcee";
import type { KlingVideoMode } from "./90406a7c2db89b6b60648a69";
import type { Seedance25OutputFormat } from "./4df59d9be13470a47908967d";
import { type AnyVideoGenerationSubmitParams, type KlingVideoGenerationSubmitParams, type VideoGenerationAssetRole, type VideoGenerationAssetSpec, type VideoGenerationAspectRatio, type VideoGenerationModel, type VideoGenerationRequestPlan, type VideoGenerationSubmitParams, type VideoGenerationTaskMode } from "./a13c44683160aa4d49305724";
export type ReferenceMediaType = "audio" | "image" | "video";
export type VideoAspectRatio = VideoGenerationAspectRatio;
export type VideoReferenceMode = "frames" | "references";
export type VideoGenerationScenarioId = "video-gen";
export type VideoGenerationSource = "editor" | "homepage";
export type VideoGenerationAssistantStatus = "failed" | "preparing" | "started";
export type VideoGenerationUserDeliveryStatus = "failed" | "preparing" | "sent";
export type VideoGenerationPreparedAssetRole = VideoGenerationAssetRole;
export interface VideoGenerationAssistantMessageMetadata extends Record<string, unknown> {
    draftId: string;
    jobId?: string;
    kind: "system";
    scenarioId: VideoGenerationScenarioId;
    source: VideoGenerationSource;
    status: VideoGenerationAssistantStatus;
}
export interface VideoGenerationIntentContextMetadata extends Record<string, unknown> {
    aspectRatio: VideoAspectRatio;
    assistantMessageId?: null | string;
    draftId: string;
    duration: number;
    jobId?: string;
    klingMode?: KlingVideoMode;
    model: VideoGenerationModel;
    outputFormat?: Seedance25OutputFormat;
    prompt: string;
    referenceCount: number;
    referenceMode: VideoReferenceMode;
    scenarioId: VideoGenerationScenarioId;
    source: VideoGenerationSource;
    status: VideoGenerationAssistantStatus;
    taskMode?: VideoGenerationTaskMode;
    userMessageId?: null | string;
}
export interface VideoGenerationPreparedAsset {
    assetId: string;
    duration?: number;
    filename: string;
    mediaType: ReferenceMediaType;
    mimeType: string;
    remoteUrl: string;
    role: VideoGenerationPreparedAssetRole;
    size: number;
}
export interface VideoGenerationPreparedAssetsContextMetadata extends Record<string, unknown> {
    assets: VideoGenerationPreparedAsset[];
    draftId: string;
    jobId?: string;
    scenarioId: VideoGenerationScenarioId;
    source: VideoGenerationSource;
    status: "failed" | "prepared" | "started";
    submitParams: AnyVideoGenerationSubmitParams;
}
export interface VideoGenerationUserMessageMetadata<TLocalReference = unknown> extends Record<string, unknown> {
    deliveryStatus: VideoGenerationUserDeliveryStatus;
    draftId: string;
    jobId?: string;
    localReferences: TLocalReference[];
    references: ChatReference[];
    scenarioId: VideoGenerationScenarioId;
    source: VideoGenerationSource;
}
export interface PreparedVideoGenerationRequest {
    preparedAssets: VideoGenerationPreparedAsset[];
    submitParams: AnyVideoGenerationSubmitParams;
}
export interface VideoGenerationLocalFileMeta {
    name: string;
    size: number;
    type: string;
}
export type VideoGenerationLocalReferenceCategory = Extract<ChatReference["category"], "audio" | "file" | "gif" | "image" | "svg" | "video">;
export interface VideoGenerationLocalReference {
    category: VideoGenerationLocalReferenceCategory;
    displayName: string;
    id: string;
    metadata: {
        filename: string;
        fileSize: number;
        mimeType: string;
    };
    type: "local";
}
export declare const VIDEO_GENERATION_SUBMIT_SOURCE: {
    readonly client: "editor";
    readonly entrypoint: "editor/video-mode";
};
export declare function buildPreparedAssetsHiddenContext(preparedRequest: PreparedVideoGenerationRequest, options: {
    draftId: string;
    source: VideoGenerationSource;
}): ChatHiddenContextMessage & {
    metadata: VideoGenerationPreparedAssetsContextMetadata;
};
export declare function buildVideoGenIntentHiddenContext<TAsset>(plan: VideoGenerationRequestPlan<TAsset>, options: {
    draftId: string;
    duration?: number;
    requestText: string;
    source: VideoGenerationSource;
}): ChatHiddenContextMessage & {
    metadata: VideoGenerationIntentContextMetadata;
};
export declare function buildPreparedVideoMessageChatReferences(preparedAssets: VideoGenerationPreparedAsset[]): ChatReference[];
export declare function buildVideoAssistantMessageMetadata({ draftId, jobId, source, status, }: {
    draftId: string;
    jobId?: string;
    source: VideoGenerationSource;
    status: VideoGenerationAssistantStatus;
}): VideoGenerationAssistantMessageMetadata;
export declare function buildVideoMessageLocalReferences<TFile extends VideoGenerationLocalFileMeta>(assetSpecs: readonly VideoGenerationAssetSpec<TFile>[], omniSource?: {
    assetId: string;
    file: VideoGenerationLocalFileMeta;
    name: string;
} | null): VideoGenerationLocalReference[];
export declare function buildVideoRequestMessageText<TAsset>(plan: Pick<VideoGenerationRequestPlan<TAsset>, "prompt">, fallback: string): string;
export declare function buildVideoUserMessageMetadata<TLocalReference = unknown>({ chatReferences, draftId, jobId, localReferences, source, status, }: {
    chatReferences?: ChatReference[];
    draftId: string;
    jobId?: string;
    localReferences?: TLocalReference[];
    source: VideoGenerationSource;
    status: VideoGenerationUserDeliveryStatus;
}): VideoGenerationUserMessageMetadata<TLocalReference>;
export declare function truncateVideoJobName(prompt: string, model: VideoGenerationModel): string;
export type { AnyVideoGenerationSubmitParams, KlingVideoGenerationSubmitParams, VideoGenerationSubmitParams, };
