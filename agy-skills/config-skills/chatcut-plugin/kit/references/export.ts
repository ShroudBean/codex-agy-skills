import { z } from "zod/v4";
import type { MemoryProjectModel } from "@chatcut/project/contracts";
import { SUPPORTED_VIDEO_PROFILES } from "@chatcut/toolkit/contracts/shared/export-input";
const model = z
  .custom<MemoryProjectModel>(
    (value) => typeof value === "object" && value !== null,
  )
  .optional();
const id = z.uuid();
const target = {
  timelineId: id.optional(),
  outputPath: z.string().min(1).optional(),
};
const range = {
  startFrame: z.number().int().nonnegative().optional(),
  endFrameExclusive: z.number().int().positive().optional(),
};
const audioChannels = z
  .union([z.literal("auto"), z.number().int().positive()])
  .optional();
export const pluginExportInputs = {
  video: z.union([
    z.strictObject({
      ...target,
      model,
      ...range,
      codec: z.enum(["h264", "prores"]).optional(),
      resolution: z
        .enum(["480p", "720p", "1080p", "4K", "native"])
        .default("1080p"),
      fps: z
        .union([
          z.literal(24),
          z.literal(25),
          z.literal(29.97),
          z.literal(30),
          z.literal(50),
          z.literal(59.94),
          z.literal(60),
        ])
        .optional(),
      profile: z.enum(SUPPORTED_VIDEO_PROFILES).optional(),
      audio: z.boolean().optional(),
      audioChannels,
    }),
    z.strictObject({
      ...target,
      model,
      graphic: z.union([
        z.strictObject({ assetId: id }),
        z.strictObject({ itemId: id }),
      ]),
    }),
  ]),
  audio: z.strictObject({
    ...target,
    model,
    ...range,
    codec: z.enum(["aac", "flac", "mp3", "wav"]).default("mp3"),
    audioChannels,
  }),
  image: z.strictObject({
    ...target,
    model,
    frame: z.number().int().nonnegative(),
  }),
  subtitles: z.strictObject({
    ...target,
    format: z.enum(["srt", "txt"]).default("srt"),
    trackIds: z.array(id).min(1).optional(),
  }),
  project: z.strictObject({
    ...target,
    format: z.enum([
      "premiere",
      "resolve",
      "finalCut",
      "resolveProject",
      "jianying",
      "capcut",
    ]),
    includeMotionGraphics: z.boolean().default(true),
    includeEffects: z.boolean().optional(),
  }),
} as const;
export type PluginExportKind = keyof typeof pluginExportInputs;
export type PluginExportInput<K extends PluginExportKind> = z.input<
  (typeof pluginExportInputs)[K]
>;
export type ExportCheckInput = {
  [K in PluginExportKind]: { type: K } & PluginExportInput<K>;
}[PluginExportKind];
export type ExportCallOptions = Readonly<{ signal?: AbortSignal }>;
export type ExportFeature = "export_4k" | "prores_export";
export type ExportCheck = Readonly<{
  status: "allowed" | "blocked" | "unavailable";
  requiredFeatures: readonly ExportFeature[];
  blockers: readonly Readonly<{
    code:
      | "invalid-input"
      | "unsupported"
      | "feature-required"
      | "access-unavailable";
    message: string;
    feature?: ExportFeature;
  }>[];
}>;
export type ExportState = Readonly<{
  status:
    | "queued"
    | "rendering"
    | "paused"
    | "cancelling"
    | "completed"
    | "failed"
    | "cancelled"
    | "unavailable";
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
  cancel(
    options?: ExportCallOptions,
  ): Promise<"requested" | "finished" | "unsupported">;
}>;
export class PluginExportBlockedError extends Error {
  readonly code = "export-blocked";
  constructor(readonly check: ExportCheck) {
    super("Export cannot start", { cause: check });
    this.name = "PluginExportBlockedError";
  }
}
type Start<K extends PluginExportKind> = (
  input: PluginExportInput<K>,
  options?: ExportCallOptions,
) => Promise<ExportTask>;
export type PluginExport = Readonly<{
  check(
    input: ExportCheckInput,
    options?: ExportCallOptions,
  ): Promise<ExportCheck>;
  video: Start<"video">;
  audio: Start<"audio">;
  image: Start<"image">;
  subtitles: Start<"subtitles">;
  project: Start<"project">;
  restore(taskId: string): ExportTask;
}>;

export type PluginCapture = Readonly<{
  /** Mix the active draft timeline, from startFrame up to but excluding endFrame. */
  readAudio(
    input: import("./plugin-assets").AudioReadOptions & {
      model: MemoryProjectModel;
      startFrame?: number;
      endFrame?: number;
    },
    options?: ExportCallOptions,
  ): Promise<import("./plugin-assets").AudioSamples>;
  readFrames(
    input: { model: MemoryProjectModel; frames: number[] },
    options?: ExportCallOptions,
  ): Promise<
    readonly Readonly<{
      frame: number;
      mimeType: "image/png";
      data: Uint8Array;
    }>[]
  >;
}>;
