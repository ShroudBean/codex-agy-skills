import type { PresentedFrameMetadata } from "./aa86d8588f126c905f360575";
import type { AssetPropertyModel } from "./ce5a8054789e11037f34d275";
import type { PixelCapabilityDeclaration } from "./3bde9eaf4be1bdbd8a0b511b";
import type { ProcessingCapabilityDeclaration, RenderProcessingCapability } from "./1c5f9fb567aa871b48d2e581";
import type { Frame, Microseconds, Milliseconds, FluxError } from "./f7fb899fef59157bfa72fb3e";
export type PlaybackTimingSummary = {
    /** Non-cumulative buckets: <=1,2,4,8,16,33,66,125,250,500,1000ms, then overflow. */
    buckets: number[];
    canceled: number;
    maximumMs: Milliseconds;
    pending: number;
    samples: number;
    slowest: {
        capabilityId?: string;
        frameId?: number;
        itemId?: string;
        pending: boolean;
        sourceContentSha256?: string;
        sourceTimestamp?: Microseconds;
        timestamp?: Microseconds;
    };
    totalMs: Milliseconds;
};
/** Aggregated native output observations; submission is not display scanout. */
export type PlaybackQosWindow = {
    expectedFrameIntervalMs: Milliseconds;
    output: {
        attempts: number;
        audioTransitions?: number;
        backpressurePolls: number;
        durationMs: Milliseconds;
        emptyPolls: number;
        glitchMs: Milliseconds;
        jitterSumMs: Milliseconds;
        lateSkips: number;
        maximumSubmissionGapMs: Milliseconds;
        mountedAudioTransitions?: number;
        peakJitterMs: Milliseconds;
        presentationFailures: number;
        processingDeadlineSkips: number;
        processingMs: Milliseconds;
        processingPendingPolls: number;
        processingWaitMs: Milliseconds;
        samples: number;
        sourceGapFrames: number;
        sourceOverlapFrames: number;
        submissionStallMs: Milliseconds;
        surfaceAttachedPlayingMs?: Milliseconds;
        surfaceSamples?: number;
        systemGlitches: number;
        underrunMs: Milliseconds;
        underruns: number;
    };
    playbackId: number;
    playingMs: Milliseconds;
    sequence: number;
    startingMs: Milliseconds;
    stream: "audio" | "pixel";
    timestamp: Microseconds;
    timing?: {
        audioRenderer?: Partial<Record<"render" | "transitions", PlaybackTimingSummary>>;
        decoder?: Partial<Record<"demux" | "decode", PlaybackTimingSummary>>;
        frameQueues?: Partial<Record<"decoded" | "composed", PlaybackTimingSummary>>;
        pixelRenderer?: Partial<Record<"appearance" | "composition" | "effects" | "processingInputs", PlaybackTimingSummary>>;
        presenter?: Partial<Record<"feedbackInterval" | "submit", PlaybackTimingSummary>>;
        sourceReader?: Partial<Record<"dispatch" | "read", PlaybackTimingSummary>>;
    };
    watermark: number;
    windowMs: Milliseconds;
};
export type PlaybackSessionLoadResult = {
    accepted: true;
    presentationRequestId: number;
} | {
    accepted: false;
    error?: FluxError;
};
export type PlaybackCurrentFrameRefreshResult = {
    ok: true;
    status: "applied" | "deferred" | "no-current-frame";
} | {
    code: "playback-session-not-loaded" | "playback-session-unsupported" | "current-frame-refresh-rejected";
    ok: false;
};
export interface PlaybackSessionState {
    clockAdvancing: boolean;
    clockFrame: number;
    clockPositionFrames: number;
    durationFrames: Frame;
    frameRate: {
        denominator: number;
        numerator: number;
    };
    loaded: boolean;
    playbackRate: number;
    processingPending: boolean;
    rateCommandActive: boolean;
    reason?: string;
    requestedFrame: number;
    resumeAfterScrub: boolean;
    status: "error" | "idle" | "paused" | "playing" | "scrubbing" | "starting";
}
export interface PlaybackAudioLevels {
    inputPeakDbfs: Array<number | null>;
    peakDbfs: Array<number | null>;
    rmsDbfs: Array<number | null>;
}
export interface PlaybackAudioLevelsEvent {
    levels: PlaybackAudioLevels;
    timestamp: Microseconds;
}
export type ObservedAudioControl = "equalizer" | "compressor";
export interface PlaybackAudioControlObservationRequest {
    control: ObservedAudioControl;
    itemId: string;
}
export interface PlaybackAudioControlObservation {
    control: ObservedAudioControl;
    duration: Microseconds;
    input: Pick<PlaybackAudioLevels, "peakDbfs" | "rmsDbfs"> | null;
    itemId: string;
    output: Pick<PlaybackAudioLevels, "peakDbfs" | "rmsDbfs"> | null;
    /** Output's source timeline time; differs for a delayed effect. */
    outputTimestamp: Microseconds | null;
    /** Compressor detector attenuation, signed dB, without make-up gain. */
    reductionDb: number | null;
    sampleRate: number;
    spectrum: {
        binWidthHz: number;
        fftSize: number;
        magnitudesDbfs: number[];
    } | null;
    status: "waiting" | "active" | "unavailable" | "error";
    /** Source timeline time of the measured input window. */
    timestamp: Microseconds | null;
}
export type PlayerFrame = PresentedFrameMetadata;
export type PlayerState = {
    acceptedWatermark: number;
    clockAdvancing: boolean;
    commandSequence: number;
    /** Root timeline frame last confirmed by the display output; zero before the first frame. */
    currentFrame: number;
    duration: Microseconds;
    ended: boolean;
    error: string | null;
    frameRate: {
        denominator: number;
        numerator: number;
    };
    playbackRate: number;
    playing: boolean;
    /** Native media clock used for playback scheduling, independent of displayed frames. */
    position: Microseconds;
    preparing: boolean;
    presentedTimestamp: Microseconds | null;
    presentedWatermark: number;
    rateCommandActive: boolean;
    scrubbing: boolean;
};
export type AssetPlaybackMediaInput = {
    contentSha256?: string;
    duration?: Microseconds;
    height?: number;
    id: string;
    path: string;
    sourceAssetId?: string;
    type: "audio" | "gif" | "image" | "svg" | "video";
    width?: number;
};
export type AssetPlaybackInput = AssetPlaybackMediaInput | {
    capabilities?: ProcessingCapabilityDeclaration<"motion-graphic">[];
    duration?: Microseconds;
    height?: number;
    id: string;
    path: string;
    properties?: AssetPropertyModel[] | null;
    resolvedCapabilities?: RenderProcessingCapability<"motion-graphic">[];
    runtime: "html" | "remotion";
    type: "motion-graphic";
    width?: number;
} | {
    capabilities?: PixelCapabilityDeclaration[];
    id: string;
    path?: string;
    properties?: AssetPropertyModel[] | null;
    resolvedCapabilities?: RenderProcessingCapability<"pixel-effect">[];
    runtime?: {
        kind: "html" | "remotion" | "web";
    };
    type: "pixel-effect" | "pixel-transition";
};
export type AssetPlaybackOptions = {
    /** Other visual media referenced by a Motion Graphic. */
    assets?: (AssetPlaybackMediaInput & {
        type: "gif" | "image" | "svg" | "video";
    })[];
    /** Disables audio execution, including decoding and device output. */
    audioEnabled: boolean;
};
