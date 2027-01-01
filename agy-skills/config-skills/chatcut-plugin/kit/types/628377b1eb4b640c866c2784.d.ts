import type { ListPropertyValue } from "./ce5a8054789e11037f34d275";
import type { JsonValue } from "./f7fb899fef59157bfa72fb3e";
import type { MotionGraphicAttributeOverrides } from "./6d09223f4514583401f7cad8";
import type { RenderCaptionCard, TimelineCaptionTextStyleSegment } from "./05bb2c3a768a0feae07f13e2";
import type { MaskEditingState } from "./6e83a9a52b20717af04859b7";
export type EditingSelection = {
    selectionEnd: number;
    selectionStart: number;
};
type GraphicSelection = EditingSelection & {
    address: string;
    sourceVersion: string;
};
export type ItemEditing = {
    attributes?: MotionGraphicAttributeOverrides;
    captions?: EditingSelection & {
        card: RenderCaptionCard;
        cardId: string;
        text: string;
        textStyleSegments?: TimelineCaptionTextStyleSegment[];
        trackId: string;
    };
    graphicText?: GraphicSelection;
    text?: EditingSelection & {
        text: string;
    };
};
export type EditingState = {
    items?: Record<string, ItemEditing>;
    mask?: {
        itemId: string;
        state: MaskEditingState;
    };
};
export type EditingTarget = {
    [K in keyof ItemEditing]-?: {
        field: K;
        itemId: string;
        state: NonNullable<ItemEditing[K]> | null;
    };
}[keyof ItemEditing] | {
    field: "mask";
    itemId: string;
    state: MaskEditingState | null;
};
export type PlaybackPreviewRequest = {
    /** A pinned Store root. Only the selected timeline's editing field is read. */
    editingRoot?: object;
    expectedProjectRevision?: number;
    timelineId: string;
    watermark: number;
};
export type TrackMuteRequest = {
    muted: boolean;
    timelineId: string;
    trackId: string;
    watermark: number;
};
export type PropertyPath = readonly ({
    property: string;
} | {
    elementId: string;
})[];
export type PropertyOperation = {
    operation: "set";
    path: PropertyPath;
    value: JsonValue;
} | {
    operation: "unset";
    path: PropertyPath;
} | {
    beforeId: string | null;
    element: ListPropertyValue;
    operation: "list.insert";
    path: PropertyPath;
} | {
    elementId: string;
    operation: "list.remove";
    path: PropertyPath;
} | {
    beforeId: string | null;
    elementId: string;
    operation: "list.move";
    path: PropertyPath;
};
export type PropertyEdit = {
    changes: readonly PropertyOperation[];
    namespace: "properties";
    target: {
        id: string;
        kind: "motionGraphic" | "pixelEffect" | "pixelTransition" | "audioEffect" | "audioTransition";
    };
};
export {};
