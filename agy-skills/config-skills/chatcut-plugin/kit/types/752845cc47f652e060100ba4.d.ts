import type { ProcessingCapabilityDeclaration } from "./1c5f9fb567aa871b48d2e581";
import type { JsonValue } from "./f7fb899fef59157bfa72fb3e";
import type { Microseconds } from "./f7fb899fef59157bfa72fb3e";
import type { AudioCapabilityDeclaration, PixelCapabilityDeclaration } from "./3bde9eaf4be1bdbd8a0b511b";
export interface PixelEffectCodeInput {
    assetId?: string;
    capabilities?: PixelCapabilityDeclaration[];
    kind: "pixel-effect";
    path: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
    runtime?: {
        kind: "web" | "html" | "remotion";
    };
}
export interface PixelTransitionCodeInput {
    assetId?: string;
    kind: "pixel-transition";
    path: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
    runtime?: {
        kind: "web" | "html" | "remotion";
    };
}
export interface AudioEffectCodeInput {
    assetId?: string;
    capabilities?: AudioCapabilityDeclaration[];
    kind: "audio-effect";
    path: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
}
export interface AudioTransitionCodeInput {
    assetId?: string;
    kind: "audio-transition";
    path: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
}
/** A script runtime failure surfaced by runtime validation. */
export interface CodeRuntimeValidationError {
    code: "invalid-request" | "mount-failed" | "render-failed" | "runtime-unavailable" | "validation-failed";
    message: string;
}
/** Runtime validation result shared by every script runtime kind. */
export type CodeRuntimeValidationResult = {
    ok: true;
    probes: Array<{
        timestamp: Microseconds;
    }>;
} | {
    error: CodeRuntimeValidationError;
    ok: false;
};
export type AudioEffectRuntimeValidationResult = CodeRuntimeValidationResult;
export type AudioTransitionRuntimeValidationResult = CodeRuntimeValidationResult;
/** Media resolved by the host for standalone validation and thumbnails. */
export interface MotionGraphicResource {
    contentSha256?: string;
    id: string;
    path: string;
    type: "gif" | "image" | "svg" | "video";
}
export interface MotionGraphicCodeInput {
    capabilities?: ProcessingCapabilityDeclaration<"motion-graphic">[];
    durationInSeconds: number;
    height: number;
    kind: "motion-graphic";
    path: string;
    properties?: unknown;
    propertyOverrides: Record<string, JsonValue> | null;
    resources: MotionGraphicResource[];
    runtime: "html" | "remotion";
    width: number;
}
export type MotionGraphicRuntimeValidationResult = CodeRuntimeValidationResult;
export type PixelEffectRuntimeValidationResult = CodeRuntimeValidationResult;
export type PixelTransitionRuntimeValidationResult = CodeRuntimeValidationResult;
