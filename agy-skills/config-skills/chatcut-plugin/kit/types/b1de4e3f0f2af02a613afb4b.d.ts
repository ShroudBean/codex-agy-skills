import { z } from "./f1c0b9a9a4be52a509cb83f2";
import type { MemoryProjectModel } from "./2d7f1fb36c24f432cea07e75";
export declare const pluginExportInputs: {
    readonly video: z.ZodUnion<readonly [z.ZodObject<{
        codec: z.ZodOptional<z.ZodEnum<{
            h264: "h264";
            prores: "prores";
        }>>;
        resolution: z.ZodDefault<z.ZodEnum<{
            "480p": "480p";
            "720p": "720p";
            "1080p": "1080p";
            "4K": "4K";
            native: "native";
        }>>;
        fps: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<24>, z.ZodLiteral<25>, z.ZodLiteral<29.97>, z.ZodLiteral<30>, z.ZodLiteral<50>, z.ZodLiteral<59.94>, z.ZodLiteral<60>]>>;
        profile: z.ZodOptional<z.ZodEnum<{
            sdr_h264: "sdr_h264";
            sdr_hevc: "sdr_hevc";
            display_p3: "display_p3";
            p3_d65_gamma_2_4: "p3_d65_gamma_2_4";
            rec2020_gamma_2_4: "rec2020_gamma_2_4";
            rec2100_hlg: "rec2100_hlg";
            rec2100_pq: "rec2100_pq";
        }>>;
        audio: z.ZodOptional<z.ZodBoolean>;
        audioChannels: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"auto">, z.ZodNumber]>>;
        startFrame: z.ZodOptional<z.ZodNumber>;
        endFrameExclusive: z.ZodOptional<z.ZodNumber>;
        model: z.ZodOptional<z.ZodCustom<MemoryProjectModel, MemoryProjectModel>>;
        timelineId: z.ZodOptional<z.ZodUUID>;
        outputPath: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        model: z.ZodOptional<z.ZodCustom<MemoryProjectModel, MemoryProjectModel>>;
        graphic: z.ZodUnion<readonly [z.ZodObject<{
            assetId: z.ZodUUID;
        }, z.core.$strict>, z.ZodObject<{
            itemId: z.ZodUUID;
        }, z.core.$strict>]>;
        timelineId: z.ZodOptional<z.ZodUUID>;
        outputPath: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>;
    readonly audio: z.ZodObject<{
        codec: z.ZodDefault<z.ZodEnum<{
            aac: "aac";
            flac: "flac";
            mp3: "mp3";
            wav: "wav";
        }>>;
        audioChannels: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"auto">, z.ZodNumber]>>;
        startFrame: z.ZodOptional<z.ZodNumber>;
        endFrameExclusive: z.ZodOptional<z.ZodNumber>;
        model: z.ZodOptional<z.ZodCustom<MemoryProjectModel, MemoryProjectModel>>;
        timelineId: z.ZodOptional<z.ZodUUID>;
        outputPath: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly image: z.ZodObject<{
        model: z.ZodOptional<z.ZodCustom<MemoryProjectModel, MemoryProjectModel>>;
        frame: z.ZodNumber;
        timelineId: z.ZodOptional<z.ZodUUID>;
        outputPath: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly subtitles: z.ZodObject<{
        format: z.ZodDefault<z.ZodEnum<{
            srt: "srt";
            txt: "txt";
        }>>;
        trackIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        timelineId: z.ZodOptional<z.ZodUUID>;
        outputPath: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly project: z.ZodObject<{
        format: z.ZodEnum<{
            premiere: "premiere";
            resolve: "resolve";
            finalCut: "finalCut";
            resolveProject: "resolveProject";
            jianying: "jianying";
            capcut: "capcut";
        }>;
        includeMotionGraphics: z.ZodDefault<z.ZodBoolean>;
        includeEffects: z.ZodOptional<z.ZodBoolean>;
        timelineId: z.ZodOptional<z.ZodUUID>;
        outputPath: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
};
export type PluginExportKind = keyof typeof pluginExportInputs;
export type PluginExportInput<K extends PluginExportKind> = z.input<(typeof pluginExportInputs)[K]>;
export type ExportCheckInput = {
    [K in PluginExportKind]: {
        type: K;
    } & PluginExportInput<K>;
}[PluginExportKind];
export type ExportCallOptions = Readonly<{
    signal?: AbortSignal;
}>;
export type ExportFeature = "export_4k" | "prores_export";
export type ExportCheck = Readonly<{
    status: "allowed" | "blocked" | "unavailable";
    requiredFeatures: readonly ExportFeature[];
    blockers: readonly Readonly<{
        code: "invalid-input" | "unsupported" | "feature-required" | "access-unavailable";
        message: string;
        feature?: ExportFeature;
    }>[];
}>;
export type ExportState = Readonly<{
    status: "queued" | "rendering" | "paused" | "cancelling" | "completed" | "failed" | "cancelled" | "unavailable";
    progress?: number;
    terminal: boolean;
    /** Only present after successful publication. */
    outputPath?: string;
    outputSizeBytes?: number;
    error?: string;
}>;
export type ExportTask = Readonly<{
    /** Stills finish immediately and do not have a queued task ID. */
    id?: string;
    getState(options?: ExportCallOptions): Promise<ExportState>;
    wait(options?: ExportCallOptions): Promise<ExportState>;
    /** Some project-export jobs do not support cancellation. Never claims cancellation completed. */
    cancel(options?: ExportCallOptions): Promise<"requested" | "finished" | "unsupported">;
}>;
export declare class PluginExportBlockedError extends Error {
    readonly check: ExportCheck;
    readonly code = "export-blocked";
    constructor(check: ExportCheck);
}
type Start<K extends PluginExportKind> = (input: PluginExportInput<K>, options?: ExportCallOptions) => Promise<ExportTask>;
export type PluginExport = Readonly<{
    check(input: ExportCheckInput, options?: ExportCallOptions): Promise<ExportCheck>;
    video: Start<"video">;
    audio: Start<"audio">;
    image: Start<"image">;
    subtitles: Start<"subtitles">;
    project: Start<"project">;
    restore(taskId: string): ExportTask;
}>;
export type PluginCapture = Readonly<{
    /** Mix the active draft timeline, from startFrame up to but excluding endFrame. */
    readAudio(input: import("./e3f0cb343633d73e64428690").AudioReadOptions & {
        model: MemoryProjectModel;
        startFrame?: number;
        endFrame?: number;
    }, options?: ExportCallOptions): Promise<import("./e3f0cb343633d73e64428690").AudioSamples>;
    readFrames(input: {
        model: MemoryProjectModel;
        frames: number[];
    }, options?: ExportCallOptions): Promise<readonly Readonly<{
        frame: number;
        mimeType: "image/png";
        data: Uint8Array;
    }>[]>;
}>;
export {};
