import type { ObservableSnapshot } from "./ab8cdb7c849dce6ad01da058";
type ProjectTarget = {
    readonly projectId: string;
};
type TimelineTarget = ProjectTarget & {
    readonly timelineId: string;
};
type EffectTarget = TimelineTarget & {
    readonly effectId: string;
};
type TransitionTarget = TimelineTarget & {
    readonly transitionId: string;
};
/** Identity only. Pointer origins and menu-specific multi-selection live on ContextMenuTargetMap. */
export type TargetMap = {
    asset: ProjectTarget & {
        readonly assetId: string;
    };
    folder: ProjectTarget & {
        readonly folderId: string;
    };
    assetLibrary: ProjectTarget;
    item: TimelineTarget & {
        readonly itemId: string;
    };
    timeline: TimelineTarget;
    track: TimelineTarget & {
        readonly trackId: string;
    };
    marker: TimelineTarget & {
        readonly markerId: string;
    };
    "pixel-effect": EffectTarget;
    "audio-effect": EffectTarget;
    "pixel-transition": TransitionTarget;
    "audio-transition": TransitionTarget;
    seam: TimelineTarget & {
        readonly trackId: string;
        readonly incomingItemId: string;
        readonly outgoingItemId: string;
    };
    file: ProjectTarget & {
        readonly path: string;
    };
    directory: ProjectTarget & {
        readonly path: string;
    };
    document: ProjectTarget & {
        readonly documentId: string;
    };
    documentElement: ProjectTarget & {
        readonly documentId: string;
        readonly elementId: string;
    };
};
type Selectable = "timeline" | "item" | "marker" | "pixel-effect" | "audio-effect" | "pixel-transition" | "audio-transition" | "asset" | "folder" | "document" | "documentElement";
export type SelectionTarget = {
    [K in Selectable]: {
        readonly kind: K;
    } & TargetMap[K];
}[Selectable];
/** Read-only live selections across editor surfaces. No ordering or focus semantics. */
export type PluginSelection = Readonly<ObservableSnapshot<readonly SelectionTarget[]>>;
export {};
