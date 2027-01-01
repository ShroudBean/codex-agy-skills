import { type MediaInputColor, type Microseconds, type MediaStreamInfo, type AudioStreamInfo, type AudioEffectAssetModel, type MediaGifInfo, type MediaImageInfo, type MotionGraphicAnalysis, type ProcessingCapabilityDeclaration, type AssetPropertyModel, type BasePixelEffectAssetModel, type BasePixelTransitionAssetModel, type AudioTransitionAssetModel, type BaseAudioTransitionAssetModel } from "./5e8c189cd30e67a3ba0eb14d";
import { type MemoryFileAssetBase, type MemoryAssetBase, type MemoryFileAssetModel } from "./2d7f1fb36c24f432cea07e75";
export interface MemoryMediaAssetBase extends MemoryFileAssetBase {
    contentSha256?: string;
}
/** Container duration can differ from the selected video track's extent. */
export type MemoryStreamInfo = MediaStreamInfo & {
    containerDuration?: Microseconds;
    /** Complete source facts; audioStreams is the usable editor summary. */
    sourceAudioStreams?: AudioStreamInfo[];
};
export type MemoryImageInfo = Omit<MediaImageInfo, "hasAlpha"> & {
    hasAlpha: boolean | null;
};
export type MemoryGifInfo = Omit<MediaGifInfo, "hasAlpha"> & {
    hasAlpha: boolean | null;
};
export interface MemoryAudioAssetModel extends MemoryMediaAssetBase {
    duration: Microseconds;
    mediaInfo?: MemoryStreamInfo;
    type: "audio";
}
export type MemoryAudioEffectAssetModel = MemoryAssetBase & AudioEffectAssetModel & {
    description: string;
    type: "audio-effect";
    /** Runtime-only marker for synthesized unknown-material placeholders; never serialized. */
    unknownMaterialPlaceholder?: true;
};
export interface MemoryCaptionsAssetModel extends MemoryMediaAssetBase {
    duration: Microseconds;
    type: "captions";
}
export interface MemoryGifAssetModel extends MemoryMediaAssetBase, MediaInputColor {
    duration: Microseconds;
    height: number;
    mediaInfo?: MemoryGifInfo;
    type: "gif";
    width: number;
}
export interface MemoryImageAssetModel extends MemoryMediaAssetBase, MediaInputColor {
    height: number;
    mediaInfo?: MemoryImageInfo;
    type: "image";
    width: number;
}
export interface MemoryLutAssetModel extends MemoryMediaAssetBase {
    type: "lut";
}
export interface MemoryMotionGraphicAssetModel extends MemoryAssetBase {
    analysis?: MotionGraphicAnalysis;
    capabilities?: ProcessingCapabilityDeclaration<"motion-graphic">[];
    description: string;
    duration: Microseconds;
    height: number;
    metadata?: Record<string, unknown> | null;
    path: string;
    properties?: AssetPropertyModel[] | null;
    runtime: "html" | "remotion";
    type: "motion-graphic";
    width: number;
}
export interface MemoryPixelEffectAssetModel extends MemoryAssetBase, BasePixelEffectAssetModel {
    description: string;
    path?: string;
    properties?: AssetPropertyModel[] | null;
    type: "pixel-effect";
    /** Runtime-only marker for synthesized unknown-material placeholders; never serialized. */
    unknownMaterialPlaceholder?: true;
}
export interface MemorySvgAssetModel extends MemoryMediaAssetBase {
    height: number;
    mediaInfo?: MemoryImageInfo;
    type: "svg";
    width: number;
}
export interface MemoryPixelTransitionAssetModel extends MemoryAssetBase, BasePixelTransitionAssetModel {
    description: string;
    path?: string;
    properties?: AssetPropertyModel[] | null;
    type: "pixel-transition";
    /** Runtime-only marker for synthesized unknown-material placeholders; never serialized. */
    unknownMaterialPlaceholder?: true;
}
export type MemoryAudioTransitionAssetModel = MemoryAssetBase & ((AudioTransitionAssetModel & {
    description: string;
    /** Runtime-only marker for synthesized unknown-material placeholders; never serialized. */
    unknownMaterialPlaceholder?: true;
}) | (BaseAudioTransitionAssetModel & {
    description: string;
    path?: never;
    properties?: never;
    unknownMaterialPlaceholder?: never;
}));
export interface MemoryVideoSourceGeometry {
    mediaInfo?: MemoryStreamInfo;
    rotation?: 0 | 90 | 180 | 270;
    /** Raw encoded dimensions, before sample aspect ratio and display rotation. */
    codedHeight: number;
    codedWidth: number;
    /** Native square-pixel display dimensions from container metadata (no override). */
    nativeHeight: number;
    nativeWidth: number;
    /** Container sample aspect ratio string (e.g. "1:1", "2:1", "4:3"). */
    sampleAspectRatio?: string;
}
export interface MemoryVideoAssetModel extends MemoryMediaAssetBase, MediaInputColor {
    duration: Microseconds;
    fps?: number | null;
    hasAudio: boolean;
    height: number;
    /** Runtime probe flag: true when average and nominal stream frame rates diverge (VFR); never serialized. */
    isVfr?: boolean | null;
    mediaInfo?: MemoryStreamInfo;
    /** Stored video display ratio override; source facts remain in mediaInfo. */
    pixelAspectRatio?: number;
    /** Local playback proxy path. The stored asset converter deliberately omits it. */
    proxyPath?: string;
    /** Derived authoring geometry; never serialized as an independent resource. */
    sourceGeometry?: MemoryVideoSourceGeometry;
    type: "video";
    width: number;
}
export type MemoryAssetModel = MemoryFileAssetModel | MemoryAudioAssetModel | MemoryAudioEffectAssetModel | MemoryAudioTransitionAssetModel | MemoryCaptionsAssetModel | MemoryGifAssetModel | MemoryImageAssetModel | MemoryLutAssetModel | MemoryMotionGraphicAssetModel | MemoryPixelEffectAssetModel | MemoryPixelTransitionAssetModel | MemorySvgAssetModel | MemoryVideoAssetModel;
//# sourceMappingURL=assets.d.ts.map