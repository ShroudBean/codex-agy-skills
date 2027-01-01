export interface AssetCallOptions {
    signal?: AbortSignal;
}
export type AssetImportInput = {
    /** URLs use Desktop’s media URL downloader and its supported sites/formats. */
    source: {
        type: "file";
        path: string;
    } | {
        type: "url";
        url: string;
    };
    /** Defaults to filename-based detection. URL imports detect downloaded media. */
    type?: "audio" | "video" | "image" | "gif" | "svg" | "file" | "lut" | "motion-graphic" | "pixel-effect" | "pixel-transition" | "audio-effect" | "audio-transition";
    name?: string;
    folderId?: string | null;
    skipTranscription?: boolean;
    /** Required for motion graphics. Duration is in seconds. */
    width?: number;
    height?: number;
    duration?: number;
};
export type AssetResolution = {
    status: "ready";
    assetId: string;
    source: {
        type: "file";
        path: string;
        url: string;
        sourceRevision?: number;
    } | {
        type: "code";
        code: string;
    };
} | {
    status: "preparing";
    assetId: string;
} | {
    status: "failed";
    assetId: string;
    errorMessage?: string;
} | {
    status: "missing" | "unavailable";
    assetId: string;
    reason: string;
    message: string;
} | {
    status: "superseded";
    assetId: string;
};
export type AudioReadOptions = {
    /** Output Hz, 8000–96000. Defaults to 48000. */
    sampleRate?: number;
    /** Defaults to mono. */
    channels?: 1 | 2;
};
export type AudioSamples = Readonly<{
    sampleRate: number;
    channels: 1 | 2;
    /** Interleaved float PCM, up to 64 MiB per call. */
    data: Float32Array;
}>;
export interface PluginHostAssets {
    /** Source timestamps in milliseconds, in request order. For stills use [0]. */
    readFrames(input: {
        assetId: string;
        timestamps: number[];
    }, options?: AssetCallOptions): Promise<readonly Readonly<{
        timestamp: number;
        mimeType: "image/png";
        data: Uint8Array;
    }>[]>;
    /** First source audio stream. Defaults to the full asset. endMs is exclusive. */
    readAudio(input: AudioReadOptions & {
        assetId: string;
        startMs?: number;
        endMs?: number;
    }, options?: AssetCallOptions): Promise<AudioSamples>;
    /** Imports one source through native admission, history and persistence. */
    import(input: AssetImportInput, options?: AssetCallOptions): Promise<{
        assetId: string;
    }>;
    /** Resolves current project assets, downloading an existing cloud copy if needed. */
    resolve(assetId: string, options?: AssetCallOptions): Promise<AssetResolution>;
}
