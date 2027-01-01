export declare const DEFAULT_KLING_VIDEO_MODE = "std";
export declare const KLING_FIXED_ASPECT_RATIOS: readonly ["1:1", "9:16", "16:9"];
export declare const KLING_VIDEO_MODES: readonly ["pro", "std"];
export declare const KLING_MAX_DURATION_SECONDS = 15;
export declare const KLING_MIN_DURATION_SECONDS = 3;
export declare const KLING_MAX_PROMPT_CHARACTERS = 2500;
export declare const KLING_MAX_TOTAL_IMAGE_INPUTS = 7;
export type KlingFixedAspectRatio = (typeof KLING_FIXED_ASPECT_RATIOS)[number];
export type KlingVideoMode = (typeof KLING_VIDEO_MODES)[number];
export declare const KLING_MODEL_LABEL = "Kling 3.0";
export declare const KLING3_MODEL_ID = "kling-v3";
export declare const KLING3_OMNI_MODEL_ID = "kling-v3-omni";
export declare function estimateKling3Usd(input: {
    durationSeconds: number;
    mode: KlingVideoMode;
    model?: string;
}): number;
export declare const KLING4_MODEL_ALIAS = "kling-4";
export declare const KLING4_MODEL_ID = "kling-4.0";
export declare const KLING4_MODEL_LABEL = "Kling 4.0";
export declare const KLING4_FLASH_MODEL_ALIAS = "kling-4-flash";
export declare const KLING4_FLASH_MODEL_ID = "kling-4.0-flash";
export declare const KLING4_FLASH_MODEL_LABEL = "Kling 4.0 Flash";
export declare const KLING4_RESOLUTIONS: readonly ["720p", "1080p", "4k"];
export declare const KLING4_FLASH_RESOLUTIONS: readonly ["720p"];
export type Kling4Resolution = (typeof KLING4_RESOLUTIONS)[number];
export declare const KLING4_HDR_RESOLUTIONS: readonly ["1080p", "4k"];
export declare const KLING4_ASPECT_RATIOS: readonly ["adaptive", "21:9", "16:9", "9:16", "1:1"];
export type Kling4AspectRatio = (typeof KLING4_ASPECT_RATIOS)[number];
export declare const KLING4_MIN_DURATION_SECONDS = 3;
export declare const KLING4_MAX_DURATION_SECONDS = 30;
export declare const KLING4_FLASH_MAX_DURATION_SECONDS = 20;
export declare const KLING4_MAX_IMAGES = 10;
export declare const KLING4_MAX_VIDEOS = 5;
export declare const KLING4_MAX_REFERENCE_INPUTS = 15;
export declare const KLING4_VIDEO_MIN_DURATION_SECONDS = 3;
export declare const KLING4_VIDEO_MIN_SIDE_PX = 700;
export declare const KLING4_VIDEO_MAX_SIDE_PX = 4553;
export declare const KLING4_MAX_ENGLISH_PROMPT_CHARACTERS = 26000;
export declare const KLING4_MAX_NON_ENGLISH_PROMPT_CHARACTERS = 11000;
export declare function getKling4Resolution(resolution: unknown, model?: unknown): Kling4Resolution;
export declare function getKling4ModelLabel(model: unknown): string;
export declare function getKling4MaxDurationSeconds(model: unknown): number;
export declare function isKling4FlashModel(model: unknown): boolean;
export declare function isKling4Model(model: unknown): boolean;
export declare function supportsKling4Hdr(model: unknown, resolution: unknown): boolean;
export declare function getKling4HdrError(model: unknown, resolution: unknown): string | undefined;
export declare function estimateKling4Usd(input: {
    durationSeconds: number;
    hdr?: boolean;
    model?: string;
    resolution?: string;
    videoInputDurationSeconds?: number;
}): number;
export declare const KLING_CAMERA_CONTROL_UNSUPPORTED_MESSAGE = "Kling has no camera control on its current models (Kling rejects camera_control). Describe the camera move in the prompt, or with kling-4 pass a reference video and ask it to follow that video's camera path.";
export declare const KLING4_MIDDLE_FRAME_ID_PREFIX = "keyframe_";
export interface Kling4MiddleFrame {
    atSeconds: number;
    url: string;
}
export declare function formatKling4KeyframeSeconds(seconds: number): string;
/** Only Kling 4.0 takes middle frames; Kling rejects middle_frame on Flash. */
export declare function supportsKling4MiddleFrames(model: unknown): boolean;
export declare function getKling4MiddleFramesModelError(model: unknown): string | undefined;
export type Kling4MiddleFramesIssue = {
    code: "duplicate_time";
    index: number;
    seconds: number;
} | {
    code: "time_out_of_range";
    index: number;
} | {
    code: "too_many_images";
} | {
    code: "unsupported_model";
};
/**
 * The one middle-frame rule set: the backend, both tools and both video
 * panels read it, each wording the issue for its own audience.
 */
export declare function getKling4MiddleFramesIssue(input: {
    durationSeconds: number;
    middleFrames: readonly {
        atSeconds: unknown;
    }[];
    imageInputCount?: number;
    model: unknown;
}): Kling4MiddleFramesIssue | undefined;
export declare function getKling4MiddleFramesError(input: {
    durationSeconds: number;
    middleFrames: readonly {
        atSeconds: unknown;
    }[];
    imageInputCount?: number;
    model: unknown;
}): string | undefined;
/** A new middle frame starts in the middle of the widest gap between frames. */
export declare function suggestKling4KeyframeSeconds(durationSeconds: number, takenSeconds: readonly number[]): number;
/**
 * Keeps middle frames where they were in the clip when its duration changes:
 * each time scales with the clip, then frames stay a tenth apart and inside it.
 */
export declare function rescaleKling4MiddleFrames<T extends {
    atSeconds: number;
}>(frames: readonly T[], fromDurationSeconds: number, toDurationSeconds: number): T[];
export declare function sortKling4MiddleFrames<T extends {
    atSeconds: number;
}>(frames: readonly T[]): T[];
/**
 * The prompt Kling receives: a keyframe timeline naming every frame by its
 * content id, then the caller's prompt. Unchanged without middle frames.
 */
export declare function buildKling4Prompt(input: {
    durationSeconds: number;
    hasFirstFrame: boolean;
    hasLastFrame: boolean;
    middleFrames?: readonly {
        atSeconds: number;
    }[];
    prompt: string;
}): string;
export declare function isKling4PromptWithinLimit(prompt: string): boolean;
export declare function kling4ReferenceVideoIssues(videos: readonly {
    name: string;
    mimeType?: string;
    width?: number;
    height?: number;
    durationSeconds?: number;
}[], model?: unknown): string[];
export declare function formatKling4ReferenceVideoIssues(issues: readonly string[], model?: unknown): {
    hint: string;
    message: string;
};
export declare const KLING_MAX_IMAGE_BYTES: number;
export declare const KLING_SUPPORTED_IMAGE_MIME_TYPES: Set<string>;
export declare const KLING_SUPPORTED_IMAGE_EXTENSIONS: Set<string>;
export declare const KLING_CONVERTIBLE_IMAGE_MIME_TYPES: Set<string>;
export declare const KLING_CONVERTIBLE_IMAGE_EXTENSIONS: Set<string>;
export declare const KNOWN_KLING_IMAGE_EXTENSIONS: Set<string>;
export type KlingImageFormatStatus = "supported" | "unknown" | "unsupported";
/**
 * Classifies image metadata for Kling 3.0 / 4.x, which accept only JPG and PNG.
 * Unknown legacy or extensionless names stay admissible; explicit unsupported
 * MIME types (including WebP bytes saved with a .png/.jpg filename) or known
 * non-JPG/PNG extensions fail closed before quoting or upload.
 */
export declare function getKlingImageFormatStatus(input: {
    filename?: string;
    mimeType?: string;
}): KlingImageFormatStatus;
/**
 * Reports whether an image's declared format is one of the raster/vector
 * formats (WebP, GIF, TIFF, AVIF, SVG) that backend reference preparation can
 * transparently normalize to JPG/PNG for Kling. Non-decodable formats such as
 * HEIC/HEIF and BMP return false so pre-quote validation still fails fast.
 */
export declare function isKlingConvertibleImage(input: {
    filename?: string;
    mimeType?: string;
}): boolean;
export interface KlingInputImage {
    mimeType?: string;
    name: string;
}
export declare function klingInputImageIssues(inputs: {
    firstFrame?: KlingInputImage;
    lastFrame?: KlingInputImage;
    middleFrames?: readonly (KlingInputImage | undefined)[];
    refImages?: readonly KlingInputImage[];
}): string[];
export declare function formatKlingInputImageIssues(issues: readonly string[], model?: unknown): {
    hint: string;
    message: string;
};
