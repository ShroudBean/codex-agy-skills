import type { MemoryAudioItemModel, MemoryVideoItemModel } from "./2d7f1fb36c24f432cea07e75";
import { type Microseconds } from "./a10585f1be626e38cbc46b85";
/** Presentation bounds in the owning media's source coordinates. */
export interface CaptionSourceTimeRange {
    occurrenceId: string;
    sourceStart: Microseconds;
    sourceEnd: Microseconds;
    /** Padding survives until a source trim crosses this original edge. */
    startTrimLimit?: Microseconds;
    endTrimLimit?: Microseconds;
}
export interface CaptionSourceClock {
    sourceStart: Microseconds;
    sourceEnd: Microseconds;
    toSource(timestamp: Microseconds): Microseconds;
    toTimeline(timestamp: Microseconds): Microseconds;
}
export interface CaptionTimelineRange {
    start: Microseconds;
    end: Microseconds;
}
/** Half-open frame range whose rounded microsecond samples fall inside the card. */
export declare function captionVisibleFrames(card: CaptionTimelineRange, fps: number): {
    startFrame: import("./a10585f1be626e38cbc46b85").Frame;
    endFrame: import("./a10585f1be626e38cbc46b85").Frame;
    durationFrames: import("./a10585f1be626e38cbc46b85").Frame;
};
export type CaptionSourceTimeProjection = {
    kind: "outside";
} | {
    kind: "unavailable";
    occurrenceId: string;
} | {
    kind: "range";
    range: CaptionTimelineRange;
    sourceStart: Microseconds;
    sourceEnd: Microseconds;
};
type ClockItem = Pick<MemoryAudioItemModel | MemoryVideoItemModel, "durationFrames" | "sourceIn" | "speed" | "startFrame">;
/** The interval clock is increasing, as in sourceTimeAtOutput, not a read sample. */
export declare function createCaptionSourceClock(item: ClockItem, frameRate: number): CaptionSourceClock;
/** Reuse source timing bounds when only a clip's timeline startFrame moved. */
export declare function shiftCaptionSourceClock(previous: CaptionSourceClock, item: ClockItem, frameRate: number): CaptionSourceClock;
/** Exact integer microsecond delta when two clocks share identical source timing. */
export declare function captionClockShiftDelta(before: CaptionSourceClock, after: CaptionSourceClock): Microseconds | null;
export declare function captureCaptionSourceTime(occurrenceId: string, range: CaptionTimelineRange, clock: CaptionSourceClock): CaptionSourceTimeRange;
/** Source membership does not depend on the Timeline placement of its clock. */
export declare function isCaptionSourceTimeVisible(range: CaptionSourceTimeRange, clocks: ReadonlyMap<string, CaptionSourceClock>): boolean;
export declare function projectCaptionSourceTime(range: CaptionSourceTimeRange, clocks: ReadonlyMap<string, CaptionSourceClock>): CaptionSourceTimeProjection;
/** Sub-microsecond float drift (e.g. 30fps fractional frame duration vs rounded µs) on a clipped edge is not a timing edit. */
export declare function sameClippedCaptionEndpoint(a: Microseconds, b: Microseconds, clipped: boolean): boolean;
/** Keep the authored endpoint when the user leaves a clipped endpoint alone. */
export declare function editCaptionSourceTime(source: CaptionSourceTimeRange, shown: CaptionTimelineRange, edited: CaptionTimelineRange, clock: CaptionSourceClock): CaptionSourceTimeRange;
export {};
//# sourceMappingURL=caption-time.d.ts.map