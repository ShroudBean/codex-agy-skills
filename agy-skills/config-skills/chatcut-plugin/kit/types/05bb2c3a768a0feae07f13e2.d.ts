import type { Microseconds } from "./f7fb899fef59157bfa72fb3e";
import type { RenderProcessingCapability } from "./1c5f9fb567aa871b48d2e581";
import type { TextAnchorPoint, TextDecoration, TextStyleRange, TextTemplateAnchor, TextTemplateNode, TextTemplateProperty } from "./415848af2938797123f13662";
export interface CaptionTextTemplateReferenceAnchor {
    matchSize?: "both" | "height" | "none" | "width";
    offsetX?: number;
    offsetY?: number;
    selfPoint: TextAnchorPoint;
    targetPoint: TextAnchorPoint;
    toNodeId: string;
}
export type CaptionTextTemplateNode = TextTemplateNode<CaptionTextTemplateReferenceAnchor | TextTemplateAnchor>;
export interface CaptionTextTemplateProperty extends TextTemplateProperty {
    color?: string;
    decor?: TextDecoration;
    fontFamily?: string;
    fontSize?: number;
    fontWeight?: string;
    styleRanges?: TextStyleRange[];
}
export interface CaptionTextTemplateLayout {
    properties: CaptionTextTemplateProperty[];
    root: CaptionTextTemplateNode;
    templateId?: string | null;
}
export interface CaptionCssAnimationKeyframe {
    clipPath?: string;
    offset: number;
    opacity?: number;
    transform?: {
        rotate?: number;
        scale?: number;
        translateX?: string;
        translateY?: string;
    };
}
export interface CaptionCssAnimationPhase {
    durationMs: number;
    easing?: string;
    keyframes: CaptionCssAnimationKeyframe[];
}
export interface CaptionHighlightCarryOver {
    durationMs: number;
    easing?: string;
}
export interface CaptionCssAnimation {
    enter?: CaptionCssAnimationPhase;
    exit?: CaptionCssAnimationPhase;
}
export interface TimelineCaptionBackground {
    animation?: "bounce" | "fade" | "none" | "slide" | null;
    borderRadius?: number;
    color: string;
    opacity?: number;
    paddingX?: number;
    paddingY?: number;
    radius?: number;
    shadow?: string | null;
}
export type CaptionPunctuationMode = "all" | "default" | "none";
export type CaptionWritingMode = "horizontal-tb" | "vertical-lr" | "vertical-rl";
export interface CaptionTemplate {
    capabilities?: Array<Omit<RenderProcessingCapability<"motion-graphic">, "enabled"> & {
        enabled?: boolean;
    }>;
    path: string;
    properties?: Record<string, unknown>;
    runtime: "html" | "remotion";
}
export interface CaptionReveal {
    mode: "all" | "progressive";
    unit: "word";
}
export interface CaptionTokenStyle {
    animation?: CaptionCssAnimation | null;
}
export interface CaptionActiveStyle extends CaptionTokenStyle {
    background?: TimelineCaptionBackground | null;
    color?: string;
}
export interface TimelineCaptionStyle {
    activeToken?: CaptionActiveStyle;
    align?: "center" | "left" | "right";
    backgroundColor?: string;
    backgroundOpacity?: number;
    backgroundRadius?: number;
    chineseScript?: "original" | "simplified" | "traditional";
    color?: string;
    decor?: Pick<TextDecoration, "strokes" | "shadows"> | null;
    decorationSlot?: Record<string, unknown> | null;
    direction?: "auto" | "ltr" | "rtl";
    displayMode?: "single" | "stacked" | null;
    fontFallbacks?: string[] | null;
    fontFamily?: string;
    fontSize?: number;
    fontStyle?: string | {
        italic?: boolean;
        variant?: string;
        weight?: number | string;
    };
    fontWeight?: number | string;
    highlightColors?: string[] | null;
    highlightUnit?: "line" | "off" | "word";
    letterSpacing?: number;
    lineHeight?: number;
    maxCharactersPerLine?: number | null;
    maxLines?: number;
    normalBackground?: TimelineCaptionBackground | null;
    opacity?: number;
    pacing?: "auto" | "phrase" | "word";
    padding?: number;
    punctuationMode?: CaptionPunctuationMode;
    reveal?: CaptionReveal;
    rotation?: number;
    shadowStrength?: number;
    stackedActiveOnTop?: boolean | null;
    /** Static emphasis for the existing stacked-row selection behavior. */
    stackedActiveStyle?: Pick<CaptionActiveStyle, "color" | "background">;
    stackedGap?: number | null;
    stackedLineTiltDeg?: {
        active: number;
        normal: number;
    } | null;
    strokeColor?: string;
    strokeOpacity?: number;
    strokeWidth?: number;
    template?: CaptionTemplate | null;
    textShadow?: string;
    textTransform?: "none" | "uppercase";
    token?: CaptionTokenStyle;
    verticalAlign?: "center" | "flex-end" | "flex-start";
    wordGlow?: Record<string, unknown> | null;
    wordsPerPage?: number | null;
    writingMode?: CaptionWritingMode;
}
export interface TimelineCaptionTextStyle {
    backgroundColor?: string;
    color?: string;
    decor?: TextDecoration | null;
    fontFamily?: string;
    fontSizeScale?: number;
    fontStyle?: "italic" | "normal";
    fontWeight?: string;
    strokeColor?: string;
    strokeWidth?: number;
    template?: CaptionTextTemplateLayout | null;
    textDecoration?: "none" | "underline";
    textShadow?: string;
}
export interface TimelineCaptionTextStyleRange {
    emphasis?: boolean;
    endOffset: number;
    id: string;
    lineIndex: number;
    selectedText: string;
    startOffset: number;
    style: TimelineCaptionTextStyle;
}
export interface TimelineCaptionTextStyleSegment {
    endOffset: number;
    startOffset: number;
    style: TimelineCaptionTextStyle;
}
export interface TimelineCaptionToken {
    end: Microseconds;
    highlight: boolean;
    id: string;
    languageCode?: string | null;
    lineIndex: number;
    start: Microseconds;
    text: string;
}
export interface TimelineCaptionLayout {
    height: number;
    left: number;
    opacity?: number;
    rotation?: number;
    top: number;
    width: number;
    zIndex?: number;
}
export interface TimelineCaptionCard {
    cardId: string;
    end: Microseconds;
    id: string;
    layout: TimelineCaptionLayout;
    start: Microseconds;
    style: TimelineCaptionStyle;
    tokens: TimelineCaptionToken[];
    tokenTextStyleSegments?: TimelineCaptionTextStyleSegment[][];
    trackId: string;
}
/** A word's relationship to one occurrence of a media clip. */
export interface CaptionSourceBinding {
    occurrenceId: string;
    sourceEnd: Microseconds;
    sourceStart: Microseconds;
    sourceTokenIds: string[];
}
export interface RenderCaptionToken {
    displayReplacementHead?: boolean;
    displayReplacementTail?: boolean;
    end: Microseconds;
    hidden?: boolean | null;
    highlight?: boolean;
    id: string;
    languageCode?: string | null;
    lineIndex?: number;
    rawText?: string;
    sourceTokenIds?: string[] | null;
    start: Microseconds;
    text: string;
    timingSource?: "aligned" | "manual" | "measured";
}
export interface RenderCaptionCard {
    end: Microseconds;
    height?: number;
    hidden?: boolean;
    id: string;
    left?: number;
    start: Microseconds;
    style?: TimelineCaptionStyle;
    textStyleRanges?: TimelineCaptionTextStyleRange[];
    tokens: RenderCaptionToken[];
    top?: number;
    width?: number;
}
