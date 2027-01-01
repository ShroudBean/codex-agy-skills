import type { rec709DisplayColorSpaces, sdrDisplayColorSpaces } from "./9f64da4ae124abc59a9247f6";
import type { ColorMeasurement, ColorMeasurementOptions } from "./0f7f31b7234bfa444bd5326a";
import type { MaskPreview } from "./6e83a9a52b20717af04859b7";
import type { MemoryProjectSource } from "./7f4b42b3a4741c9d53102b4c";
import type { ProcessingOperationEvent } from "./5479597a404f1c89672bf650";
import type { ScopedTaskCommand } from "./f223c3a6a13e216ceb9015f7";
import type { FluxError, Frame, Microseconds } from "./f7fb899fef59157bfa72fb3e";
/**
 * Whether a native export session ran. Failure detail belongs in error.code;
 * the native side maps its internal ExportSessionStatus to this outcome.
 */
export type ExportSessionStatus = "completed" | "failed" | "not_started";
export type PngBitDepth = 8 | 16;
export type PngDeliveredColorSpace = (typeof sdrDisplayColorSpaces)[number] | "rec2100_hlg" | "rec2100_pq";
type PngColorOptions = {
    bitDepth?: PngBitDepth;
    colorSpace?: SdrVideoColorSpace;
    contentLightLevel?: never;
    masteringDisplay?: never;
} | ({
    bitDepth?: 16;
    colorSpace: "rec2100_pq";
} & PqMetadataOptions) | {
    bitDepth?: 16;
    colorSpace: "rec2100_hlg";
    contentLightLevel?: never;
    masteringDisplay?: never;
};
type DeliveredPngFormatResult = {
    bitDepth: PngBitDepth;
    colorSpace: (typeof sdrDisplayColorSpaces)[number];
    hasAlpha: boolean;
} | {
    bitDepth: 16;
    colorSpace: "rec2100_hlg" | "rec2100_pq";
    hasAlpha: boolean;
};
export type FrameSequenceExportOptions = {
    alpha?: boolean;
    outputDir: string;
} & PngColorOptions;
export type FrameSequenceExportResult = ({
    durationFrames?: number;
    exportedFrames: number;
    frameRate?: {
        denominator: number;
        numerator: number;
    };
    ok: true;
    outputDir: string;
    outputType: "png_sequence";
    queuedFrames: number;
    status: ExportSessionStatus;
    timedOut: boolean;
} & DeliveredPngFormatResult) | {
    bitDepth?: PngBitDepth;
    colorSpace?: PngDeliveredColorSpace;
    durationFrames?: number;
    error: FluxError;
    exportedFrames: number;
    frameRate?: {
        denominator: number;
        numerator: number;
    };
    hasAlpha?: boolean;
    ok: false;
    outputDir?: string;
    outputType: "png_sequence";
    queuedFrames: number;
    status?: ExportSessionStatus;
    timedOut: boolean;
};
export type FrameCaptureOptions = {
    alpha?: boolean;
    filePrefix?: string;
    frames: number[];
    /** Transient mask preview overlay for capture only; never persisted or exported. */
    maskPreview?: MaskPreview;
    /** Measure the project output before converting to the capture PNG. */
    measureColor?: ColorMeasurementOptions;
    outputDir: string;
} & PngColorOptions;
export type ColorSampleOptions = {
    frame: number;
    /** Normalized composition coordinates, excluding Viewer padding. */
    point: {
        x: number;
        y: number;
    };
    target: {
        correctionId: string;
        id: string;
        kind: "hsl-mixer-input";
    } | {
        id: string;
        kind: "item-mask-input";
    } | {
        correctionId: string;
        id: string;
        kind: "correction-input";
    } | {
        id: string;
        kind: "effect-input";
    };
};
export type ColorSampleResult = {
    ok: true;
    /** Straight extended sRGB at the requested input. */
    rgba: [number, number, number, number];
} | {
    error: FluxError;
    ok: false;
};
export type CapturedFrame = {
    colorMeasurement?: ColorMeasurement;
    frame: number;
    path: string;
    timestamp: Microseconds;
};
export type FrameCaptureResult = ({
    capturedFrames: number;
    durationFrames: Frame;
    frameRate: {
        denominator: number;
        numerator: number;
    };
    frames: CapturedFrame[];
    ok: true;
    outputDir: string;
    outputType: "png_frames";
    revision: number;
    status: CaptureStatus;
    timedOut: boolean;
} & DeliveredPngFormatResult) | {
    bitDepth?: PngBitDepth;
    capturedFrames: number;
    colorSpace?: PngDeliveredColorSpace;
    durationFrames?: number;
    error: FluxError;
    frameRate?: {
        denominator: number;
        numerator: number;
    };
    frames: CapturedFrame[];
    hasAlpha?: boolean;
    ok: false;
    outputDir: string;
    outputType: "png_frames";
    revision?: number;
    status: CaptureStatus;
    timedOut: boolean;
};
export type VideoBitrateMode = "lower" | "recommended" | "higher" | "custom";
export type AudioBitDepth = 16 | 24;
export type VideoContainer = "mp4" | "mov";
type Rec709VideoColorSpace = "bt709" | (typeof rec709DisplayColorSpaces)[number];
type SdrVideoColorSpace = "bt709" | (typeof sdrDisplayColorSpaces)[number];
type VideoColorSpace = SdrVideoColorSpace | "rec2100_hlg" | "rec2100_pq";
export type ContentLightLevel = {
    maxCLL: number;
    maxFALL: number;
};
export type MasteringDisplayColorVolume = {
    /** Black and peak luminance in cd/m² on the mastering display. */
    minimumLuminance: number;
    peakLuminance: number;
    primaries: "rec709" | "p3" | "rec2020";
    whitePoint: "d65" | "d60";
};
type PqMetadataOptions = {
    /** Verified PQ master levels in whole cd/m². Omit to measure the timeline. */
    contentLightLevel?: ContentLightLevel;
    /** Only for Rec.2100 PQ delivery. */
    masteringDisplay?: MasteringDisplayColorVolume;
};
type ExtendedColorStreamOptions = ({
    colorSpace?: "rec2100_pq";
} & PqMetadataOptions) | {
    colorSpace?: VideoColorSpace;
    contentLightLevel?: never;
    masteringDisplay?: never;
};
export type VideoStreamOptions = {
    alpha?: false;
    codec: "h264";
    colorSpace?: Rec709VideoColorSpace;
    pixelFormat?: "yuv420p";
    profile?: "high";
} | ({
    alpha?: false;
    codec: "hevc";
    pixelFormat?: "yuv420p10le";
    profile?: "main10";
} & ExtendedColorStreamOptions) | ({
    codec: "prores";
} & ExtendedColorStreamOptions & (({
    profile?: "4444";
} & ({
    alpha?: true;
    pixelFormat?: "yuva444p10le";
} | {
    alpha: false;
    pixelFormat?: "yuv444p10le";
} | {
    alpha?: false;
    pixelFormat: "yuv444p10le";
})) | {
    alpha?: false;
    pixelFormat?: "yuv422p10le";
    profile: "422_hq" | "422";
}));
type NonProResVideoStreamOptions = Exclude<VideoStreamOptions, {
    codec: "prores";
}>;
type VideoExportAudioStreams = {
    audio: null;
    audioChannels?: never;
} | {
    audio: {
        codec: "aac" | "pcm_s16le" | "pcm_s24le";
    };
    audioChannels?: 1 | 2;
} | {
    audio: {
        codec: "pcm_s16le" | "pcm_s24le";
    };
    /** Discrete channels in source order, without a speaker layout. */
    audioChannels: 3 | 4 | 5 | 6 | 7 | 8;
    container: "mov";
};
export type VideoExportStreams = ({
    container: "mp4";
    video: NonProResVideoStreamOptions;
} | {
    container: "mov";
    video: VideoStreamOptions;
}) & VideoExportAudioStreams;
type VideoExportBaseOptions = {
    /** Allow exporting offline video clips from their proxy when explicitly confirmed. */
    allowProxyFallback?: boolean;
    endFrameExclusive?: number;
    height?: number;
    outputFile: string;
    startFrame?: number;
    width?: number;
};
type DefaultBitrateExportOptions = {
    videoBitrate?: never;
    videoBitrateMode?: "recommended";
};
type ConfiguredBitrateExportOptions = {
    /** Target bits per second, required only for custom mode (100,000–1,000,000,000). */
    videoBitrate: number;
    videoBitrateMode: "custom";
} | {
    videoBitrate?: never;
    videoBitrateMode: Exclude<VideoBitrateMode, "custom" | "recommended">;
};
export type VideoExportOptions = VideoExportBaseOptions & VideoExportAudioStreams & (({
    container: "mp4";
    video: NonProResVideoStreamOptions;
} & (DefaultBitrateExportOptions | ConfiguredBitrateExportOptions)) | ({
    container: "mov";
    video: VideoStreamOptions;
} & DefaultBitrateExportOptions) | ({
    container: "mov";
    video: NonProResVideoStreamOptions;
} & ConfiguredBitrateExportOptions));
export type GraphicsSupportResult = {
    supported: true;
} | {
    error: FluxError;
    supported: false;
};
export type ExportFileInfo = {
    deviceId?: string;
    errorMessage?: string;
    errorNumber?: number;
    fileId?: string;
    kind: "file" | "directory" | "symlink" | "other" | "missing" | "unreadable";
    sizeBytes?: number;
};
export type ExportOutputInfo = {
    afterFinalize?: ExportFileInfo;
    afterReplaceTarget?: ExportFileInfo;
    audioAppendFailures?: number;
    audioFramesAppended?: number;
    audioMarkedFinished?: boolean;
    beforeFinalize?: ExportFileInfo;
    beforeReplaceSource?: ExportFileInfo;
    beforeReplaceTarget?: ExportFileInfo;
    expectedInputCount?: number;
    finalizationDurationMs?: number;
    finishToFinalizationStartMs?: number;
    lastAppendErrorCode?: number;
    lastAppendErrorDomain?: string;
    lastAppendErrorMessage?: string;
    markedInputCount?: number;
    replaceError?: string;
    replaceSucceeded?: boolean;
    videoAppendFailures?: number;
    videoFramesAppended?: number;
    videoMarkedFinished?: boolean;
    writer: string;
    writerError?: string;
    writerErrorCode?: number;
    writerErrorDomain?: string;
    writerStatus?: number;
    writerStatusName?: string;
};
type DeliveredVideoStreamResult = {
    colorSpace: Rec709VideoColorSpace;
    hasAlpha: false;
    outputType: VideoContainer;
    pixelFormat: "yuv420p";
    videoCodec: "h264";
    videoProfile: "high";
} | {
    colorSpace: VideoColorSpace;
    hasAlpha: false;
    outputType: VideoContainer;
    pixelFormat: "yuv420p10le";
    videoCodec: "hevc";
    videoProfile: "main10";
} | {
    colorSpace: VideoColorSpace;
    hasAlpha: true;
    outputType: "mov";
    pixelFormat: "yuva444p10le";
    videoCodec: "prores";
    videoProfile: "4444";
} | {
    colorSpace: VideoColorSpace;
    hasAlpha: false;
    outputType: "mov";
    pixelFormat: "yuv444p10le";
    videoCodec: "prores";
    videoProfile: "4444";
} | {
    colorSpace: VideoColorSpace;
    hasAlpha: false;
    outputType: "mov";
    pixelFormat: "yuv422p10le";
    videoCodec: "prores";
    videoProfile: "422_hq" | "422";
};
export type VideoExportResult = ({
    audioBitsPerSample?: AudioBitDepth;
    audioChannelLayout?: "discrete";
    audioCodec: "aac" | "none" | "pcm_s16le" | "pcm_s24le";
    channels?: number;
    decodeDurationMs?: number;
    encodeDurationMs?: number;
    exportedFrames: number;
    frameRate: number;
    height: number;
    ok: true;
    outputFile: string;
    outputFileInfo?: ExportOutputInfo;
    processingDurationMs?: number;
    queuedFrames: number;
    renderDurationMs?: number;
    status: ExportSessionStatus;
    timedOut: boolean;
    videoEncoder?: string;
    videoEncoderHardware?: boolean;
    width: number;
} & DeliveredVideoStreamResult) | {
    audioBitsPerSample?: AudioBitDepth;
    audioChannelLayout?: "discrete";
    audioCodec?: "aac" | "none" | "pcm_s16le" | "pcm_s24le";
    channels?: number;
    colorSpace?: VideoColorSpace;
    decodeDurationMs?: number;
    encodeDurationMs?: number;
    error: FluxError;
    exportedFrames: number;
    frameRate?: number;
    hasAlpha?: boolean;
    height?: number;
    ok: false;
    outputFile?: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: VideoContainer;
    pixelFormat?: "yuva444p10le" | "yuv444p10le" | "yuv422p10le" | "yuv420p" | "yuv420p10le";
    processingDurationMs?: number;
    queuedFrames: number;
    renderDurationMs?: number;
    status?: ExportSessionStatus;
    timedOut: boolean;
    videoCodec?: "h264" | "hevc" | "prores";
    videoEncoder?: string;
    videoEncoderHardware?: boolean;
    videoProfile?: "4444" | "422_hq" | "422" | "high" | "main10";
    width?: number;
};
export type AudioExportFormat = "aac" | "flac" | "mp3" | "wav";
export type AudioExportOptions = {
    /** Output bit depth for lossless WAV and FLAC exports (16 or 24; defaults to 16). */
    audioBitDepth?: AudioBitDepth;
    audioBitrate?: number;
    /** Output channel count. Defaults to stereo. WAV counts above two use discrete slots. */
    audioChannels?: number;
    endFrameExclusive?: number;
    format: AudioExportFormat;
    outputFile: string;
    startFrame?: number;
};
export type ExportOperation = "queued" | "preparing" | "initializing" | "exporting" | "finalizing" | "releasing";
export type ExportInputWait = "none" | "source" | "render-result" | "output";
export type ExportEncoderState = {
    flushCompleted?: boolean;
    /** Buffered encoders only; omitted for synchronous image encoding. */
    flushRequested?: boolean;
    operation: "idle" | "encode" | "flush";
    /** Present when the encoder separately reports asynchronous input ownership release. */
    pendingInputReleases?: number;
    /** Buffered encoders only: submitted inputs that have not produced encoded output. */
    pendingInputs?: number;
};
export type ExportPreparationQueueState = "idle" | "resolving" | "installing-models" | "queued" | "running";
export type ExportPreparationState = {
    activeProcessorType?: string;
    capabilityId?: string;
    completedSteps: number;
    completedWorkUnits: number;
    processorType?: string;
    progress: number;
    queuedTasks: number;
    queueState: ExportPreparationQueueState;
    sourceDurationMs?: number;
    totalSteps: number;
    totalWorkUnits: number;
};
/** Current owner-reported export state, delivered independently of progress counters. */
export type ExportState = {
    encoders: {
        audio?: ExportEncoderState;
        pixel?: ExportEncoderState;
    };
    file?: {
        operation: "idle" | "write" | "flush" | "publish";
    };
    inputs: {
        audio?: {
            /** Input production terminated, including errors; does not certify natural EOS. */
            ended: boolean;
            /** Sample frames per channel, not interleaved scalar samples. */
            submittedSamples: number;
            waitingFor: ExportInputWait;
        };
        pixel?: {
            ended: boolean;
            submittedFrames: number;
            waitingFor: ExportInputWait;
        };
    };
    muxer?: {
        operation: "idle" | "write-packet" | "write-trailer";
    };
    operation: ExportOperation;
    preparation?: ExportPreparationState;
    progressRevision: number;
    queueLength?: number;
    queuePosition?: number;
    reason: "state-change" | "stalled" | "finished";
    timing: {
        elapsedMs: number;
        inactiveMs: number;
        /** UNIX wall-clock milliseconds; elapsed and inactive durations use a monotonic clock. */
        observedAtMs: number;
    };
};
export type ExportProgressEvent = {
    decodeDurationMs?: number;
    /** Encoded output accepted by the writer, not necessarily written to disk. */
    encodedFrames?: number;
    encodeDurationMs?: number;
    exportedFrames: number;
    processingDurationMs?: number;
    /** Advances only when native input samples or encoded output advance. */
    progressRevision?: number;
    renderDurationMs?: number;
    /** Picture frames submitted to the writer, independent of encoder delay. */
    renderedFrames?: number;
    slowExport: boolean;
    status: "exporting" | "finalizing";
    totalFrames: number;
    videoEncoder?: string;
    videoEncoderHardware?: boolean;
};
export type AudioExportResult = {
    audioBitrate: number;
    audioCodec: "aac";
    channels: number;
    exportedFrames: number;
    format: "aac";
    ok: true;
    outputFile: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "m4a";
    sampleRate: number;
    status: ExportSessionStatus;
    timedOut: boolean;
} | {
    audioBitrate?: number;
    audioCodec?: "aac";
    channels?: number;
    error: FluxError;
    exportedFrames: number;
    format: "aac";
    ok: false;
    outputFile?: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "m4a";
    sampleRate?: number;
    status?: ExportSessionStatus;
    timedOut: boolean;
} | {
    audioCodec: "flac";
    bitsPerSample?: AudioBitDepth;
    channels: number;
    exportedFrames: number;
    format: "flac";
    ok: true;
    outputFile: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "flac";
    sampleRate: number;
    status: ExportSessionStatus;
    timedOut: boolean;
} | {
    audioCodec?: "flac";
    bitsPerSample?: AudioBitDepth;
    channels?: number;
    error: FluxError;
    exportedFrames: number;
    format: "flac";
    ok: false;
    outputFile?: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "flac";
    sampleRate?: number;
    status?: ExportSessionStatus;
    timedOut: boolean;
} | {
    audioBitrate: number;
    audioCodec: "mp3";
    channels: number;
    exportedFrames: number;
    format: "mp3";
    ok: true;
    outputFile: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "mp3";
    sampleRate: number;
    status: ExportSessionStatus;
    timedOut: boolean;
} | {
    audioBitrate?: number;
    audioCodec?: "mp3";
    channels?: number;
    error: FluxError;
    exportedFrames: number;
    format: "mp3";
    ok: false;
    outputFile?: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "mp3";
    sampleRate?: number;
    status?: ExportSessionStatus;
    timedOut: boolean;
} | {
    audioChannelLayout?: "discrete";
    audioCodec: "pcm_s16le" | "pcm_s24le";
    bitsPerSample: AudioBitDepth;
    channels: number;
    exportedFrames: number;
    format: "wav";
    ok: true;
    outputFile: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "wav";
    sampleRate: 48000;
    status: ExportSessionStatus;
    timedOut: boolean;
} | {
    audioCodec?: "pcm_s16le" | "pcm_s24le";
    bitsPerSample?: AudioBitDepth;
    channels?: number;
    error: FluxError;
    exportedFrames: number;
    format: "wav";
    ok: false;
    outputFile?: string;
    outputFileInfo?: ExportOutputInfo;
    outputType: "wav";
    sampleRate?: 48000;
    status?: ExportSessionStatus;
    timedOut: boolean;
};
export type CaptureCommand = {
    command: "create";
} | {
    command: "close";
} | {
    command: "cancel";
    id: string;
} | {
    command: "capture";
    id: string;
    model: MemoryProjectSource;
    options: FrameCaptureOptions;
};
export type ScopedCaptureCommand = ScopedTaskCommand<CaptureCommand>;
export type CaptureStatus = "ok" | "busy" | "invalid-request" | "pipeline-unavailable" | "decode-failed" | "capture-failed" | "preparation-failed" | "canceled" | "closed" | "timed-out";
export type ExportCommand = {
    command: "create";
} | {
    command: "close";
} | {
    command: "cancel";
    id: string;
} | {
    command: "video";
    id: string;
    model: MemoryProjectSource;
    options: VideoExportOptions;
} | {
    command: "audio";
    id: string;
    model: MemoryProjectSource;
    options: AudioExportOptions;
} | {
    command: "frame-sequence";
    id: string;
    model: MemoryProjectSource;
    options: FrameSequenceExportOptions;
};
export type ScopedExportCommand = ScopedTaskCommand<ExportCommand>;
export type ExportEvent = ProcessingOperationEvent | (ExportState & {
    kind: "state";
}) | (ExportProgressEvent & {
    exportDurationSeconds: number;
    kind: "progress";
    slowThresholdSeconds: number;
    timeoutThresholdSeconds: number;
});
export {};
