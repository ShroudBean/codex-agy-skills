import type { ConnectorReference } from "./01c55ce8c7b0dec591ae1abc";
export interface ChatReference {
    category: "audio" | "brand" | "captions" | "character" | "effect" | "file" | "gif" | "image" | "motion-graphic" | "plugin" | "product" | "project" | "region" | "solid" | "svg" | "template" | "text" | "time" | "transcript" | "video";
    displayName: string;
    id: string;
    metadata?: ChatReferenceMetadata;
    type: "asset" | "asset-region" | "brand" | "canvas-region" | "character" | "chat-image" | "context-file" | "connector-resource" | "item" | "library" | "plugin" | "plugin-resource" | "marked-frame" | "product" | "project" | "template" | "timepoint" | "timerange" | "transcript-selection";
}
export declare function resolveChatReferenceAsset<Asset extends {
    type: string;
}>(ref: ChatReference, assets: Record<string, Asset>, getAssetDisplayName: (asset: Asset) => string): Asset | undefined;
export interface PluginResourceAttachment {
    selection: {
        provider: "pinterest";
        accountId: string;
        revision: string;
        accountName?: string;
        backendOrigin: string;
        userId: string;
        projectId: string;
        chatId: string;
    };
    resource: {
        provider: "pinterest";
        accountId: string;
        revision: string;
        resourceId: string;
        type: "pin" | "board";
        title: string;
    };
}
export interface ChatReferenceMetadata {
    pluginResource?: PluginResourceAttachment;
    connectorReference?: ConnectorReference;
    /** Stable identity and visible number of the annotation, retained in chat history. */
    selectionId?: string;
    selectionNumber?: number;
    assetId?: string;
    /** Embedded audio track count when the source has multiple audio streams. */
    audioStreamCount?: number;
    /** Active container audio stream indexes selected for this asset or clip. */
    audioStreamIndexes?: number[];
    /** Timeline clip color label when explicitly set on a referenced timeline item. */
    clipColor?: string;
    /** Asset-level Clip Attributes timeline placement layout for multi-track audio. */
    audioTrackLayout?: "separate" | "single";
    /** Design Style a `brand` reference points to; a brand is a saved Design Style. */
    designStyleId?: string;
    /** Locator of a brand logo or image: a URL, or a local file path on Desktop. */
    brandFileUrl?: string;
    /** Saved product a `product` reference points to. */
    productId?: string;
    /** Saved character a `character` reference points to. */
    characterId?: string;
    /** What part of the brand: "logo", "image", "colors" or "brand". */
    brandPart?: "brand" | "colors" | "image" | "logo";
    /** Source asset kind for asset-region references (video, image, gif, svg, motion-graphic). */
    assetType?: string;
    captionCardId?: string;
    /** Editable caption Cards whose published boxes a marked frame's marks cross. */
    captionCards?: MarkedCaptionCard[];
    /** Caption program that owns a selected presentation cue. */
    captionProgramId?: string;
    /** Current optimistic-concurrency token for Card edits. */
    captionRevision?: string;
    /** Canonical source ID for a selected caption presentation. */
    captionSourceId?: string;
    captionSourceDisplayLabel?: string;
    captionSourceLanguageCode?: null | string;
    captionSourceSourceLanguageCode?: null | string;
    captionSourceVariantGroupId?: null | string;
    captionSourceVariantKind?: string;
    containedItems?: RegionContainedItem[];
    compositionHeight?: number;
    compositionWidth?: number;
    cropBottom?: number;
    cropLeft?: number;
    cropRight?: number;
    cropTop?: number;
    durationInSeconds?: number;
    filename?: string;
    fileSize?: number;
    /** Pixel height of frameImagePath, which may be scaled from the source. */
    frameImageHeight?: number;
    /** Rendered frame of a marked-frame reference, without the marks (local path). */
    frameImagePath?: string;
    /** Pixel width of frameImagePath. */
    frameImageWidth?: number;
    /** Freehand marks of a marked-frame reference, in frame coordinates. */
    frameMarks?: FrameMarkStroke[];
    fps?: number;
    /** Native family identities requested through an installed-font reference. */
    fontFamilies?: string[];
    height?: number;
    /** Local workspace path of a chat-scoped pasted image attachment. */
    imagePath?: string;
    /** Marks preset-provided prompt references that can be replaced inline. */
    isPresetReference?: boolean;
    itemId?: string;
    itemType?: string;
    left?: number;
    /** Which Library shelf a `library` reference came from (sound, effect, lut, font, zoom, transition). */
    libraryKind?: string;
    /**
     * What a marked frame shows: the composed timeline, a source asset of this
     * project, or a Library asset outside it.
     */
    markedFrameOf?: "library-asset" | "project-asset" | "timeline";
    /** The same rendered frame with the marks drawn over it (local path). */
    markedImagePath?: string;
    mimeType?: string;
    /** Another project referenced by a `project` reference. */
    projectId?: string;
    /** Local package path of a `project` reference; absent where the project has no local copy. */
    projectPath?: string;
    propertyOverrides?: null | Record<string, unknown>;
    regionHeight?: number;
    regionWidth?: number;
    regionX?: number;
    regionY?: number;
    referenceResolutionWarning?: string;
    remoteFileKey?: string;
    remoteUrl?: string;
    selectedText?: string;
    selectedWordEntryIds?: string[];
    selectedWordIds?: string[];
    selectedWords?: TranscriptSelectedWord[];
    sourceMediaEndMs?: number;
    sourceMediaStartMs?: number;
    sourceUrl?: string;
    speakerName?: string;
    targetItemId?: string;
    /** Small chip thumbnail that survives serialization: a data URL, or the cover
     *  image URL of a saved brand, product or character. */
    thumbnailDataUrl?: string;
    timelineId?: string;
    /** Legacy range end. Treat as exclusive for time/transcript references. */
    timelineFrameEnd?: number;
    timelineFrameEndExclusive?: number;
    timelineFrameStart?: number;
    timelinePosition?: {
        durationInFrames: number;
        fps?: number;
        from: number;
        trackId: string;
    };
    trackAlias?: string;
    trackId?: string;
    top?: number;
    /** Epoch ms of the referenced project's last change, for `project` references. */
    updatedAt?: number;
    uploadPending?: boolean;
    visibleHeight?: number;
    visibleLeft?: number;
    visibleTop?: number;
    visibleWidth?: number;
    width?: number;
}
export declare function sanitizeChatReferenceForStorage(ref: ChatReference): ChatReference;
export declare function sanitizeChatReferencesForStorage(references: ChatReference[]): ChatReference[];
export interface TranscriptSelectedWord {
    entryId: string;
    id: string;
    parentAssetId?: string;
    sourceMediaEndMs: number;
    sourceMediaStartMs: number;
    speakerId?: null | string;
    text: string;
}
/**
 * One freehand stroke on a frame. Points are normalized to the frame
 * (0..1, origin top-left); size is the brush diameter as a fraction of the
 * frame's shorter side. Marks express where the user pointed, not a mask.
 */
export interface FrameMarkStroke {
    /** Explicit drawing tool; absent on older freehand marks. */
    kind?: "rectangle" | "pen";
    points: [number, number][];
    size: number;
}
/** A caption Card as published on a rendered frame, in composition pixels. */
export interface MarkedCaptionCard {
    cardId: string;
    height: number;
    /** The captions item the Card belongs to. */
    itemId: string;
    left: number;
    text: string;
    top: number;
    /** The caption track (language) the box was published for. */
    trackId: string;
    width: number;
}
/** Axis-aligned rectangle normalized to some frame (0..1, origin top-left). */
export interface NormalizedRect {
    height: number;
    width: number;
    x: number;
    y: number;
}
export interface RegionContainedItem {
    assetId?: string;
    assetName?: string;
    durationInFrames?: number;
    endExclusive?: number;
    from?: number;
    height: number;
    id: string;
    left: number;
    localFrame?: number;
    rotation?: number;
    /** The referenced region mapped into this item's own source frame. */
    sourceRegion?: NormalizedRect;
    /** Source media time this item shows at the referenced frame. */
    sourceTimeMs?: number;
    trackAlias?: string;
    trackId?: string;
    trackIndex?: number;
    trackType?: "audio" | "video";
    top: number;
    type: string;
    cropBottom?: number;
    cropLeft?: number;
    cropRight?: number;
    cropTop?: number;
    visibleHeight?: number;
    visibleLeft?: number;
    visibleTop?: number;
    visibleWidth?: number;
    width: number;
}
export interface EditorViewItemAtPlayhead {
    assetId?: string;
    assetName?: string;
    endFrameExclusive: number;
    fromFrame: number;
    hidden?: boolean;
    id: string;
    localFrame: number;
    muted?: boolean;
    playbackRate?: number;
    renderLayer: number;
    renderRole: "audio" | "caption-overlay" | "visual";
    sourceOffsetMs?: number;
    trackAlias?: string;
    trackId?: string;
    trackIndex?: number;
    trackType?: "audio" | "video";
    type: string;
    visible: boolean;
}
export interface EditorViewLockedTrack {
    alias: string;
    hidden?: boolean;
    id: string;
    itemCount: number;
    itemIds: string[];
    /** True when the user has locked this track via its padlock icon. Locked
     *  tracks cannot be modified by either the agent or the user until the
     *  padlock is toggled off on the track header. */
    locked: boolean;
    muted?: boolean;
    trackIndex: number;
    trackType: "audio" | "video";
}
export interface EditorViewTrackLocks {
    /** True if any track is currently locked. */
    hasLockedTracks: boolean;
    tracks: EditorViewLockedTrack[];
    /** IDs of tracks the agent (and user) may edit — every track not locked. */
    unlockedTrackIds: string[];
}
export type ChatEditorLocale = "en" | "es" | "ja" | "zh" | "zh-hant";
export interface ChatEditorViewContext {
    workbench?: {
        open: boolean;
        /** Hidden by the user themselves; ChatCut does not open it on its own. */
        hiddenByUser?: boolean;
        page?: "projects" | "editor";
        projectId?: string;
        userNavigationId?: string | null;
        projectName?: string | null;
        verifiedLocally?: boolean;
        targetMismatch?: boolean;
        openedSinceLastTurn?: boolean;
    };
    /** Active tabs in visible workspace groups at submission time. */
    visiblePanelIds?: string[];
    /** Binder selection is independent of a transient caret/passage attachment. */
    writing?: {
        clientId?: string;
        focusedDocumentId: string | null;
        focusedDocumentTitle?: string | null;
        writingMode?: "prose" | "script" | null;
        selection?: {
            from: {
                paragraphId?: string;
                offset: number;
                position: number;
            };
            to: {
                paragraphId?: string;
                offset: number;
                position: number;
            };
            isCaret: boolean;
            preview: string;
        } | null;
        viewport?: {
            pages: {
                from: number;
                to: number;
            } | null;
            sceneIds: string[];
        };
        binderSelection: {
            kind: "document" | "folder";
            id: string;
        }[];
        documentIds: string[];
    };
    activeTimelineId?: string;
    compositionHeight?: number;
    compositionWidth?: number;
    durationInFrames?: number;
    trackLocks?: EditorViewTrackLocks;
    fps?: number;
    /** Active timeline tool (e.g. "selection", "trim", "blade"). */
    interactionMode?: string;
    itemsAtPlayhead?: EditorViewItemAtPlayhead[];
    isPlayheadRenderable?: boolean;
    highestRenderableFrame?: number;
    /** Effective linked-selection state for timeline edits (always true in CapCut magnetic mode). */
    linkedSelectionEnabled?: boolean;
    locale?: ChatEditorLocale;
    playheadFrame: number;
    renderableDurationInFrames?: number;
    selectedItemIds: string[];
    /** Active timeline editing mode (e.g. "resolve", "capcut", "chatcut"). */
    timelineMode?: string;
    /**
     * The editor's timeline selection is private to this client. Agent timeline
     * switches must change only the agent's working target, not persisted shared
     * selection state. Omitted by legacy web and Desktop clients.
     */
    timelineSelectionMode?: "client-local";
    zone?: {
        endFrameExclusive: number;
        startFrame: number;
    };
}
export declare function buildInlineLibraryTag(ref: Pick<ChatReference, "displayName" | "id">): string;
export declare function buildInlineTemplateTag(ref: Pick<ChatReference, "displayName" | "id">): string;
export declare function formatLibraryContextBlock(ref: ChatReference, instructions: Readonly<Record<string, string>>): string;
/** Map a MIME type string to a ChatReference category. */
export declare function mimeToCategory(mime: string): ChatReference["category"];
