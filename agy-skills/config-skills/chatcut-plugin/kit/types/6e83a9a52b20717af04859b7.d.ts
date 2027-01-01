import type { ColorQualifier } from "./9c2ab66a7fb59b3da9a34802";
import type { RasterValue, PathPointModel } from "./ce5a8054789e11037f34d275";
import type { Animation, Frame, PixelProcessingCapability, PixelCapabilityItem } from "./5e8c189cd30e67a3ba0eb14d";
export type MaskOperation = "intersect" | "union" | "subtract" | "xor";
export type MaskMode = "set" | "coverage";
export declare const MASK_FEATHER_UNITS: readonly ["px", "percent"];
export type MaskFeatherUnit = (typeof MASK_FEATHER_UNITS)[number];
export declare const MASK_PREVIEW_MODES: readonly ["normal", "matte", "highlight"];
export type MaskPreviewMode = (typeof MASK_PREVIEW_MODES)[number];
export type MaskPreview = {
    mode: MaskPreviewMode;
    targetId: string;
};
export type MaskEditingState = {
    bypass: true;
    mode?: "normal";
} | {
    bypass: false;
    mode?: MaskPreviewMode;
};
type GeneratedMaskParameters = {
    feather: number;
    matteOffset: number;
};
export declare const MASK_KEY_CHANNELS: readonly ["rgb", "luma", "red", "green", "blue", "hue", "saturation", "lightness"];
export type MaskKeyChannel = (typeof MASK_KEY_CHANNELS)[number];
type MaskParameters = {
    chroma: {
        color?: string;
        feather?: number;
        matteOffset?: number;
        spill?: number;
    } & ({
        channel?: MaskKeyChannel;
        channelMax?: number;
        channelMin?: number;
        color: string;
        selection?: never;
        softness?: number;
        threshold: number;
    } | {
        channel?: never;
        selection: ColorQualifier;
        threshold?: never;
    });
    depth: {
        feather: number;
        matteOffset?: number;
        zMax: number;
        zMin: number;
    };
    ellipse: {
        center_x: number;
        center_y: number;
        feather: number;
        /** Unit for feather: logical pixels ("px", default) or percentage of min(width, height) ("percent"). */
        featherUnit?: MaskFeatherUnit;
        radius_x: number;
        radius_y: number;
        /** Clockwise rotation in degrees around (center_x, center_y); defaults to 0. */
        rotation?: number;
    };
    linear: {
        direction: number;
        stops: {
            opacity: number;
            position: number;
        }[];
    };
    object: GeneratedMaskParameters;
    pen: {
        feather: number;
        points: PathPointModel[];
    };
    portrait: GeneratedMaskParameters;
    rectangle: {
        center_x: number;
        center_y: number;
        corner_radius: number;
        feather: number;
        /** Unit for feather: logical pixels ("px", default) or percentage of min(width, height) ("percent"). */
        featherUnit?: MaskFeatherUnit;
        height: number;
        /** Clockwise rotation in degrees around (center_x, center_y); defaults to 0. */
        rotation?: number;
        width: number;
    };
    reference: {
        itemId: string;
    };
    text: {
        alignment: "left" | "center" | "right";
        fontFamily: string;
        fontSize: number;
        lineHeight: number;
        text: string;
        x: number | null;
        y: number | null;
    };
};
export type MaskKind = keyof MaskParameters;
type MaskRange = {
    durationFrames: Frame;
    startFrame: Frame;
};
export type MaskModel = {
    [K in MaskKind]: MaskRange & {
        enabled: boolean;
        id: string;
        invert: boolean;
        kind: K;
        operation: MaskOperation;
        parameters: MaskParameters[K];
    } & (K extends "portrait" | "object" | "depth" ? {
        capability?: PixelCapabilityItem;
    } : {
        capability?: never;
    });
}[MaskKind];
export type MaskPaintCorrectionModel = MaskRange & {
    enabled: boolean;
    id: string;
    invert: boolean;
    kind: "hand";
    parameters: {
        hardness: number;
        size: number;
        strength: number;
    };
    raster?: RasterValue;
};
export interface MaskStroke {
    color: string;
    dashGap: number;
    dashLength: number;
    dashOffset: number;
    placement: number;
    style: "none" | "solid" | "dashed";
    width: number;
}
export interface MaskGroupModel {
    alphaProcessing: "none" | "premultiply" | "unpremultiply";
    animation?: Animation;
    enabled: boolean;
    masks: MaskModel[];
    mode: MaskMode;
    paintCorrections: MaskPaintCorrectionModel[];
    stroke: MaskStroke;
    transparency: number;
}
export declare function maskCapability(mask: {
    kind: MaskKind | "hand";
}): PixelProcessingCapability | null;
export declare function maskConsumerId(targetId: string): string;
export {};
