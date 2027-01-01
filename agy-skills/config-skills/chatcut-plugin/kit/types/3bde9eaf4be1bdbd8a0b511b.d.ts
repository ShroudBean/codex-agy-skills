import type { MaskGroupModel } from "./6e83a9a52b20717af04859b7";
import type { Frame, JsonValue, Microseconds } from "./f7fb899fef59157bfa72fb3e";
import type { Animation } from "./91db4195109d2ccb74dd1179";
import type { ProcessingCapabilityDeclaration, ProcessingCapabilityItem, ProcessingCapabilityFor } from "./1c5f9fb567aa871b48d2e581";
export type PixelProcessingCapability = ProcessingCapabilityFor<"pixel-effect">;
export type AudioProcessingCapability = ProcessingCapabilityFor<"audio-effect">;
export type PixelCapabilityDeclaration = ProcessingCapabilityDeclaration<"pixel-effect"> & {
    list?: {
        key: string;
        kind: string;
    };
};
export type AudioCapabilityDeclaration = ProcessingCapabilityDeclaration<"audio-effect">;
export type AudioCapabilityItem = ProcessingCapabilityItem;
export type PixelCapabilityItem = ProcessingCapabilityItem;
export type AudioEffectTargetModel = {
    itemId: string;
    kind: "item";
} | {
    kind: "master";
} | {
    kind: "track";
    trackId: string;
};
export type AudioEffectReference = {
    id: "reverb" | "de-esser" | "dynamic-equalizer";
    kind: "builtin";
} | {
    id: string;
    kind: "asset";
};
export interface BaseAudioEffectItemModel {
    capabilities?: AudioCapabilityItem[];
    enabled: boolean;
    id: string;
    propertyOverrides: Record<string, JsonValue>;
    reference: AudioEffectReference;
    sortOrder: number;
    target: AudioEffectTargetModel;
    type: "audio-effect";
}
export type PixelEffectReference = {
    id: "color-correction";
    kind: "builtin";
} | {
    id: string;
    kind: "asset";
};
export interface BasePixelEffectItemModel {
    animation?: Animation;
    capabilities?: PixelCapabilityItem[];
    durationFrames: Frame;
    enabled?: boolean;
    id: string;
    /** Inline Mask data owned by this Effect. */
    mask?: MaskGroupModel;
    propertyOverrides?: Record<string, JsonValue>;
    reference: PixelEffectReference;
    sortOrder?: number;
    startFrame: Frame;
    target: PixelEffectTargetModel;
    type: "pixel-effect";
}
/**
 * The source a processing result belongs to: content, configuration and the earliest
 * source timestamp it covers. A consumer drops the result when the frame it is
 * about to render no longer matches.
 */
export type ProcessingSourceBinding = {
    /** SHA-256 of the canonical result-changing processing configuration. */
    configurationSha256: string;
    contentSha256: string;
    minSourceTimestamp: Microseconds;
};
export type PixelEffectTargetModel = {
    kind: "track";
    trackId: string;
} | {
    itemId: string;
    kind: "item";
};
