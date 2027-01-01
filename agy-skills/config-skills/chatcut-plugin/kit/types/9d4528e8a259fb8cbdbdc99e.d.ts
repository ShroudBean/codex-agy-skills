import { type BaseTranscriptionToken, type BaseTranscriptionUtterance, type BaseTranscription, type Microseconds, type StoredMarkerModel, type TimelineZone, type BaseTimelineAssetModel, type TimelineRelation, type JsonValue, type ChatReplyStatus, type ChatReplyUsage, type ProjectFrameRateMode, type ProxyPlaybackMode, type STORED_PROJECT_MODEL_SCHEMA_VERSION, type TranscriptionSpeakerModel, type StoredProjectFolder } from "./5e8c189cd30e67a3ba0eb14d";
import { type MemoryCaptionToken } from "./2d7f1fb36c24f432cea07e75";
import type { CaptionContentTrack } from "./0365aed3eb690064fbb5f811";
import { type MemoryAudioEffectItemModel, type MemoryPixelEffectItemModel } from "./2d7f1fb36c24f432cea07e75";
import { type MemoryTrackModel, type MemoryAudioTransitionItemModel, type MemoryCaptionsItemModel, type MemoryItemModel, type MemoryPixelTransitionItemModel } from "./2d7f1fb36c24f432cea07e75";
import { type MemoryAssetModel } from "./2d7f1fb36c24f432cea07e75";
import type { TranscriptionLanguageSource } from "./dfdcb25345fbf432cad9241f";
export type { TranscriptionLanguageSource };
export type MemoryTranscriptionToken = BaseTranscriptionToken;
export interface MemoryTranscriptionUtterance extends BaseTranscriptionUtterance {
    tokens: MemoryTranscriptionToken[];
}
export interface MemoryTranscription extends BaseTranscription {
    languageConfidence?: number;
    languageSource?: TranscriptionLanguageSource;
    resourcePath?: string;
    utterances: MemoryTranscriptionUtterance[];
}
export interface MemoryTranslationSegment {
    end: Microseconds;
    id: string;
    sourceFingerprint: string;
    sourceText: string;
    sourceTokenIds: string[];
    start: Microseconds;
    text: string;
    tokens: MemoryCaptionToken[];
}
export interface MemoryTranslationAsset {
    assetId: string;
    id: string;
    languageCode: string;
    resourcePath?: string;
    segments: MemoryTranslationSegment[];
}
export type MemoryMarkerModel = StoredMarkerModel;
export type MemoryInteractionMode = "selection" | "trim" | "blade";
export interface MemoryProjectState {
    activeCaptionCardId: string | null;
    activeCaptionTrackId: string | null;
    interactionMode: MemoryInteractionMode;
    isSnappingEnabled: boolean;
    selectedEffectIds: string[];
    selectedGap: {
        duration: Microseconds;
        isVideo: boolean;
        start: Microseconds;
        trackId: string;
        trackIndex: number;
    } | null;
    selectedItemIds: string[];
    selectedTransitionId: string | null;
    timelineHeight: number;
    timelineId: string;
    zone: TimelineZone | null;
}
export type { DisplayRenderingTransform, GamutMapping, OutputColorSpace, TargetDisplay, TimelineColorManagement, TimelineColorSpace, } from "./5e8c189cd30e67a3ba0eb14d";
export interface MemoryTimelineAssetModel extends BaseTimelineAssetModel {
    colorProcessingMode?: "sdr" | "hdr" | "custom";
    /** Only present in the interactive view. */
    editing?: import("./5e8c189cd30e67a3ba0eb14d").EditingState;
    audioEffects: MemoryAudioEffectItemModel[];
    audioTracks: MemoryTrackModel[];
    audioTransitions: MemoryAudioTransitionItemModel[];
    captionSettings?: (Partial<Omit<MemoryCaptionsItemModel, "captionTracks">> & {
        enabled?: boolean;
        autoRefresh?: boolean;
    }) | null;
    captionTracks?: CaptionContentTrack[];
    /** Media Pool bin containing this timeline. Missing legacy data is root. */
    folderId?: string | null;
    hidden: boolean;
    items: Record<string, MemoryItemModel>;
    markers: MemoryMarkerModel[];
    name: string;
    order: number;
    originalAspectRatio: number | null;
    pixelEffects: MemoryPixelEffectItemModel[];
    pixelTransitions: MemoryPixelTransitionItemModel[];
    primaryTrackId?: string;
    projectId: string;
    relations?: TimelineRelation[];
    resourcePath?: string;
    smoothAudioCuts: boolean;
    /** Media Pool order within `folderId`, independent of tab `order`. */
    sortOrder?: number;
    /** Original timeline timecode at frame zero, independent of source media. */
    startTimecodeSeconds?: number;
    type: "timeline";
    videoTracks: MemoryTrackModel[];
}
export interface MemoryChatAttachmentModel {
    category: string;
    id: string;
    name: string;
}
export interface MemoryChatPromptModel {
    attachments?: MemoryChatAttachmentModel[];
    text: string;
}
export type MemoryChatReplyBlockModel = {
    id: string;
    text: string;
    type: "text" | "thinking";
} | {
    id: string;
    input?: JsonValue;
    name: string;
    result?: JsonValue;
    status: "running" | "completed" | "error" | "interrupted";
    toolCallId?: string;
    type: "tool";
};
export interface MemoryChatReplyModel {
    blocks: MemoryChatReplyBlockModel[];
    duration?: Microseconds;
    error?: {
        category?: string;
        details?: JsonValue;
        failureStage?: string;
    };
    model?: string;
    sdkSessionId?: string;
    status: ChatReplyStatus;
    turnCount?: number;
    usage?: ChatReplyUsage;
}
export interface MemoryChatMessageModel {
    prompt: MemoryChatPromptModel;
    reply?: MemoryChatReplyModel;
    requestId: string;
}
export interface MemoryProjectModel {
    /** Host-resolved execution storage; omitted from the Stored format. */
    cacheDirectory?: string;
    assets: Record<string, MemoryAssetModel>;
    description: string | null;
    folders: Record<string, MemoryFolderModel>;
    frameRate: number;
    frameRateMode?: ProjectFrameRateMode;
    name: string;
    nextTranscriptionSpeakerId: number;
    projectId: string;
    /** Local playback preference supplied by the host's project view. */
    proxyPlaybackMode?: ProxyPlaybackMode;
    readOnly: boolean;
    schemaVersion: typeof STORED_PROJECT_MODEL_SCHEMA_VERSION;
    state: MemoryProjectState;
    timelines: Record<string, MemoryTimelineAssetModel>;
    transcriptionAssets: MemoryTranscription[];
    transcriptionSpeakers: TranscriptionSpeakerModel[];
    translationAssets?: MemoryTranslationAsset[];
}
export type MemoryFolderModel = StoredProjectFolder;
//# sourceMappingURL=models.d.ts.map