import type { MemoryCaptionCard, MemoryCaptionToken, MemoryCaptionTrack, MemoryCaptionsItemModel } from "./2d7f1fb36c24f432cea07e75";
import { type Microseconds } from "./a10585f1be626e38cbc46b85";
import { type CaptionSourceClock, type CaptionSourceTimeRange, type CaptionTimelineRange } from "./48c33d01d39e91058503f97a";
type SourceRange = CaptionSourceTimeRange;
type UnplacedTiming = {
    kind: "unplaced";
};
type LiteralTiming = CaptionTimelineRange & {
    kind: "timeline";
};
type SourceTiming = {
    kind: "source";
    ranges: CaptionSourceTimeRange[];
};
/** Source bindings retain speech provenance; timing owns presentation coordinates. */
export type CaptionContentToken = Omit<MemoryCaptionToken, "start" | "end"> & {
    timing: UnplacedTiming | LiteralTiming | {
        kind: "source";
        ranges?: SourceRange[];
    };
};
export type CaptionContentCard = Omit<MemoryCaptionCard, "start" | "end" | "tokens"> & {
    timing: UnplacedTiming | LiteralTiming | SourceTiming;
    tokens: CaptionContentToken[];
};
export type CaptionContentTrack = Omit<MemoryCaptionTrack, "cards"> & {
    cards: CaptionContentCard[];
};
export type CaptionContentItem = Omit<MemoryCaptionsItemModel, "captionTracks"> & {
    captionTracks?: CaptionContentTrack[];
};
export interface CaptionContent {
    tracks: CaptionContentTrack[];
}
type Clocks = ReadonlyMap<string, CaptionSourceClock>;
export declare function captionTrackUsesTimelineTiming(track: Pick<MemoryCaptionTrack, "locked" | "sourceTrackId" | "generationScope">): boolean;
/** Write one reconciled editing view back; unchanged clipped times stay authored. */
export declare function writeCaptionContentCard(original: CaptionContentCard, shown: MemoryCaptionCard, edited: MemoryCaptionCard, clocks: Clocks, trackLocked?: boolean, derived?: boolean): CaptionContentCard;
export declare function captureCaptionContent(tracks: readonly MemoryCaptionTrack[], clocks: Clocks): CaptionContent;
export declare function captureCaptionContentCard(card: MemoryCaptionCard, clocks: Clocks, trackLocked: boolean): CaptionContentCard;
export type CaptionWordMetadata = Readonly<Omit<MemoryCaptionToken, "start" | "end">>;
/** Read text/provenance predicates without allocating timed word views. */
export declare function captionCardWordMetadata<T extends Pick<MemoryCaptionToken, "id">>(card: {
    readonly tokens: readonly T[];
}): readonly Readonly<Omit<T, "start" | "end">>[];
type CaptionCardShift = {
    offset: Microseconds;
    root: MemoryCaptionCard;
};
export declare function getCaptionCardShift(card: MemoryCaptionCard): Readonly<CaptionCardShift> | undefined;
/** Exact microsecond shift when `before` and `after` descend from the same projected card root. */
export declare function getCaptionCardShiftOffset(before: MemoryCaptionCard, after: MemoryCaptionCard): Microseconds | null;
export declare function projectCaptionContent(content: CaptionContent, clocks: Clocks, immutable?: boolean): MemoryCaptionTrack[];
export {};
//# sourceMappingURL=caption-content.d.ts.map