import type {
  CaptionBoundsResult,
  FluxError,
  CaptionTextHitTestRequest,
  CaptionTextHitTestResult,
  MotionGraphicElementMetadata,
  MotionGraphicElementHitTestRequest,
  MotionGraphicElementHitTestResult,
  PresentedGeometryTarget,
  PresentedFrameMetadata,
} from "@chatcut/flux/contracts";
import type { MemoryProjectModel } from "@chatcut/project/contracts";
import type { CSSProperties, RefAttributes, ComponentType } from "react";

/** Retired plugin method keeps its explicit unsupported response. */
export type PixelEffectElementHitTestRequest = {
  address?: string;
  effectId: string;
  sourceVersion?: string;
  x: number;
  y: number;
};
export type PixelEffectElementHitTestResult = { error: FluxError; ok: false };

export type PluginPlaybackResult = Readonly<{
  status: "completed" | "cancelled";
}>;

export type PlaybackSnapshot = Readonly<{
  status: "loading" | "ready" | "error";
  frame: number;
  durationFrames: number;
  frameRate: MemoryProjectModel["frameRate"];
  playing: boolean;
  error: Error | null;
}>;

export interface PlaybackController {
  getSnapshot(): PlaybackSnapshot;
  subscribe(listener: () => void): () => void;
  play(): Promise<void>;
  pause(): Promise<void>;
  /** Pause and seek; resolves once the requested frame has been presented. */
  seek(frame: number): Promise<void>;
  /** Play forward to the inclusive target frame and pause there. */
  playTo(frame: number): Promise<PluginPlaybackResult>;
}

/** Inspection uses Flux's native request/result contracts. MG coordinates are
 * item-local pixels.
 * Failed native hits remain {ok:false,error}; no guessed DOM/property binding.
 * Only independent players own geometry targets; the editor Viewer owns its own.
 */
export interface PlayerController extends PlaybackController {
  getCaptionBounds(): Promise<CaptionBoundsResult>;
  hitTestCaptionText(
    request: CaptionTextHitTestRequest,
  ): Promise<CaptionTextHitTestResult>;
  hitTestMotionGraphicElement(
    request: MotionGraphicElementHitTestRequest,
  ): Promise<MotionGraphicElementHitTestResult>;
  /** @deprecated Pixel effect element picking was retired. Use declared effect properties. */
  hitTestPixelEffectElement(
    request: PixelEffectElementHitTestRequest,
  ): Promise<PixelEffectElementHitTestResult>;
  setPresentedGeometryTargets(
    targets: PresentedGeometryTarget[],
  ): Promise<boolean>;
}
export type PlayerProps = {
  /** Join a silent synchronized preview. Transport commands on the ref control the whole group. */
  clock?: PlaybackController;
  model: MemoryProjectModel;
  /** Metadata of frames actually presented on this surface, including requested
   * geometry. Null invalidates the previous frame on replacement/disconnection.
   * Does not expose native image resources or handles. */
  onFramePresented?: (frame: PresentedFrameMetadata | null) => void;
  className?: string;
  style?: CSSProperties;
} & (
  | { editable?: false; onChange?: never; onSelectionChange?: never }
  | {
      /** Edit visual items, caption cards and motion graphic elements on this draft. Double click media to toggle crop handles. */
      editable:
        | true
        | {
            /** Drag on first press. "item" selects whole graphics until double-click;
             * "element" targets their contents directly. true keeps click-then-drag. */
            mode: "item" | "element";
          };
      /** One complete edit. Pass the result back as model. No project is saved. */
      onChange: (model: MemoryProjectModel) => void;
      onSelectionChange?: (
        selection: MotionGraphicElementMetadata | null,
      ) => void;
    }
);

export type ProjectPluginPlayback = Readonly<{
  /** Silent shared preview transport. Use the same frame rate for all members.
   * The shortest timeline limits playback. A frame advances after all surfaces present. */
  createClock(): PlaybackController;
  /** The editor's active timeline. Switching timelines cancels pending playback. */
  editor: PlaybackController;
  /** Each mounted component owns an independent native player and its lifetime. */
  Player: ComponentType<
    PlayerProps & RefAttributes<PlayerController | PlaybackController>
  >;
}>;
