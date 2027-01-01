import { type Microseconds, type CaptionSourceBinding, type TranslationSourceBinding, type TimelineCaptionStyle, type TimelineCaptionTextStyleRange } from "./5e8c189cd30e67a3ba0eb14d";
export interface MemoryCaptionToken {
    displayReplacementHead?: boolean;
    displayReplacementTail?: boolean;
    end: Microseconds;
    hidden?: boolean | null;
    highlight?: boolean;
    id: string;
    languageCode?: string | null;
    lineIndex?: number;
    /** Authored grouping identity, independent of regenerated Card IDs. */
    manualGroupId?: string;
    rawText?: string;
    sourceBindings?: CaptionSourceBinding[];
    /** Occurrence address for a token without a saved media-time range. */
    sourceOccurrenceId?: string;
    sourceTokenIds?: string[] | null;
    speaker?: string;
    start: Microseconds;
    text: string;
    timingSource?: "aligned" | "manual" | "measured";
    translationSource?: TranslationSourceBinding;
}
export interface MemoryCaptionCard {
    /** Optional bilingual pair/group ID shared between primary card(s) and their paired secondary card. */
    bilingualPairId?: string;
    detached?: boolean;
    end: Microseconds;
    height?: number;
    hidden?: boolean;
    id: string;
    left?: number;
    locked?: boolean;
    /** On a translated/secondary card: IDs of the paired primary card(s) (1 for 1:1, N for N:1 word-by-word). */
    pairedPrimaryCardIds?: string[];
    /** On a translated/secondary card: fingerprint of the paired primary text at translation/sync time. */
    pairedPrimaryTextHash?: string;
    start: Microseconds;
    style?: TimelineCaptionStyle;
    textStyleRanges?: TimelineCaptionTextStyleRange[];
    timingEdited?: boolean;
    /** Manual start/end offset relative to the card's natural source-binding anchor. */
    timingOffset?: {
        end: Microseconds;
        start: Microseconds;
    };
    tokens: MemoryCaptionToken[];
    top?: number;
    translationSource?: TranslationSourceBinding;
    width?: number;
}
export interface MemoryCaptionTrack {
    /** Explicit user toggle on a secondary/translated track: auto-retranslate paired cards when primary cards are edited. */
    bilingualSyncEnabled?: boolean;
    cards: MemoryCaptionCard[];
    generationScope?: "bound-items";
    height?: number;
    id: string;
    languageCode?: string | null;
    left?: number;
    locked?: boolean;
    migrationBaseline?: {
        assetIds: string[];
        inputFingerprint: string;
        requiresRebase?: boolean;
        version: 1;
        wordCount: number;
    };
    name?: string;
    sourceFilter?: {
        includeHiddenTracks?: true;
        includeMuted?: true;
    };
    sourceTrackId: string | null;
    style?: TimelineCaptionStyle & {
        preset?: string;
    };
    suppressedTokenIds?: string[];
    top?: number;
    translationAssetIds?: string[];
    visible?: boolean;
    width?: number;
}
export type MemoryCaptionTracks = MemoryCaptionTrack[];
//# sourceMappingURL=captions.d.ts.map