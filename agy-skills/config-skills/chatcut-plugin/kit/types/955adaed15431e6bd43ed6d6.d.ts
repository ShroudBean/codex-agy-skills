/** One ordered drag can carry both files and assets of the current project. */
export interface DragDataMap {
    file: {
        readonly file: File;
    };
    asset: {
        readonly assetId: string;
    };
}
export type DragItem = {
    [K in keyof DragDataMap]: {
        readonly kind: K;
    } & DragDataMap[K];
}[keyof DragDataMap];
export interface PreparedDrag {
    /** Call synchronously during dragstart. Prevent default when it returns false. */
    start(transfer: DataTransfer, source: HTMLElement): boolean;
    /** Releases unused preparation. An active transfer lives until drop or dragend. */
    release(): void;
}
export interface Drag {
    readonly actions: {
        /** Prepare before dragstart. Abort or release when the source is disposed. */
        prepare(items: readonly DragItem[], signal: AbortSignal): Promise<PreparedDrag>;
        reportFailure(): void;
    };
    /** Read synchronously in drop. Unsupported transfers yield an empty array. */
    read(transfer: DataTransfer): readonly DragItem[];
}
