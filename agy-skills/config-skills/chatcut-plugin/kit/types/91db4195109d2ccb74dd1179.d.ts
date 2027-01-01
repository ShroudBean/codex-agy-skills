import type { JsonValue } from "./f7fb899fef59157bfa72fb3e";
export type EasingFamily = "quad" | "cubic" | "quart" | "quint" | "sine" | "expo" | "circ" | "back" | "elastic" | "bounce";
export type EasingPreset = "linear" | "ease" | "ease-in" | "ease-out" | "ease-in-out" | `ease-${"in" | "out" | "in-out"}-${EasingFamily}`;
export type CubicBezierEasing = {
    type: "cubic-bezier";
    x1: number;
    x2: number;
    y1: number;
    y2: number;
};
export type KeyframeEasing = EasingPreset | "step" | CubicBezierEasing;
export interface KeyframePoint<T> {
    easing?: KeyframeEasing;
    time: T;
    value: JsonValue;
}
export declare const EASING_FAMILIES: readonly ["quad", "cubic", "quart", "quint", "sine", "expo", "circ", "back", "elastic", "bounce"];
export declare const EASING_PRESETS: readonly EasingPreset[];
export interface KeyframeTrack {
    points: KeyframePoint<number>[];
    timing: "microseconds" | "progress";
}
export interface Animation {
    tracks: Record<string, KeyframeTrack>;
}
export type AnimationValueKind = "number" | "vector" | "color";
/** A step easing holds the left value until the next keyframe. */
export declare function isStepEasing(easing: KeyframeEasing | undefined): boolean;
export type AnimationColor = [number, number, number, number];
/** Explicit sRGB formats shared with native animation; never coerces invalid text. */
export declare function parseAnimationColor(value: unknown): AnimationColor | null;
export declare function animationValueKind(value: JsonValue): AnimationValueKind | null;
/**
 * The segment that starts at this point keeps its value: the easing is a hold,
 * or the value has no interpolatable kind. Numbers, numeric vectors of any
 * length and colors interpolate; everything else holds until the next point.
 */
export declare function holdsUntilNextPoint(point: {
    easing?: KeyframeEasing;
    value: JsonValue;
}): boolean;
