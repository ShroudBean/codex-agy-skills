import type { Seconds, Microseconds, FluxError } from "./f7fb899fef59157bfa72fb3e";
import type { StoredAudioInfo, StoredVideoInfo, StoredImageInfo, StoredGifInfo, MediaGifInfo, MediaImageInfo, MediaStreamInfo } from "./f607905837a078d9c4a10542";
/** Video: first PTS at or after the request. GIF: displayed sample. Image: zero. */
export type MediaFrameTimestampResult = {
    ok: true;
    timestamp: Microseconds;
} | {
    error: FluxError;
    ok: false;
};
/** Source facts stored under a file-backed asset. */
export type MediaInfo = StoredAudioInfo | StoredVideoInfo | StoredImageInfo | StoredGifInfo;
type MediaFileCommon = {
    /** Sampled-file identity; see `docs/renderer/audio/audio-decoding.md`. */
    contentSha256: string;
    duration: Microseconds;
    hasAudio: boolean;
    hasVideo: boolean;
    height: number;
    width: number;
};
/** Full probe result returned by the media reader. */
export type MediaFileInfo = (MediaGifInfo & MediaFileCommon & {
    kind: "gif";
}) | (MediaImageInfo & MediaFileCommon & {
    kind: "image";
}) | (MediaStreamInfo & MediaFileCommon & {
    kind: "audio" | "video";
});
export type MediaFileInfoResult = ({
    ok: true;
} & MediaFileInfo) | {
    error: FluxError;
    ok: false;
};
export type AudioTranscodeOptions = {
    audioBitrate?: number;
    endTimeSeconds?: Seconds;
    /** Defaults to the source's channel count, clamped to mono/stereo. */
    outputChannelCount?: 1 | 2;
    outputFile: string;
    /** Synthesize trailing silence through the requested range end. */
    padToRangeEnd?: boolean;
    /** Defaults to max(0, the first audio packet timestamp). */
    startTimeSeconds?: Seconds;
    taskId?: string;
};
export type AudioDecodeOptions = {
    endTimeSeconds?: Seconds;
    /** Defaults to mono. */
    outputChannelCount?: 1 | 2;
    /** Atomic interleaved Float32 little-endian output. */
    outputFile: string;
    /** Synthesize trailing silence through the requested range end. */
    padToRangeEnd?: boolean;
    /** Defaults to zero so native source-timeline gaps are preserved. */
    startTimeSeconds?: Seconds;
    taskId?: string;
};
export type AudioDecodeResult = {
    audioFramesWritten: number;
    channels: 1 | 2;
    durationSeconds: Seconds;
    format: "f32le";
    ok: true;
    outputFile: string;
    sampleRate: 48000;
    sourceAudioStartTimestampSeconds: Seconds;
    sourceRangeEndSeconds: Seconds;
    sourceRangeStartSeconds: Seconds;
} | {
    error: FluxError;
    ok: false;
};
export type AudioTranscodeResult = {
    audioBitrate: number;
    audioCodec: "opus";
    audioFramesWritten: number;
    channels: 1 | 2;
    durationSeconds: Seconds;
    format: "ogg";
    ok: true;
    outputFile: string;
    outputType: "ogg";
    sampleRate: 48000;
    sourceAudioStartTimestampSeconds: Seconds;
    sourceRangeEndSeconds: Seconds;
    sourceRangeStartSeconds: Seconds;
} | {
    error: FluxError;
    ok: false;
};
export type VideoProxyOptions = {
    outputFile: string;
    /** Target short-edge pixels; preserves display aspect and never upscales. */
    targetShortEdge: number;
};
export type VideoProxyProgressEvent = {
    duration: Microseconds;
    encodedFrames: number;
    estimatedFrames: number;
    kind: "progress";
    progress: number;
    timestamp: Microseconds;
};
export type VideoProxyResult = {
    duration: Microseconds;
    encodedFrames: number;
    format: "mp4_h264" | "mp4_rec2100_hlg" | "mp4_rec2100_pq";
    frameRate: number;
    gopFrames: number;
    hasAudio: boolean;
    height: number;
    ok: true;
    outputFile: string;
    sizeBytes: number;
    timecodePreserved: boolean;
    videoBitrate: number;
    width: number;
} | {
    error: FluxError;
    ok: false;
};
export type VideoProxyTaskCommand = {
    command: "cancel";
    id: string;
} | {
    command: "close";
} | {
    command: "transcode";
    id: string;
    options: VideoProxyOptions;
    sourcePath: string;
};
export type AudioTaskCommand = {
    command: "cancel";
    id: string;
} | {
    command: "close";
} | {
    command: "decode";
    id?: string;
    options: AudioDecodeOptions;
    sourcePath: string;
} | {
    command: "transcode";
    id?: string;
    options: AudioTranscodeOptions;
    sourcePath: string;
};
export declare const CONTENT_IDENTITY_SAMPLE_BYTES: number;
export declare function contentIdentitySampleRanges(size: number): ReadonlyArray<{
    length: number;
    position: number;
}>;
export declare function contentIdentitySizeBytes(size: number): Uint8Array;
export {};
