/** Layout-owned extension points; registration and lifecycle belong to DSH Slots. */
/** Composition pixels and the frame installed on the main timeline surface.
 * Pointer events pass through unless a child explicitly enables them. */
export type ViewerOverlayProps = Readonly<{
    width: number;
    height: number;
    frame: number;
}>;
/** CSS pixels relative to this timeline's visible ruler, excluding the track headers.
 * Children opt into pointer events. Positions outside the viewport remain offscreen. */
export type TimelineRulerOverlayProps = Readonly<{
    timelineId: string;
    width: number;
    height: number;
    frameToX(frame: number): number;
    /** Nearest nonnegative frame, including empty space past the last clip. */
    xToFrame(x: number): number;
}>;
/** One visible track row. X is local to the visible time area, excluding the header. */
export type TimelineTrackOverlayProps = TimelineRulerOverlayProps & Readonly<{
    trackId: string;
}>;
/** Full painted item in CSS pixels. Frame conversions use timeline frames and
 * item-local X. visibleRect is the portion inside the viewport and track pane. */
export type TimelineItemOverlayProps = TimelineTrackOverlayProps & Readonly<{
    itemId: string;
    visibleRect: Readonly<{
        x: number;
        y: number;
        width: number;
        height: number;
    }>;
}>;
export type LibraryProject = Readonly<{
    id: string;
    name: string;
}>;
export type PluginProjects = Readonly<{
    /** Local catalog, independent of search and the currently displayed page. */
    list(): Promise<readonly LibraryProject[]>;
    get(id: string): Promise<LibraryProject | undefined>;
    /** Re-read the catalog when invalidated. */
    subscribe(listener: () => void): () => void;
    open(id: string): Promise<void>;
}>;
export type ProjectLibraryView = Readonly<{
    /** Replace this toolbar entry's filter. Pass null to clear, or return the disposer from an effect. */
    setFilter(match: ((project: LibraryProject) => boolean) | null): () => void;
}>;
export declare const PROJECT_PLUGIN_UI_SLOTS: readonly [Readonly<{
    id: "projects.toolbar.actions";
    description: "Projects page controls. Use view.setFilter to narrow the native list.";
}>, Readonly<{
    id: "projects.item.badges";
    description: "Inline project labels in grid and list views. Receives project {id,name}.";
}>, Readonly<{
    id: "projects.item.actions";
    description: "Per-project controls next to the native menu. Receives project {id,name}.";
}>, Readonly<{
    id: "viewer.overlay";
    description: "Interactive timeline Viewer layer in composition pixels. Receives {width, height, frame}. Set pointerEvents on interactive elements.";
}>, Readonly<{
    id: "workspace.panels";
    description: "Dockable project workspace panels.";
}>, Readonly<{
    id: "timeline.ruler.overlay";
    description: "Interactive ruler layer per visible timeline. Receives {timelineId, width, height, frameToX, xToFrame}. Coordinates are local CSS pixels. Enable pointerEvents on interactive children.";
}>, Readonly<{
    id: "timeline.track.overlay";
    description: "Per visible track row. Receives timelineId, trackId, width, height, frameToX and xToFrame. Local CSS pixels exclude the header. Enable pointerEvents on controls.";
}>, Readonly<{
    id: "timeline.item.overlay";
    description: "Per visible item. Receives timelineId, trackId, itemId, full width and height, visibleRect, frameToX and xToFrame. Local CSS pixels relative to the full item, timeline frames. Enable pointerEvents on controls.";
}>, Readonly<{
    id: "timeline.toolbar.actions";
    description: "Timeline toolbar actions, including its collapsed menu.";
}>, Readonly<{
    id: "editor.header.actions";
    description: "Editor header actions, including its collapsed menu.";
}>, Readonly<{
    id: "contextMenu.icon";
    description: "Keyed icons for context-menu actions.";
}>];
export type ProjectPluginSlot = (typeof PROJECT_PLUGIN_UI_SLOTS)[number]["id"];
declare module "@deepseek-ai/dsh-client-ui-slots/client" {
    interface SlotMap {
        "contextMenu.icon": {
            kind: "keyed";
            scope: "root";
            owner: {
                icon: import("./9e864baa788570626df2456d").ContextMenuIcon;
            };
        };
        "projects.toolbar.actions": {
            kind: "list";
            scope: "root";
            owner: {
                view: ProjectLibraryView;
            };
        };
        "projects.item.actions": {
            kind: "list";
            scope: "root";
            owner: {
                project: LibraryProject;
            };
        };
        "projects.item.badges": {
            kind: "list";
            scope: "root";
            owner: {
                project: LibraryProject;
            };
        };
        "viewer.overlay": {
            kind: "list";
            scope: "root";
            owner: ViewerOverlayProps;
        };
        "workspace.panels": {
            kind: "list";
            scope: "root";
            owner: {};
        };
        "timeline.ruler.overlay": {
            kind: "list";
            scope: "root";
            owner: TimelineRulerOverlayProps;
        };
        "timeline.track.overlay": {
            kind: "list";
            scope: "root";
            owner: TimelineTrackOverlayProps;
        };
        "timeline.item.overlay": {
            kind: "list";
            scope: "root";
            owner: TimelineItemOverlayProps;
        };
        "timeline.toolbar.actions": {
            kind: "list";
            scope: "root";
            owner: {};
        };
        "editor.header.actions": {
            kind: "list";
            scope: "root";
            owner: {};
        };
    }
}
