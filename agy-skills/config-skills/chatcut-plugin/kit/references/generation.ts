import {
  MUREKA_MAX_DURATION_SECONDS,
  MUREKA_MIN_DURATION_SECONDS,
} from "@chatcut/toolkit/generation/mureka-contract";
import { z } from "zod/v4";

const id = z.string().min(1);
const text = z.string().min(1);
const destination = { name: text.optional(), folder: text.optional() };
const image = z.strictObject({
  ...destination,
  prompt: text,
  model: text.optional(),
  aspectRatio: text.optional(),
  size: text.optional(),
  background: z.enum(["auto", "opaque", "transparent"]).optional(),
  format: z.enum(["png", "jpeg", "webp", "svg", "gif"]).optional(),
  references: z.array(id).max(14).optional(),
});
const video = z.strictObject({
  ...destination,
  prompt: text,
  model: text,
  durationSeconds: z.number().positive().optional(),
  aspectRatio: text.optional(),
  resolution: text.optional(),
  firstFrame: id.optional(),
  lastFrame: id.optional(),
  images: z.array(id).optional(),
  videos: z.array(id).optional(),
  audios: z.array(id).optional(),
});
const speech = z.strictObject({
  ...destination,
  text,
  voice: id.optional(),
  engine: z
    .enum(["elevenlabs", "doubao", "fish-audio", "seed-audio"])
    .optional(),
  model: text.optional(),
  direction: text.optional(),
  speed: z.number().positive().optional(),
  video: id.optional(),
  references: z.array(id).max(6).optional(),
});
const music = z.strictObject({
  ...destination,
  prompt: text,
  vocals: z.boolean().optional(),
  lyrics: text.optional(),
  durationSeconds: z
    .number()
    .int()
    .min(MUREKA_MIN_DURATION_SECONDS)
    .max(MUREKA_MAX_DURATION_SECONDS)
    .optional(),
});
const sound = z.strictObject({
  ...destination,
  prompt: text,
  durationSeconds: z.number().positive().optional(),
});
const translation = z.discriminatedUnion("engine", [
  z.strictObject({
    name: text.optional(),
    engine: z.literal("seed-audio"),
    video: id,
    language: text,
    subtitles: z.boolean().optional(),
  }),
  z.strictObject({
    name: text.optional(),
    engine: z.literal("heygen"),
    draftId: id,
    revision: z.number().int().positive(),
    lipSync: z.boolean(),
  }),
]);

export const translationDraftInput = z.discriminatedUnion("action", [
  z.strictObject({
    action: z.literal("prepare"),
    video: id,
    language: text,
    sourceTranscript: text.optional(),
    keepDuration: z.boolean().optional(),
    name: text.optional(),
  }),
  z.strictObject({ action: z.literal("read"), draftId: id }),
  z.strictObject({
    action: z.literal("revise"),
    draftId: id,
    revision: z.number().int().positive(),
    sourceTranscript: text,
    targetTranscript: text,
  }),
]);
export type TranslationDraftInput = z.input<typeof translationDraftInput>;
export type TranslationDraft = Readonly<{
  id: string;
  revision: number;
  status: "preparing" | "ready" | "failed" | "submitting" | "submitted";
  sourceTranscript?: string;
  targetTranscript?: string;
  jobId?: string;
}>;

/** Plugin-owned inputs. Agent contracts are private adapters, never SDK aliases. */
export const pluginGenerationInputs = {
  "image.create": image,
  "image.edit": image.extend({ references: z.array(id).min(1).max(14) }),
  "video.create": video,
  "video.edit": video.extend({ source: id }),
  "video.extend": video.extend({ source: id }),
  "video.lipSync": z.strictObject({
    ...destination,
    video: id,
    audio: id,
    duration: z.enum(["preserve-video", "allow-adjustment"]),
    requestId: z.uuid().optional(),
  }),
  "video.avatar": z.strictObject({
    character: id,
    speech: z.discriminatedUnion("type", [
      z.strictObject({ type: z.literal("text"), text, voice: id.optional() }),
      z.strictObject({ type: z.literal("audio"), assetId: id }),
    ]),
    aspectRatio: z
      .enum(["auto", "1:1", "4:5", "5:4", "9:16", "16:9"])
      .optional(),
    resolution: z.enum(["720p", "1080p"]).optional(),
    direction: text.optional(),
    transparent: z.boolean().optional(),
    confirmedConsent: z.boolean().optional(),
  }),
  "video.translate": translation,
  "speech.create": speech,
  "music.create": music,
  "sound.create": sound,
} as const;
export type PluginGenerationOperation = keyof typeof pluginGenerationInputs;
export type PluginGenerationInput<K extends PluginGenerationOperation> =
  z.input<(typeof pluginGenerationInputs)[K]>;
export type GenerationCallOptions = Readonly<{ signal?: AbortSignal }>;
export type GenerationJobState = Readonly<{
  id: string;
  status:
    | "queued"
    | "running"
    | "importing"
    | "completed"
    | "failed"
    | "unavailable";
  /** A stage indicator in 0..1, only when the provider supplies it. */
  progress?: number;
  assetIds: readonly string[];
  error?: string;
}>;
export type GenerationState = Readonly<{
  jobs: readonly GenerationJobState[];
  terminal: boolean;
}>;
export type GenerationTask = Readonly<{
  /** Full IDs, persistable and restorable in this project. */
  jobIds: readonly string[];
  /** Read current per-job status and any imported asset IDs. */
  getState(options?: GenerationCallOptions): Promise<GenerationState>;
  /** Waits through import. Inspect each job's status; failure is not success. */
  wait(options?: GenerationCallOptions): Promise<GenerationState>;
  /** Errors terminate this subscription. Unsubscribing never cancels paid jobs. */
  subscribe(
    listener: (state: GenerationState) => void,
    onError: (error: unknown) => void,
  ): () => void;
}>;
type Generate<K extends PluginGenerationOperation> = (
  input: PluginGenerationInput<K>,
  options?: GenerationCallOptions,
) => Promise<GenerationTask>;
export type PluginGeneration = Readonly<{
  image: Readonly<{
    create: Generate<"image.create">;
    edit: Generate<"image.edit">;
  }>;
  video: Readonly<{
    create: Generate<"video.create">;
    edit: Generate<"video.edit">;
    extend: Generate<"video.extend">;
    lipSync: Generate<"video.lipSync">;
    avatar: Generate<"video.avatar">;
    translate: Generate<"video.translate">;
    /** Prepare/read/revise a HeyGen draft before explicitly generating its reviewed revision. */
    translationDraft(
      input: TranslationDraftInput,
      options?: GenerationCallOptions,
    ): Promise<TranslationDraft>;
  }>;
  speech: Readonly<{ create: Generate<"speech.create"> }>;
  music: Readonly<{
    /**
     * Submit AI music generation.
     * `durationSeconds`, when provided, must be an integer between 120 and 300 seconds; omit it for automatic duration.
     */
    create: Generate<"music.create">;
  }>;
  sound: Readonly<{ create: Generate<"sound.create"> }>;
  /** Reattach to existing jobs; never submits new work. */
  restore(jobIds: readonly string[]): GenerationTask;
}>;
