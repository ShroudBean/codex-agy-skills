import type { AudioChannelMapping, AudioChannelStrip } from "./ed99598b5ca0106dd4ad97ab";
import type { MediaProcessingConfiguration } from "./86719c2172067a73f5663547";
import type { AutomaticColor } from "./850181ce03c5cd62e1e804e1";
import type { ItemAudioControls } from "./667c501562fbb9d320aefb8e";
import type { MaskGroupModel } from "./6e83a9a52b20717af04859b7";
import type { ItemStabilization } from "./2b61867b3828867c254cf2ae";
import type { ColorCorrection, FilmLook } from "./9fc5e869a8c3002c9836e8e9";
import type { AppearanceKind } from "./59e183b5998478e592ba4402";
import type { AppearanceSettings } from "./1da0b267c9bc7ebab4e064c2";
import type { ProcessingCapabilityItem } from "./1c5f9fb567aa871b48d2e581";
import type { JsonValue } from "./f7fb899fef59157bfa72fb3e";
import type { Frame, Microseconds, OptionalProperties } from "./f7fb899fef59157bfa72fb3e";
import type { PixelBlendingMode } from "./4bcab05553e4c69b6e288858";
import type { Animation } from "./91db4195109d2ccb74dd1179";
import type { CaptionPunctuationMode, TimelineCaptionStyle } from "./05bb2c3a768a0feae07f13e2";
import type { MotionGraphicAttributeOverrides } from "./6d09223f4514583401f7cad8";
import type { EnhancedTextFields } from "./415848af2938797123f13662";
export interface BaseItemModel {
    /** Optional editor-owned timeline clip color token; omitted when default. */
    clipColor?: string;
    durationFrames: Frame;
    enabled?: boolean;
    id: string;
    startFrame: Frame;
}
export interface CropControl {
    bottom: number;
    enabled: boolean;
    left: number;
    right: number;
    top: number;
}
export interface CompositeControl {
    blendingMode: PixelBlendingMode;
    borderRadius: number;
    enabled: boolean;
    opacity: number;
}
/** Item audio level in dB; zero is the original level. */
export interface VolumeControl {
    enabled: boolean;
    level: number;
}
export interface TransformControl {
    enabled: boolean;
    flipHorizontal?: boolean;
    flipVertical?: boolean;
    height: number;
    left: number;
    rotation: number;
    top: number;
    width: number;
}
export interface ItemAppearance {
    enabled: boolean;
    settings: AppearanceSettings;
}
type StoredColorCorrection = ColorCorrection & {
    readonly automaticColor?: AutomaticColor | null;
};
export interface ItemColorGrade {
    corrections: StoredColorCorrection[];
    enabled: boolean;
    filmLook?: FilmLook;
}
export interface BasePixelItemModel extends BaseItemModel {
    animation?: Animation;
    colorGrade?: ItemColorGrade;
    composite?: CompositeControl;
    fadeInDurationFrames: Frame;
    fadeOutDurationFrames: Frame;
    mask?: MaskGroupModel;
    transform: TransformControl;
}
export type BaseCaptionsItemModel = Omit<BasePixelItemModel, "clipColor" | "durationFrames" | "enabled" | "fadeInDurationFrames" | "fadeOutDurationFrames" | "startFrame" | "transform" | "animation"> & TimelineCaptionStyle & {
    assetId: string;
    chineseScript?: "original" | "simplified" | "traditional";
    height: number;
    left: number;
    preset?: string;
    punctuationMode: CaptionPunctuationMode;
    rotation: number;
    top: number;
    type: "captions";
    width: number;
};
export type AudioPitchMode = "changePitch" | "preservePitch";
export type AudioDuckingPreset = "tight" | "natural" | "smooth";
export type AudioDucking = {
    role: "anchor";
} | {
    attackMs?: number;
    duckDepthDb?: number;
    holdMs?: number;
    lookaheadMs?: number;
    preset?: AudioDuckingPreset;
    releaseMs?: number;
    role: "follower";
};
export interface BaseTrackModel {
    audioDucking?: AudioDucking | null;
    channelStrip?: AudioChannelStrip;
    hidden?: boolean;
    id: string;
    locked?: boolean;
    muted?: boolean;
    order: number;
    type: "audio" | "unknown" | "video";
}
export interface SpeedCurvePoint {
    /** Source time advanced per unit of output time; 1 is original speed. */
    rate: number;
    /** Absolute position in the source asset, in microseconds (not clip-relative). */
    sourceTimestamp: Microseconds;
}
export interface SpeedCurve {
    interpolation: "linear" | "smooth";
    mode: "curve";
    points: SpeedCurvePoint[];
}
/** Omission means original speed (1×). Modes never multiply or override each other. */
export type MediaSpeed = {
    mode: "constant";
    rate: number;
} | SpeedCurve;
/** Authored media speed plus whether that authored value currently takes effect. */
export type MediaSpeedControl = MediaSpeed & {
    enabled: boolean;
};
export interface TimeMapPoint {
    source: Microseconds;
    time: Microseconds;
}
export interface AudioItemView {
    beats?: "off" | "all" | "downbeats";
}
export type { AudioChannelMapping, AudioChannelStrip };
export interface BaseAudioItemModel extends BaseItemModel, ItemAudioControls {
    animation?: Animation;
    assetId: string;
    audioPitchMode: AudioPitchMode;
    /** Omit to follow the primary audio stream. */
    channelMapping?: AudioChannelMapping;
    direction?: "forward" | "reverse";
    fadeInDurationFrames: Frame;
    fadeOutDurationFrames: Frame;
    processing?: MediaProcessingConfiguration;
    sourceIn: Microseconds;
    speed?: MediaSpeedControl;
    trackId: string;
    type: "audio";
    view?: AudioItemView;
    volume?: VolumeControl;
}
export type StoredAudioItemModel = OptionalProperties<BaseAudioItemModel, "audioPitchMode" | "fadeInDurationFrames" | "fadeOutDurationFrames" | "speed">;
export interface BaseGifItemModel extends BasePixelItemModel {
    appearance?: Partial<Record<AppearanceKind, ItemAppearance>>;
    assetId: string;
    crop?: CropControl;
    keepAspectRatio: boolean;
    sourceIn: Microseconds;
    speed?: MediaSpeedControl;
    stabilization?: ItemStabilization;
    trackId: string;
    type: "gif";
}
export type StoredGifItemModel = OptionalProperties<BaseGifItemModel, "fadeInDurationFrames" | "fadeOutDurationFrames" | "speed">;
export interface BaseImageItemModel extends BasePixelItemModel {
    appearance?: Partial<Record<AppearanceKind, ItemAppearance>>;
    assetId: string;
    crop?: CropControl;
    keepAspectRatio: boolean;
    trackId: string;
    type: "image";
}
export type StoredImageItemModel = OptionalProperties<BaseImageItemModel, "fadeInDurationFrames" | "fadeOutDurationFrames">;
export interface BaseMotionGraphicItemModel extends BasePixelItemModel {
    assetId: string;
    attributeOverrides: MotionGraphicAttributeOverrides | null;
    capabilities?: ProcessingCapabilityItem[];
    crop?: CropControl;
    keepAspectRatio: boolean;
    playbackRate: number;
    propertyOverrides: Record<string, JsonValue> | null;
    trackId: string;
    type: "motion-graphic";
}
export type StoredMotionGraphicItemModel = OptionalProperties<BaseMotionGraphicItemModel, "fadeInDurationFrames" | "fadeOutDurationFrames" | "playbackRate">;
export interface BaseSolidItemModel extends BasePixelItemModel {
    color: string;
    keepAspectRatio: boolean;
    trackId: string;
    type: "solid";
}
export type StoredSolidItemModel = OptionalProperties<BaseSolidItemModel, "fadeInDurationFrames" | "fadeOutDurationFrames">;
export interface BaseSvgItemModel extends BasePixelItemModel {
    assetId: string;
    crop?: CropControl;
    keepAspectRatio: boolean;
    trackId: string;
    type: "svg";
}
export type StoredSvgItemModel = OptionalProperties<BaseSvgItemModel, "fadeInDurationFrames" | "fadeOutDurationFrames">;
export type TextItemAlignment = "center" | "left" | "right";
export interface TextItemBackground {
    borderRadius: number;
    color: string;
    horizontalPadding: number;
}
export interface TextItemFontStyle {
    variant: string;
    weight: string;
}
export type TextItemDirection = "ltr" | "rtl";
export interface BaseTextItemModel extends BasePixelItemModel, EnhancedTextFields {
    align: TextItemAlignment;
    background: TextItemBackground | null;
    color: string;
    direction: TextItemDirection;
    fontFamily: string;
    fontSize: number;
    fontStyle: TextItemFontStyle;
    letterSpacing: number;
    lineHeight: number;
    resizeOnEdit: boolean;
    strokeColor: string;
    strokeWidth: number;
    text: string;
    trackId: string;
    type: "text";
}
/**
 * Stored text items reference their template instead of inlining the layout
 * tree. `templateId` identifies a project-local template file Asset; `propertyOverrides` keeps
 * the text the user changed.
 */
export interface StoredTextTemplateRef {
    propertyOverrides?: Record<string, string>;
    templateId: string;
}
export type StoredTextItemModel = OptionalProperties<Omit<BaseTextItemModel, "template">, "fadeInDurationFrames" | "fadeOutDurationFrames"> & {
    template?: StoredTextTemplateRef | null;
};
export interface BaseVideoItemModel extends BasePixelItemModel {
    appearance?: Partial<Record<AppearanceKind, ItemAppearance>>;
    assetId: string;
    crop?: CropControl;
    direction?: "forward" | "reverse";
    keepAspectRatio: boolean;
    processing?: MediaProcessingConfiguration;
    sourceIn: Microseconds;
    speed?: MediaSpeedControl;
    stabilization?: ItemStabilization;
    trackId: string;
    type: "video";
}
export type StoredVideoItemModel = OptionalProperties<BaseVideoItemModel, "fadeInDurationFrames" | "fadeOutDurationFrames" | "speed">;
interface BaseTransitionItemModel<Type extends string> {
    assetId: string;
    durationFrames: Frame;
    enabled: boolean;
    id: string;
    incomingItemId: string;
    outgoingItemId: string;
    propertyOverrides: Record<string, JsonValue>;
    trackId: string | null;
    type: Type;
}
export type BasePixelTransitionItemModel = BaseTransitionItemModel<"pixel-transition"> & {
    animation?: Animation;
};
export type BaseAudioTransitionItemModel = BaseTransitionItemModel<"audio-transition">;
