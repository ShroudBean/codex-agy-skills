export type { TargetMap, SelectionTarget, PluginSelection, } from "./f8987c951bb44afc6a9c8175";
export type { ContextMenus, ContextMenuTargetMap, ContextMenuTarget, MenuContribution, MenuAction, MenuActionView, MenuResolution, MenuPoint, ContextMenuIcon, ItemMenuOrigin, AssetMenuSelection, } from "./9e864baa788570626df2456d";
export type { PluginHostAssets, AudioReadOptions, AudioSamples, AssetImportInput, AssetResolution, AssetCallOptions, } from "./e3f0cb343633d73e64428690";
export type { PluginExport, PluginCapture, PluginExportInput, ExportTask, ExportState, ExportCheck, ExportCheckInput, ExportCallOptions, PluginExportBlockedError, } from "./b1de4e3f0f2af02a613afb4b";
export type { MemoryProjectModel, PluginHostProject, PluginProjectSnapshot, PluginProjectUpdate, PluginProjectOptions, PluginProjectConflictError, } from "./ed04786ed695de1341a075cb";
export type { PluginHostContext } from "./a0260152816c9e64b9343683";
export type { PluginGeneration, PluginGenerationInput, GenerationCallOptions, GenerationTask, GenerationState, GenerationJobState, TranslationDraft, TranslationDraftInput, } from "./d85fde544c068145aa5eca38";
import type { Context, Inject } from "@deepseek-ai/cordis";
import type { TypertClientRemote } from "@deepseek-ai/dsh-typert-protocol";
export type { Drag, DragDataMap, DragItem, PreparedDrag } from "./955adaed15431e6bd43ed6d6";
import type { FileActions } from "./2449742384fbba53a0b58540";
export type { FileActions, FileActionSource, FileSaveResult, } from "./2449742384fbba53a0b58540";
import type { Locale } from "./94e630cc514065a204aa11cd";
export type { Locale, LocaleSnapshot, LocaleDict, Translate, TranslateNS, } from "./94e630cc514065a204aa11cd";
import type { Sessions } from "./01491b04304789e1bca5729c";
export type { Sessions, Session, SessionBinding, SessionReference, SessionRetainOptions, SessionSnapshot, SessionListSnapshot, SessionPromptContent, SessionResult, } from "./01491b04304789e1bca5729c";
import type { ProjectPluginPlayback } from "./7891feec988f2c6364bfcb7d";
export type { PlaybackController, PlayerController, PlaybackSnapshot, PlayerProps, } from "./7891feec988f2c6364bfcb7d";
import type { Shortcuts } from "./65a4a6f34fc44d0dfb12229e";
export type { ShortcutCommand, ShortcutContext, ShortcutResolution, ShortcutCommandId, ShortcutBinding, } from "./65a4a6f34fc44d0dfb12229e";
export type { LibraryProject, ProjectLibraryView, PluginProjects, ProjectPluginSlot, TimelineTrackOverlayProps, TimelineItemOverlayProps, TimelineRulerOverlayProps, ViewerOverlayProps, } from "./05e26f76feb6ad39d1eceb0a";
import type { ProjectPluginData } from "./d6484ed0e297c27d40bfa3a3";
/** The panel owns its history. A disabled action never falls through to project history. */
export type PluginHistoryHandlers = Readonly<{
    canUndo?: boolean;
    canRedo?: boolean;
    undo(): void | Promise<void>;
    redo(): void | Promise<void>;
}>;
/** Public activation/lifecycle types; all data is selected from native contracts. */
export type ProjectPluginContext = Readonly<{
    projects?: import("./05e26f76feb6ad39d1eceb0a").PluginProjects;
    slots?: import("./89b65d149db447f6a68dc0e7").SlotRegistry;
    /** Call once from a workspace panel component. Released on unmount. */
    history?: Readonly<{
        useHandlers(handlers: PluginHistoryHandlers): void;
    }>;
    playback?: ProjectPluginPlayback;
    sessions?: Sessions;
    drag?: import("./955adaed15431e6bd43ed6d6").Drag;
    fileActions?: FileActions;
    locale?: Locale;
    selection?: import("./f8987c951bb44afc6a9c8175").PluginSelection;
    contextMenus?: import("./9e864baa788570626df2456d").ContextMenus;
    shortcuts?: Pick<Shortcuts, "register">;
    project?: ProjectPluginData;
    signal: AbortSignal;
    /** Register resource cleanup. Instance replacement waits for async cleanup. */
    onDispose(dispose: () => void | Promise<void>): () => void;
}>;
/** New plugins receive the real Cordis context and its resource lifecycle. */
export type PluginClientContext = {
    inject<K extends keyof ProjectPluginContext>(deps: K[], apply: (ctx: PluginClientContext & Required<Pick<ProjectPluginContext, K>>) => void | Promise<void>): ReturnType<Context["inject"]>;
} & Context & Omit<ProjectPluginContext, "onDispose"> & {
    remote: TypertClientRemote;
};
export type ProjectPlugin = Readonly<{
    id: string;
    inject?: Inject;
    /** Initialization is synchronous; async work must observe context.signal. */
    activate?(context: ProjectPluginContext): void;
    apply?(context: PluginClientContext): void | Promise<void>;
}>;
