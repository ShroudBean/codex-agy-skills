import { type AudioDucking, type AudioDuckingPreset, type BaseCaptionsItemModel, type BaseTrackModel, type BaseAudioItemModel, type BaseGifItemModel, type BaseImageItemModel, type BaseMotionGraphicItemModel, type BaseSolidItemModel, type BaseSvgItemModel, type BaseTextItemModel, type BaseVideoItemModel, type BasePixelTransitionItemModel, type BaseAudioTransitionItemModel } from "./5e8c189cd30e67a3ba0eb14d";
import { type MemoryCaptionTracks } from "./2d7f1fb36c24f432cea07e75";
export type MemoryCaptionsItemModel = BaseCaptionsItemModel & {
    captionTracks?: MemoryCaptionTracks;
    resourcePath?: string;
};
export type { AudioDuckingPreset };
export type TrackAudioDucking = AudioDucking;
export interface MemoryTrackModel extends Pick<BaseTrackModel, "audioDucking" | "channelStrip"> {
    /** Participation in automatic timeline edits, independent of playback and locking. */
    autoSelect?: boolean;
    hidden: boolean;
    id: string;
    items: string[];
    locked: boolean;
    /** Video-only flag. Audio tracks use channelStrip.muted. */
    muted?: boolean;
    name?: string | null;
    solo?: boolean;
    /** Participation in synchronized ripple edits, independent of Track locking. */
    syncLock?: boolean;
    type: "audio" | "video";
}
type MemoryTimelineItem<T extends {
    clipColor?: string;
    trackId: string;
}> = Omit<T, "trackId">;
export type MemoryAudioItemModel = MemoryTimelineItem<BaseAudioItemModel>;
export type MemoryGifItemModel = MemoryTimelineItem<BaseGifItemModel>;
export type MemoryImageItemModel = MemoryTimelineItem<BaseImageItemModel>;
export type MemoryMotionGraphicItemModel = MemoryTimelineItem<BaseMotionGraphicItemModel>;
export type MemorySolidItemModel = MemoryTimelineItem<BaseSolidItemModel>;
export type MemorySvgItemModel = MemoryTimelineItem<BaseSvgItemModel>;
export type MemoryTextItemModel = MemoryTimelineItem<BaseTextItemModel> & {
    templatePropertyOverrides?: Record<string, string>;
};
export type MemoryVideoItemModel = MemoryTimelineItem<BaseVideoItemModel>;
export type MemoryItemModel = MemoryAudioItemModel | MemoryGifItemModel | MemoryImageItemModel | MemoryMotionGraphicItemModel | MemorySolidItemModel | MemorySvgItemModel | MemoryTextItemModel | MemoryVideoItemModel;
export type MemoryCanvasItemModel = MemoryGifItemModel | MemoryImageItemModel | MemoryMotionGraphicItemModel | MemoryVideoItemModel;
export type MemoryPixelItemModel = Exclude<MemoryItemModel, MemoryAudioItemModel>;
export type MemoryPixelTransitionItemModel = BasePixelTransitionItemModel;
export type MemoryAudioTransitionItemModel = BaseAudioTransitionItemModel;
//# sourceMappingURL=items.d.ts.map