export declare const SEEDANCE26_MODELS: readonly ["seedance-2-6"];
export declare const SUPPORTED_VIDEO_GENERATION_MODELS: readonly ["happywan", "pixverse-v7", "magi-2", "seedance-2-5", "seedance-2-5-flash", "seedance-2-6", "seedance2", "seedance2fast", "seedance2mini", "kling-4-5-preview", "kling", "kling-4", "kling-4-flash", "minimax-h3", "minimax-h3-max", "omni"];
export type VideoGenerationModel = (typeof SUPPORTED_VIDEO_GENERATION_MODELS)[number];
export declare const VIDEO_GENERATION_MODELS: readonly VideoGenerationModel[];
export interface VideoModelAvailability {
    pixVerseV7: boolean;
    pixVerseV7Dev?: boolean;
}
export declare function isPixVerseV7Available(availability: VideoModelAvailability | undefined, devMode: boolean): boolean;
export declare function isVideoModelAvailable(model: VideoGenerationModel, pixVerseAvailable: boolean): boolean;
export declare const SUBMIT_VIDEO_MODELS: readonly ["seedance-2-5", "seedance-2-5-flash", "seedance-2-6", "seedance2", "seedance2fast", "seedance2mini", "minimax-h3", "minimax-h3-max", "happywan", "pixverse-v7", "magi-2", "omni", "kling-4-5-preview", "kling", "kling-4", "kling-4-flash"];
export declare const VIDEO_GENERATION_MODEL_LABELS: {
    readonly "seedance-2-5": "Seedance 2.5";
    readonly "seedance-2-5-flash": "Seedance 2.5 Flash";
    readonly "seedance-2-6": "Seedance 2.6";
    readonly seedance2: "Seedance 2.0";
    readonly seedance2fast: "Seedance 2.0 Fast";
    readonly seedance2mini: "Seedance 2.0 mini";
    readonly "kling-4-5-preview": "Kling 4.5 Preview";
    readonly kling: "Kling 3.0";
    readonly "kling-4": "Kling 4.0";
    readonly "kling-4-flash": "Kling 4.0 Flash";
    readonly "minimax-h3": "MiniMax H3";
    readonly "minimax-h3-max": "MiniMax H3 Max";
    readonly happywan: "HappyWan";
    readonly "pixverse-v7": "PixVerse V7";
    readonly "magi-2": "MAGI-2";
    readonly omni: "Gemini Omni 1.1 Flash";
};
export declare function getVideoGenerationModelLabel(model: VideoGenerationModel): string;
/**
 * Normalize exact official video model display names and dot/hyphen variants
 * (e.g. "Seedance 2.0 Fast", "seedance-2.5", "Kling 4.0 Flash", "HappyWan")
 * into canonical video model slugs. Leaves unknown or ambiguous strings intact
 * so schema validation still rejects them cleanly.
 */
export declare function normalizeVideoGenerationModel(value: unknown): unknown;
