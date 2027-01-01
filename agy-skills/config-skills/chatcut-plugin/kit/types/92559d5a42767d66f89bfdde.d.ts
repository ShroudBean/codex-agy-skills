import type { ChatHiddenContextMessage } from "./ba9cceb6723219f805c7d091";
import { type ConnectorAccountTarget } from "./9a1d74030f64a76ba3e9a798";
import { type FacebookVideoReference, type InstagramMediaReference, type ThreadsPostReference, type TikTokVideoReference, type YouTubeVideoReference } from "./e08027ff6dbca1c323c3835a";
import { connectorProviders } from "./5fabb081dc436b320430f1a8";
import { type DropboxFileReference } from "./bb4b48315fb9d1334e0fa812";
import { type GoogleDriveFileReference } from "./780359d2537eeb6fce107382";
import { type XPostReference } from "./33d00353b21788b413eefee7";
export declare const CONNECTOR_ACCOUNT_SELECTION = "connector-account-selection";
export declare const CONNECTOR_PROVIDER_INTENT = "connector-provider-intent";
export type ConnectorProvider = (typeof connectorProviders)[number];
export type ConnectorPublicationRef = {
    approvalId: string;
    publicationRequestId: string;
    exportTaskId?: string;
    videoAssetId?: string;
};
export type ConnectorAccountSelection = {
    accountId: string;
    revision: string;
    accountName?: string;
    backendOrigin: string;
    chatId: string;
    projectId: string;
    provider: ConnectorProvider;
    facebookVideos?: FacebookVideoReference[];
    instagramMedia?: InstagramMediaReference[];
    threadsPosts?: ThreadsPostReference[];
    publication?: ConnectorPublicationRef;
    userId: string;
    tiktokVideos?: TikTokVideoReference[];
    xPosts?: XPostReference[];
    dropboxFiles?: DropboxFileReference[];
    googleFiles?: GoogleDriveFileReference[];
    youtubeVideos?: YouTubeVideoReference[];
};
export type ConnectorAccountSelectionDraft = Omit<ConnectorAccountSelection, "chatId" | "projectId">;
export type ConnectorProviderIntent = {
    backendOrigin: string;
    chatId: string;
    projectId: string;
    provider: ConnectorProvider;
    userId: string;
    accounts: ConnectorAccountTarget[];
};
export type ConnectorProviderIntentDraft = Omit<ConnectorProviderIntent, "chatId" | "projectId">;
export declare function parseConnectorAccountSelectionDraft(value: unknown): ConnectorAccountSelectionDraft;
declare function parseConnectorAccountSelection(value: unknown): ConnectorAccountSelection;
export declare function parseConnectorProviderIntentDraft(value: unknown): ConnectorProviderIntentDraft;
declare function parseConnectorProviderIntent(value: unknown): ConnectorProviderIntent;
type SafeParseResult<T> = {
    data: T;
    success: true;
} | {
    error: Error;
    success: false;
};
export declare const connectorAccountSelectionSchema: {
    parse: typeof parseConnectorAccountSelection;
    safeParse: (value: unknown) => SafeParseResult<ConnectorAccountSelection>;
    array: () => {
        parse: (value: unknown) => ConnectorAccountSelection[];
        safeParse: (value: unknown) => SafeParseResult<ConnectorAccountSelection[]>;
        max: (limit: number) => /*elided*/ any;
    };
    shape: {
        facebookVideos: {
            parse: (value: unknown) => FacebookVideoReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<FacebookVideoReference[] | undefined>;
        };
        instagramMedia: {
            parse: (value: unknown) => InstagramMediaReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<InstagramMediaReference[] | undefined>;
        };
        threadsPosts: {
            parse: (value: unknown) => ThreadsPostReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<ThreadsPostReference[] | undefined>;
        };
        tiktokVideos: {
            parse: (value: unknown) => TikTokVideoReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<TikTokVideoReference[] | undefined>;
        };
        xPosts: {
            parse: (value: unknown) => XPostReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<XPostReference[] | undefined>;
        };
        dropboxFiles: {
            parse: (value: unknown) => import("./e1f553ebf0803928bb68544c").CloudFileReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<import("./e1f553ebf0803928bb68544c").CloudFileReference[] | undefined>;
        };
        googleFiles: {
            parse: (value: unknown) => import("./e1f553ebf0803928bb68544c").CloudFileReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<import("./e1f553ebf0803928bb68544c").CloudFileReference[] | undefined>;
        };
        youtubeVideos: {
            parse: (value: unknown) => YouTubeVideoReference[] | undefined;
            safeParse: (value: unknown) => SafeParseResult<YouTubeVideoReference[] | undefined>;
        };
    };
};
export declare const connectorProviderIntentSchema: {
    parse: typeof parseConnectorProviderIntent;
    safeParse: (value: unknown) => SafeParseResult<ConnectorProviderIntent>;
    array: () => {
        parse: (value: unknown) => ConnectorProviderIntent[];
        safeParse: (value: unknown) => SafeParseResult<ConnectorProviderIntent[]>;
        max: (limit: number) => /*elided*/ any;
    };
};
export declare function connectorProviderIntentMessage(intent: ConnectorProviderIntent): ChatHiddenContextMessage;
export declare function readConnectorProviderIntents(messages: readonly ChatHiddenContextMessage[] | undefined): ConnectorProviderIntent[];
export declare function connectorProviderIntentsForScope(messages: readonly ChatHiddenContextMessage[] | undefined, scope: {
    backendUrl: string;
    userId: string;
    projectId: string;
    chatId: string;
}): ConnectorProviderIntent[];
export type ConnectorAccountBindings = Partial<Record<ConnectorAccountSelection["provider"], {
    accountId: string;
    revision: string;
    publication?: ConnectorAccountSelection["publication"];
    googleFiles?: ConnectorAccountSelection["googleFiles"];
    youtubeVideos?: ConnectorAccountSelection["youtubeVideos"];
}>>;
export declare function connectorSelectionMessage(selection: ConnectorAccountSelection): ChatHiddenContextMessage;
export declare function readConnectorSelections(messages: readonly ChatHiddenContextMessage[] | undefined): ConnectorAccountSelection[];
export declare function connectorBindingsForScope(messages: readonly ChatHiddenContextMessage[] | undefined, scope: {
    backendUrl: string;
    userId: string;
    projectId: string;
    chatId: string;
}): ConnectorAccountBindings;
export declare function dropboxFileBindingsForScope(messages: readonly ChatHiddenContextMessage[] | undefined, scope: Parameters<typeof connectorBindingsForScope>[1]): {
    fileId: string;
    fileRevision: string;
}[];
export {};
