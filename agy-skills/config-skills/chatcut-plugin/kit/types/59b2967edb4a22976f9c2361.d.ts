import type { VideoGenerationModel } from "./54a44096bff65d171d507721";
type VideoFrameTaskMode = "edit" | "extend" | "generate";
export interface VideoFrameRatioMismatchIssue {
    hint: string;
    message: string;
}
/**
 * Returns true when this video route locks output framing to the governing
 * input frame even if the caller names a fixed ratio.
 */
export declare function isVideoFrameLockedAspectRoute(input: {
    hasFirstFrame: boolean;
    hasLastFrame: boolean;
    hasRefImages?: boolean;
    model: VideoGenerationModel;
    taskMode?: VideoFrameTaskMode;
}): boolean;
/**
 * Returns a factual mismatch issue when the caller explicitly requested a fixed
 * aspect ratio (for example `"9:16"`), the route instead locks output framing
 * to the input frame (`"adaptive"` or `null`), and the measured governing frame
 * has a materially different aspect ratio.
 */
export declare function getVideoFrameRatioMismatchIssue(input: {
    effectiveRatio?: null | string;
    firstFrame?: {
        height?: number;
        width?: number;
    } | null;
    lastFrame?: {
        height?: number;
        width?: number;
    } | null;
    model: VideoGenerationModel;
    requestedRatio?: string;
}): VideoFrameRatioMismatchIssue | undefined;
/**
 * Returns a factual warning when the caller explicitly requested a fixed aspect
 * ratio (for example `"9:16"`), the route instead locks output framing to the
 * input frame (`"adaptive"` or `null`), and the measured governing frame has a
 * materially different aspect ratio.
 */
export declare function describeVideoFrameRatioMismatch(input: {
    effectiveRatio?: null | string;
    firstFrame?: {
        height?: number;
        width?: number;
    } | null;
    lastFrame?: {
        height?: number;
        width?: number;
    } | null;
    model: VideoGenerationModel;
    requestedRatio?: string;
}): string | undefined;
export {};
