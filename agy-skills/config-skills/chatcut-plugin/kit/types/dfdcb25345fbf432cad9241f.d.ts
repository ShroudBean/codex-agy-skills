import { z } from "zod";
export declare const TRANSCRIPTION_LANGUAGE_SOURCES: readonly ["hint", "sample", "provider"];
export type TranscriptionLanguageSource = (typeof TRANSCRIPTION_LANGUAGE_SOURCES)[number];
export declare function isTranscriptionLanguageSource(value: unknown): value is TranscriptionLanguageSource;
export declare const projectStoredTranscriptionSchema: z.ZodObject<{
    assetId: z.ZodString;
    languageCode: z.ZodNullable<z.ZodString>;
    status: z.ZodOptional<z.ZodCustom<import("./5e8c189cd30e67a3ba0eb14d").TranscriptionStatus, import("./5e8c189cd30e67a3ba0eb14d").TranscriptionStatus>>;
    error: z.ZodOptional<z.ZodType<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown, z.core.$ZodTypeInternals<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown>>>;
    utterances: z.ZodArray<z.ZodObject<{
        end: z.ZodCustom<import("./5e8c189cd30e67a3ba0eb14d").Microseconds, import("./5e8c189cd30e67a3ba0eb14d").Microseconds>;
        id: z.ZodString;
        speakerId: z.ZodNullable<z.ZodNumber>;
        start: z.ZodCustom<import("./5e8c189cd30e67a3ba0eb14d").Microseconds, import("./5e8c189cd30e67a3ba0eb14d").Microseconds>;
        text: z.ZodString;
        tokens: z.ZodArray<z.ZodObject<{
            end: z.ZodCustom<import("./5e8c189cd30e67a3ba0eb14d").Microseconds, import("./5e8c189cd30e67a3ba0eb14d").Microseconds>;
            id: z.ZodString;
            start: z.ZodCustom<import("./5e8c189cd30e67a3ba0eb14d").Microseconds, import("./5e8c189cd30e67a3ba0eb14d").Microseconds>;
            text: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    languageConfidence: z.ZodOptional<z.ZodNumber>;
    languageSource: z.ZodOptional<z.ZodEnum<{
        hint: "hint";
        provider: "provider";
        sample: "sample";
    }>>;
}, z.core.$strip>;
export declare function readStoredTranscriptionLanguageMetadata(source: Record<string, unknown>): {
    languageConfidence?: number;
    languageSource?: TranscriptionLanguageSource;
};
export declare function readTranscriptionText(value: unknown): string;
export declare function validateTranscriptionPersistence(transcription: {
    assetId: string;
    languageConfidence?: unknown;
    languageSource?: unknown;
}, formatSchemaError: (prefix: string, issue?: {
    message: string;
    path: PropertyKey[];
}) => string): string | null;
export declare function validateTranscriptionLanguageMetadata(assetId: string, value: {
    languageConfidence?: unknown;
    languageSource?: unknown;
}): string | null;
//# sourceMappingURL=transcription-language.d.ts.map