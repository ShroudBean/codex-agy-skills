import { z } from "./f1c0b9a9a4be52a509cb83f2";
export declare const translationDraftInput: z.ZodDiscriminatedUnion<[z.ZodObject<{
    action: z.ZodLiteral<"prepare">;
    video: z.ZodString;
    language: z.ZodString;
    sourceTranscript: z.ZodOptional<z.ZodString>;
    keepDuration: z.ZodOptional<z.ZodBoolean>;
    name: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    action: z.ZodLiteral<"read">;
    draftId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    action: z.ZodLiteral<"revise">;
    draftId: z.ZodString;
    revision: z.ZodNumber;
    sourceTranscript: z.ZodString;
    targetTranscript: z.ZodString;
}, z.core.$strict>], "action">;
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
export declare const pluginGenerationInputs: {
    readonly "image.create": z.ZodObject<{
        prompt: z.ZodString;
        model: z.ZodOptional<z.ZodString>;
        aspectRatio: z.ZodOptional<z.ZodString>;
        size: z.ZodOptional<z.ZodString>;
        background: z.ZodOptional<z.ZodEnum<{
            auto: "auto";
            opaque: "opaque";
            transparent: "transparent";
        }>>;
        format: z.ZodOptional<z.ZodEnum<{
            gif: "gif";
            svg: "svg";
            png: "png";
            jpeg: "jpeg";
            webp: "webp";
        }>>;
        references: z.ZodOptional<z.ZodArray<z.ZodString>>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly "image.edit": z.ZodObject<{
        prompt: z.ZodString;
        model: z.ZodOptional<z.ZodString>;
        aspectRatio: z.ZodOptional<z.ZodString>;
        size: z.ZodOptional<z.ZodString>;
        background: z.ZodOptional<z.ZodEnum<{
            auto: "auto";
            opaque: "opaque";
            transparent: "transparent";
        }>>;
        format: z.ZodOptional<z.ZodEnum<{
            gif: "gif";
            svg: "svg";
            png: "png";
            jpeg: "jpeg";
            webp: "webp";
        }>>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
        references: z.ZodArray<z.ZodString>;
    }, z.core.$strict>;
    readonly "video.create": z.ZodObject<{
        prompt: z.ZodString;
        model: z.ZodString;
        durationSeconds: z.ZodOptional<z.ZodNumber>;
        aspectRatio: z.ZodOptional<z.ZodString>;
        resolution: z.ZodOptional<z.ZodString>;
        firstFrame: z.ZodOptional<z.ZodString>;
        lastFrame: z.ZodOptional<z.ZodString>;
        images: z.ZodOptional<z.ZodArray<z.ZodString>>;
        videos: z.ZodOptional<z.ZodArray<z.ZodString>>;
        audios: z.ZodOptional<z.ZodArray<z.ZodString>>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly "video.edit": z.ZodObject<{
        prompt: z.ZodString;
        model: z.ZodString;
        durationSeconds: z.ZodOptional<z.ZodNumber>;
        aspectRatio: z.ZodOptional<z.ZodString>;
        resolution: z.ZodOptional<z.ZodString>;
        firstFrame: z.ZodOptional<z.ZodString>;
        lastFrame: z.ZodOptional<z.ZodString>;
        images: z.ZodOptional<z.ZodArray<z.ZodString>>;
        videos: z.ZodOptional<z.ZodArray<z.ZodString>>;
        audios: z.ZodOptional<z.ZodArray<z.ZodString>>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
        source: z.ZodString;
    }, z.core.$strict>;
    readonly "video.extend": z.ZodObject<{
        prompt: z.ZodString;
        model: z.ZodString;
        durationSeconds: z.ZodOptional<z.ZodNumber>;
        aspectRatio: z.ZodOptional<z.ZodString>;
        resolution: z.ZodOptional<z.ZodString>;
        firstFrame: z.ZodOptional<z.ZodString>;
        lastFrame: z.ZodOptional<z.ZodString>;
        images: z.ZodOptional<z.ZodArray<z.ZodString>>;
        videos: z.ZodOptional<z.ZodArray<z.ZodString>>;
        audios: z.ZodOptional<z.ZodArray<z.ZodString>>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
        source: z.ZodString;
    }, z.core.$strict>;
    readonly "video.lipSync": z.ZodObject<{
        video: z.ZodString;
        audio: z.ZodString;
        duration: z.ZodEnum<{
            "preserve-video": "preserve-video";
            "allow-adjustment": "allow-adjustment";
        }>;
        requestId: z.ZodOptional<z.ZodUUID>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly "video.avatar": z.ZodObject<{
        character: z.ZodString;
        speech: z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"text">;
            text: z.ZodString;
            voice: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"audio">;
            assetId: z.ZodString;
        }, z.core.$strict>], "type">;
        aspectRatio: z.ZodOptional<z.ZodEnum<{
            auto: "auto";
            "1:1": "1:1";
            "4:5": "4:5";
            "5:4": "5:4";
            "9:16": "9:16";
            "16:9": "16:9";
        }>>;
        resolution: z.ZodOptional<z.ZodEnum<{
            "720p": "720p";
            "1080p": "1080p";
        }>>;
        direction: z.ZodOptional<z.ZodString>;
        transparent: z.ZodOptional<z.ZodBoolean>;
        confirmedConsent: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>;
    readonly "video.translate": z.ZodDiscriminatedUnion<[z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        engine: z.ZodLiteral<"seed-audio">;
        video: z.ZodString;
        language: z.ZodString;
        subtitles: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>, z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        engine: z.ZodLiteral<"heygen">;
        draftId: z.ZodString;
        revision: z.ZodNumber;
        lipSync: z.ZodBoolean;
    }, z.core.$strict>], "engine">;
    readonly "speech.create": z.ZodObject<{
        text: z.ZodString;
        voice: z.ZodOptional<z.ZodString>;
        engine: z.ZodOptional<z.ZodEnum<{
            elevenlabs: "elevenlabs";
            doubao: "doubao";
            "fish-audio": "fish-audio";
            "seed-audio": "seed-audio";
        }>>;
        model: z.ZodOptional<z.ZodString>;
        direction: z.ZodOptional<z.ZodString>;
        speed: z.ZodOptional<z.ZodNumber>;
        video: z.ZodOptional<z.ZodString>;
        references: z.ZodOptional<z.ZodArray<z.ZodString>>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly "music.create": z.ZodObject<{
        prompt: z.ZodString;
        vocals: z.ZodOptional<z.ZodBoolean>;
        lyrics: z.ZodOptional<z.ZodString>;
        durationSeconds: z.ZodOptional<z.ZodNumber>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    readonly "sound.create": z.ZodObject<{
        prompt: z.ZodString;
        durationSeconds: z.ZodOptional<z.ZodNumber>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
};
export type PluginGenerationOperation = keyof typeof pluginGenerationInputs;
export type PluginGenerationInput<K extends PluginGenerationOperation> = z.input<(typeof pluginGenerationInputs)[K]>;
export type GenerationCallOptions = Readonly<{
    signal?: AbortSignal;
}>;
export type GenerationJobState = Readonly<{
    id: string;
    status: "queued" | "running" | "importing" | "completed" | "failed" | "unavailable";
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
    subscribe(listener: (state: GenerationState) => void, onError: (error: unknown) => void): () => void;
}>;
type Generate<K extends PluginGenerationOperation> = (input: PluginGenerationInput<K>, options?: GenerationCallOptions) => Promise<GenerationTask>;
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
        translationDraft(input: TranslationDraftInput, options?: GenerationCallOptions): Promise<TranslationDraft>;
    }>;
    speech: Readonly<{
        create: Generate<"speech.create">;
    }>;
    music: Readonly<{
        /**
         * Submit AI music generation.
         * `durationSeconds`, when provided, must be an integer between 120 and 300 seconds; omit it for automatic duration.
         */
        create: Generate<"music.create">;
    }>;
    sound: Readonly<{
        create: Generate<"sound.create">;
    }>;
    /** Reattach to existing jobs; never submits new work. */
    restore(jobIds: readonly string[]): GenerationTask;
}>;
export {};
