import type { Frame } from "./906114122bdd753eb4d87c76";
import type { ObservableSnapshot } from "./ab8cdb7c849dce6ad01da058";
import type { ShortcutCommandId } from "./65a4a6f34fc44d0dfb12229e";
import type { TargetMap } from "./f8987c951bb44afc6a9c8175";
export type AssetMenuSelection = {
    readonly selectedAssetIds: readonly string[];
    readonly selectedFolderIds: readonly string[];
    readonly selectedDocumentIds: readonly string[];
};
export type ItemMenuOrigin = {
    readonly surface: "timeline";
    readonly frame: Frame;
} | {
    readonly surface: "canvas";
    readonly frame: Frame;
    readonly position: {
        readonly x: number;
        readonly y: number;
    };
};
type EffectSelection = {
    readonly selectedEffectIds: readonly string[];
};
/** Extend this interface in @chatcut/plugin to add your own object families. */
export interface ContextMenuTargetMap {
    /** A library entry, which may differ from the open editor project. */
    project: import("./05e26f76feb6ad39d1eceb0a").LibraryProject;
    asset: TargetMap["asset"] & AssetMenuSelection;
    folder: TargetMap["folder"] & AssetMenuSelection;
    assetLibrary: TargetMap["assetLibrary"] & AssetMenuSelection;
    item: TargetMap["item"] & {
        readonly selectedItemIds: readonly string[];
        readonly origin: ItemMenuOrigin;
    };
    timeline: TargetMap["timeline"] & {
        readonly origin: {
            readonly surface: "tab" | "assetLibrary";
        } | {
            readonly surface: "ruler";
            readonly frame: Frame;
        } | {
            readonly surface: "timeline";
            readonly frame: Frame;
            readonly trackId: string | null;
        };
    };
    track: TargetMap["track"];
    marker: TargetMap["marker"];
    "pixel-effect": TargetMap["pixel-effect"] & EffectSelection;
    "audio-effect": TargetMap["audio-effect"] & EffectSelection;
    "pixel-transition": TargetMap["pixel-transition"];
    "audio-transition": TargetMap["audio-transition"];
    seam: TargetMap["seam"];
    file: TargetMap["file"];
    directory: TargetMap["directory"];
    document: TargetMap["document"];
    documentElement: TargetMap["documentElement"] & {
        readonly selectedElementIds: readonly string[];
    };
}
export type ContextMenuTarget = {
    [K in keyof ContextMenuTargetMap]: {
        readonly kind: K;
        readonly value: ContextMenuTargetMap[K];
    };
}[keyof ContextMenuTargetMap];
export interface MenuPoint {
    readonly x: number;
    readonly y: number;
}
export interface ContextMenuIcon {
    readonly key: string;
    readonly src?: string;
}
export interface MenuActionView {
    readonly id: string;
    readonly label: string;
    readonly commandId?: ShortcutCommandId;
    readonly disabled?: boolean;
    readonly icon?: ContextMenuIcon;
    readonly danger?: boolean;
    readonly separatorBefore?: boolean;
    readonly afterContent?: boolean;
    readonly children?: readonly MenuActionView[];
}
export interface MenuAction extends Omit<MenuActionView, "children"> {
    readonly children?: readonly MenuAction[];
    readonly failureLabel?: string;
    readonly run?: () => void | Promise<void>;
}
export interface MenuContribution<K extends keyof ContextMenuTargetMap> {
    readonly id: string;
    readonly target: K;
    readonly order: number;
    observe?(target: ContextMenuTargetMap[K]): readonly ObservableSnapshot<unknown>[];
    resolve(target: ContextMenuTargetMap[K], signal: AbortSignal): readonly MenuAction[] | Promise<readonly MenuAction[]>;
}
export interface MenuResolution {
    readonly source: ObservableSnapshot<readonly MenuActionView[]>;
    readonly ready: Promise<void>;
    select(id: string): void;
    dispose(): void;
}
/** DSH's object-based menu contract, presented by ChatCut's existing menu components. */
export interface ContextMenus {
    readonly active: ObservableSnapshot<ContextMenuTarget | null>;
    readonly opener: ObservableSnapshot<string | null>;
    readonly registeredKinds: ObservableSnapshot<readonly (keyof ContextMenuTargetMap)[]>;
    register<K extends keyof ContextMenuTargetMap>(contribution: MenuContribution<K>): () => void;
    open(target: ContextMenuTarget, point: MenuPoint, options?: {
        readonly opener: string;
    }): void;
    resolve(target: ContextMenuTarget): MenuResolution;
    close(): void;
    notify(text: string, success?: boolean, action?: {
        readonly label: string;
        readonly run: () => void | Promise<void>;
        readonly failureLabel: string;
    }): void;
}
export {};
