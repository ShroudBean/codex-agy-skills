export type {
  TargetMap,
  SelectionTarget,
  PluginSelection,
} from "./plugin-selection";
export type {
  ContextMenus,
  ContextMenuTargetMap,
  ContextMenuTarget,
  MenuContribution,
  MenuAction,
  MenuActionView,
  MenuResolution,
  MenuPoint,
  ContextMenuIcon,
  ItemMenuOrigin,
  AssetMenuSelection,
} from "./plugin-context-menus";
export type {
  PluginHostAssets,
  AudioReadOptions,
  AudioSamples,
  AssetImportInput,
  AssetResolution,
  AssetCallOptions,
} from "./plugin-assets";
export type {
  PluginExport,
  PluginCapture,
  PluginExportInput,
  ExportTask,
  ExportState,
  ExportCheck,
  ExportCheckInput,
  ExportCallOptions,
  PluginExportBlockedError,
} from "./plugin-export";
export type {
  MemoryProjectModel,
  PluginHostProject,
  PluginProjectSnapshot,
  PluginProjectUpdate,
  PluginProjectOptions,
  PluginProjectConflictError,
} from "./plugin-project";
export type { PluginHostContext } from "./plugin-host-contract";
export type {
  PluginGeneration,
  PluginGenerationInput,
  GenerationCallOptions,
  GenerationTask,
  GenerationState,
  GenerationJobState,
  TranslationDraft,
  TranslationDraftInput,
} from "./plugin-generation";
import type { Context, Inject } from "@deepseek-ai/cordis";
import type { TypertClientRemote } from "@deepseek-ai/dsh-typert-protocol";
export type { Drag, DragDataMap, DragItem, PreparedDrag } from "./plugin-drag";
import type { FileActions } from "./plugin-file-actions";
export type {
  FileActions,
  FileActionSource,
  FileSaveResult,
} from "./plugin-file-actions";
import type { Locale } from "./plugin-locale";
export type {
  Locale,
  LocaleSnapshot,
  LocaleDict,
  Translate,
  TranslateNS,
} from "./plugin-locale";
import type { Sessions } from "./plugin-sessions";
export type {
  Sessions,
  Session,
  SessionBinding,
  SessionReference,
  SessionRetainOptions,
  SessionSnapshot,
  SessionListSnapshot,
  SessionPromptContent,
  SessionResult,
} from "./plugin-sessions";
import type { ProjectPluginPlayback } from "./plugin-playback";
export type {
  PlaybackController,
  PlayerController,
  PlaybackSnapshot,
  PlayerProps,
} from "./plugin-playback";
import type { Shortcuts } from "./plugin-shortcuts";
export type {
  ShortcutCommand,
  ShortcutContext,
  ShortcutResolution,
  ShortcutCommandId,
  ShortcutBinding,
} from "./plugin-shortcuts";
export type {
  LibraryProject,
  ProjectLibraryView,
  PluginProjects,
  ProjectPluginSlot,
  TimelineTrackOverlayProps,
  TimelineItemOverlayProps,
  TimelineRulerOverlayProps,
  ViewerOverlayProps,
} from "./plugin-ui";
import type { ProjectPluginData } from "./project-data-contract";

/** The panel owns its history. A disabled action never falls through to project history. */
export type PluginHistoryHandlers = Readonly<{
  canUndo?: boolean;
  canRedo?: boolean;
  undo(): void | Promise<void>;
  redo(): void | Promise<void>;
}>;

/** Public activation/lifecycle types; all data is selected from native contracts. */
export type ProjectPluginContext = Readonly<{
  projects?: import("./plugin-ui").PluginProjects;
  slots?: import("@deepseek-ai/dsh-client-ui-renderer/client").SlotRegistry;
  /** Call once from a workspace panel component. Released on unmount. */
  history?: Readonly<{ useHandlers(handlers: PluginHistoryHandlers): void }>;
  playback?: ProjectPluginPlayback;
  sessions?: Sessions;
  drag?: import("./plugin-drag").Drag;
  fileActions?: FileActions;
  locale?: Locale;
  selection?: import("./plugin-selection").PluginSelection;
  contextMenus?: import("./plugin-context-menus").ContextMenus;
  shortcuts?: Pick<Shortcuts, "register">;
  project?: ProjectPluginData;
  signal: AbortSignal;
  /** Register resource cleanup. Instance replacement waits for async cleanup. */
  onDispose(dispose: () => void | Promise<void>): () => void;
}>;

/** New plugins receive the real Cordis context and its resource lifecycle. */
export type PluginClientContext = {
  inject<K extends keyof ProjectPluginContext>(
    deps: K[],
    apply: (
      ctx: PluginClientContext & Required<Pick<ProjectPluginContext, K>>,
    ) => void | Promise<void>,
  ): ReturnType<Context["inject"]>;
} & Context &
  Omit<ProjectPluginContext, "onDispose"> & { remote: TypertClientRemote };

export type ProjectPlugin = Readonly<{
  id: string;
  inject?: Inject;
  /** Initialization is synchronous; async work must observe context.signal. */
  activate?(context: ProjectPluginContext): void;
  apply?(context: PluginClientContext): void | Promise<void>;
}>;
