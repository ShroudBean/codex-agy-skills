import type { JsonValue } from "./f7fb899fef59157bfa72fb3e";
import type { Microseconds, FluxError } from "./f7fb899fef59157bfa72fb3e";
import type { PixelCapabilityDeclaration } from "./3bde9eaf4be1bdbd8a0b511b";
import type { RenderProcessingCapability } from "./1c5f9fb567aa871b48d2e581";
import type { MotionGraphicCodeInput } from "./752845cc47f652e060100ba4";
export type ResourceTaskReceipt = {
    outstandingTasks?: number;
    requestedOutputCount?: number;
    requestId: string;
    taskId: string;
} & ({
    error?: never;
    status: "accepted";
} | {
    error?: never;
    status: "cancelled";
} | {
    error: FluxError;
    status: "failed";
});
export type ThumbnailFrames = {
    assetId: string;
    cacheDirectory: string;
    contentSha256?: string;
    height: number;
    timestamps: Microseconds[];
} & ({
    kind: "gif" | "image" | "video";
    path: string;
} | {
    kind: "svg";
    path: string;
} | (Omit<MotionGraphicCodeInput, "height"> & {
    renderHeight: number;
    resolvedCapabilities?: RenderProcessingCapability<"motion-graphic">[];
}) | {
    capabilities?: PixelCapabilityDeclaration[];
    kind: "pixel-effect";
    path: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
    resolvedCapabilities?: RenderProcessingCapability<"pixel-effect">[];
    runtime?: {
        kind: "web" | "html" | "remotion";
    };
} | {
    kind: "pixel-transition";
    path: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
    runtime?: {
        kind: "web" | "html" | "remotion";
    };
} | {
    kind: "pixel-effect" | "pixel-transition";
    processorAssetId: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
});
export type ThumbnailRequest = ThumbnailFrames & {
    requestId: string;
};
export type WaveformData = {
    peaks: Float32Array;
    sampleRate: number;
    samplesPerPeak: number;
    totalSamples: number;
};
export type WaveformRequest = {
    assetId: string;
    /** Zero-based channel within the decoded stream. Omit for peaks across all channels. */
    audioChannelIndex?: number;
    audioStreamIndex?: number;
    cacheDirectory: string;
    contentSha256?: string;
    requestId: string;
    sourcePath: string;
};
export interface ThumbnailEvent {
    assetId: string;
    error?: FluxError;
    executionDurationMs?: number;
    height?: number;
    kind: "task-failed" | "task-started" | "thumbnail-ready";
    path?: string;
    queueDurationMs?: number;
    requestId: string;
    taskId: string;
    timestamp?: Microseconds;
    width?: number;
}
export interface WaveformEvent {
    assetId: string;
    channels?: number;
    error?: FluxError;
    executionDurationMs?: number;
    kind: "task-failed" | "task-started" | "waveform-ready";
    path?: string;
    peakCount?: number;
    queueDurationMs?: number;
    requestId: string;
    sampleRate?: number;
    samplesPerPeak?: number;
    taskId: string;
}
export type ThumbnailRendererEvent = Omit<ThumbnailEvent, "path"> & {
    resourceId?: string;
};
export type WaveformRendererEvent = Omit<WaveformEvent, "path"> & {
    resourceId?: string;
};
