import type { StoredAssetReference, StoredResourceReference } from "./ce5a8054789e11037f34d275";
import type { Frame, Microseconds, FluxError, Status } from "./f7fb899fef59157bfa72fb3e";
import { STORED_PROJECT_MODEL_SCHEMA_VERSION } from "./4bcab05553e4c69b6e288858";
import type { StoredAudioEffectItemModel, StoredPixelEffectItemModel } from "./ed99598b5ca0106dd4ad97ab";
import type { StoredAudioItemModel, StoredGifItemModel, StoredImageItemModel, StoredMotionGraphicItemModel, StoredSolidItemModel, StoredSvgItemModel, StoredTextItemModel, StoredVideoItemModel } from "./b2ba6d314adee5375c71f352";
import type { StoredAudioTransitionItemModel, StoredPixelTransitionItemModel, StoredTrackModel } from "./ed99598b5ca0106dd4ad97ab";
export interface BaseTranscriptionToken {
    end: Microseconds;
    id: string;
    start: Microseconds;
    text: string;
}
export interface BaseTranscriptionUtterance {
    end: Microseconds;
    id: string;
    speakerId: number | null;
    start: Microseconds;
    text: string;
}
export interface TranscriptionSpeakerModel {
    id: number;
    name: string;
}
export type TranscriptionStatus = Status | "preparing" | "uploading" | "running" | "waiting_retry" | "cancelled";
export interface BaseTranscription {
    assetId: string;
    error?: FluxError;
    languageCode: string | null;
    status?: TranscriptionStatus;
}
export type StoredTranscriptionToken = BaseTranscriptionToken;
export interface StoredTranscriptionUtterance extends BaseTranscriptionUtterance {
    tokens: StoredTranscriptionToken[];
}
export interface StoredTranscription extends BaseTranscription {
    utterances: StoredTranscriptionUtterance[];
}
export interface TranslationSourceBinding {
    segmentId: string;
    text?: string;
    translationAssetId: string;
}
import type { StoredMarkerModel } from "./784a7fed713772d772de40db";
export interface AudioBeat {
    /** One-based position within a three- or four-beat bar. */
    beat: number;
    sourceTimestamp: Microseconds;
}
export interface MediaIdentity {
    /** Absolute project cache directory, resolved by the host for this session. */
    cacheDirectory: string;
    contentSha256: string;
    sourcePath: string;
}
export interface TimelineLoadError {
    code: string;
    error?: import("./f7fb899fef59157bfa72fb3e").FluxError;
    ok: false;
}
export type ProxyPlaybackMode = "disabled" | "prefer-originals" | "prefer-proxies";
/** Process-local reference to one accepted playback model revision. */
export type PlaybackModelReference = {
    id: string;
    projectId: string;
    revision: number;
    type: "playback";
};
/** Electron reads the immutable editor graph through its registered submission. */
export interface MemoryProjectSource {
    readonly assets: Readonly<Record<string, object>>;
    readonly frameRate: number;
    readonly projectId: string;
    readonly revision: number;
    readonly state: {
        readonly timelineId: string;
    };
    readonly timelines: Readonly<Record<string, object>>;
}
export type TimelineZone = {
    /** Frame ranges include startFrame and exclude endFrame. */
    endFrame: Frame;
    startFrame: Frame;
};
import type { BaseTimelineAssetModel, TimelineRelation } from "./79a0a95c1529864d655ac4ee";
export type ProjectFrameRateMode = "auto" | "manual";
export interface StoredTimelineAssetModel extends BaseTimelineAssetModel {
    audioEffectItems: StoredAudioEffectItemModel[];
    audioItems: StoredAudioItemModel[];
    audioTransitionItems: StoredAudioTransitionItemModel[];
    captionSettings?: import("./79a0a95c1529864d655ac4ee").StoredCaptionSettings;
    captionTracks?: import("./b8404e31968be95231ecf9dd").StoredCaptionTracks;
    durationFrames: Frame;
    gifItems: StoredGifItemModel[];
    hidden?: boolean;
    imageItems: StoredImageItemModel[];
    markers: StoredMarkerModel[];
    motionGraphicItems: StoredMotionGraphicItemModel[];
    name: string;
    originalAspectRatio?: number | null;
    pixelEffectItems: StoredPixelEffectItemModel[];
    pixelTransitionItems: StoredPixelTransitionItemModel[];
    primaryTrackId?: string;
    relations?: TimelineRelation[];
    smoothAudioCuts?: boolean;
    solidItems: StoredSolidItemModel[];
    svgItems: StoredSvgItemModel[];
    textItems: StoredTextItemModel[];
    tracks: StoredTrackModel[];
    videoItems: StoredVideoItemModel[];
}
export type StoredProjectModelWriteErrorCode = "invalid-project" | "project-recovery-failed" | "project-write-failed" | "resource-write-failed";
export type ProjectFileErrorReference = Readonly<{
    reference: number;
}>;
export type ProjectFileError = Readonly<{
    cause?: ProjectFileError | ProjectFileErrorReference;
    code?: string;
    destination?: string;
    errno?: number;
    errors?: readonly (ProjectFileError | ProjectFileErrorReference)[];
    message: string;
    name: string;
    path?: string;
    referenceId?: number;
    stack?: string;
    syscall?: string;
}>;
export type PublicationPathState = {
    kind: "directory" | "file" | "missing" | "other" | "symlink";
} | {
    error: ProjectFileError;
    kind: "unavailable";
};
export type ProjectFileOpenProcessesObservation = Readonly<{
    capturedAtMs: number;
    durationMs: number;
    error?: ProjectFileError;
    paths?: readonly Readonly<{
        error?: ProjectFileError;
        fileId?: string;
        path: string;
        processCount?: number;
        processes?: readonly Readonly<{
            createdAtFileTime?: string;
            error?: ProjectFileError;
            executableName?: string;
            processId: number;
        }>[];
        truncated?: boolean;
        volumeSerial?: string;
    }>[];
    reportingProcessId: number;
}>;
export type StoredProjectSaveError = Readonly<{
    error: ProjectFileError;
    publication?: Readonly<{
        destination: PublicationPathState;
        destinationPath: string;
        openProcesses?: ProjectFileOpenProcessesObservation;
        source: PublicationPathState;
        sourcePath: string;
    }>;
    stage: "access-project" | "validate-project" | "serialize-resource" | "write-resource" | "prepare-recovery-record" | "publish-recovery-record" | "publish-files" | "commit" | "rollback";
}>;
/** Exact serialized contents acknowledged by a save; null records a deletion. */
export type StoredProjectFileWrites = Readonly<Record<string, string | Uint8Array | null>>;
export type StoredProjectModelWriteResult = {
    ok: true;
} | {
    code: StoredProjectModelWriteErrorCode;
    message: string;
    ok: false;
    path?: string;
    rollbackError?: StoredProjectSaveError;
    saveError?: StoredProjectSaveError;
};
export type StoredProjectModelLoadErrorCode = "invalid-project" | "invalid-resource" | "project-not-found" | "project-read-failed" | "resource-read-failed" | "unsupported-project-version";
export type StoredProjectFileRecords = Readonly<Record<string, {
    bytes?: Uint8Array;
    text: string;
    version: string;
}>>;
export type TimelineUpdateResult = {
    acceptedWatermark: number;
    ok: true;
    /** Null when this update completes without producing a Viewer frame. */
    presentationWatermark: number | null;
    /** The canonical Project advanced before this preview could execute. */
    superseded?: true;
} | TimelineLoadError;
export interface StoredProjectModel {
    audioAssets: StoredResourceReference[];
    audioEffectAssets: StoredAssetReference[];
    audioTransitionAssets: StoredAssetReference[];
    captionsAssets: StoredAssetReference[];
    description: string | null;
    fileAssets: StoredResourceReference[];
    folders: StoredProjectFolder[];
    frameRate?: number;
    frameRateMode?: ProjectFrameRateMode;
    gifAssets: StoredResourceReference[];
    imageAssets: StoredResourceReference[];
    lutAssets: StoredResourceReference[];
    motionGraphicAssets: StoredResourceReference[];
    name: string;
    nextTranscriptionSpeakerId?: number;
    pixelEffectAssets: StoredAssetReference[];
    pixelTransitionAssets: StoredAssetReference[];
    projectId: string;
    readOnly: boolean;
    schemaVersion: typeof STORED_PROJECT_MODEL_SCHEMA_VERSION;
    svgAssets: StoredResourceReference[];
    timelines: StoredResourceReference[];
    transcriptionAssets: {
        resourcePath: string;
        statKey?: string;
    }[];
    transcriptionSpeakers?: TranscriptionSpeakerModel[];
    translationAssets?: StoredResourceReference[];
    videoAssets: StoredResourceReference[];
}
export interface StoredProjectFolder {
    folderId: string | null;
    id: string;
    name: string;
    sortOrder: number;
}
