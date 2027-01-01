import { z } from "zod";
export { isConnectorStorageToolName, normalizeConnectorStorageOperationArgs, normalizeConnectorStorageToolArgs, withConnectorStorageInputCompat, } from "./2fb3ccb1d7643a5402c8382d";
import { connectorProviders, isPublicConnector, isReleasedConnector, publicConnectorProviders, releasedConnectorProviders } from "./5fabb081dc436b320430f1a8";
export { connectorProviders, isPublicConnector, isReleasedConnector, publicConnectorProviders, releasedConnectorProviders, };
export declare const connectorProviderSchema: z.ZodEnum<{
    pinterest: "pinterest";
    dropbox: "dropbox";
    x: "x";
    tiktok: "tiktok";
    youtube: "youtube";
    instagram: "instagram";
    facebook: "facebook";
    threads: "threads";
    "google-drive": "google-drive";
}>;
export declare function connectorToolAvailableForAccount(provider: AgentConnectorProvider, toolName: string, account: {
    publishingAvailable?: boolean;
    statisticsAvailable?: boolean;
}): boolean;
/** Billing for connector handlers, not generation/export or the user's provider plan. */
export declare function connectorToolBilling(provider: string, toolName: string): {
    chatcutCredits: 0 | null;
    providerBilling: "unknown" | "may_charge";
    amount: null;
    currency: null;
    note: string;
};
export declare function connectorSetup(surface: "web" | "desktop", connectionSource?: "backend" | "desktop"): {
    surface: "desktop" | "web";
    entrypoint: string;
    signIn: string;
    permissions: string;
    requiresUserInteraction: boolean;
    setupTool: null;
    availability: string;
};
export type ConnectorAvailability = {
    available: boolean;
    access: "internal" | "review_account" | "public" | "restricted";
    platformApproval: "approved" | "pending" | "callback_unregistered" | "not_required" | "unknown";
    configured: boolean;
};
export type ConnectorConnectionState = {
    connected: boolean;
    revision: string | null;
    status?: "connected" | "disconnected" | "expired" | "unknown";
    account?: unknown;
    accessTokenExpiresAt?: number | null;
    tokenRefreshAvailable?: boolean;
    statisticsAvailable?: boolean;
};
export type AgentConnectorProvider = z.infer<typeof connectorProviderSchema>;
export declare const connectorAgentRequestSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    action: z.ZodLiteral<"discover">;
    requestConnection: z.ZodOptional<z.ZodBoolean>;
    connectionMode: z.ZodOptional<z.ZodEnum<{
        add: "add";
        reconnect: "reconnect";
        select_files: "select_files";
    }>>;
    connectionTarget: z.ZodOptional<z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>>;
    accountTargets: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
        pinterest: "pinterest";
        dropbox: "dropbox";
        x: "x";
        tiktok: "tiktok";
        youtube: "youtube";
        instagram: "instagram";
        facebook: "facebook";
        threads: "threads";
        "google-drive": "google-drive";
    }> & z.core.$partial, z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>>>;
    connectorId: z.ZodOptional<z.ZodEnum<{
        pinterest: "pinterest";
        dropbox: "dropbox";
        x: "x";
        tiktok: "tiktok";
        youtube: "youtube";
        instagram: "instagram";
        facebook: "facebook";
        threads: "threads";
        "google-drive": "google-drive";
    }>>;
    referenceHandling: z.ZodOptional<z.ZodLiteral<"transient">>;
    query: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    action: z.ZodLiteral<"disconnect">;
    connectorId: z.ZodEnum<{
        pinterest: "pinterest";
        dropbox: "dropbox";
        x: "x";
        tiktok: "tiktok";
        youtube: "youtube";
        instagram: "instagram";
        facebook: "facebook";
        threads: "threads";
        "google-drive": "google-drive";
    }>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
}, z.core.$strip>, z.ZodObject<{
    action: z.ZodLiteral<"call">;
    referenceHandling: z.ZodOptional<z.ZodLiteral<"transient">>;
    referenceBinding: z.ZodOptional<z.ZodObject<{
        accountId: z.ZodUUID;
        revision: z.ZodString;
        primaryRevision: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    accountTarget: z.ZodOptional<z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>>;
    connectorId: z.ZodEnum<{
        pinterest: "pinterest";
        dropbox: "dropbox";
        x: "x";
        tiktok: "tiktok";
        youtube: "youtube";
        instagram: "instagram";
        facebook: "facebook";
        threads: "threads";
        "google-drive": "google-drive";
    }>;
    toolName: z.ZodEnum<{
        get_statistics: "get_statistics";
        list_references: "list_references";
        get_account: "get_account";
        list_files: "list_files";
        import_file: "import_file";
        upload_file: "upload_file";
        prepare_upload: "prepare_upload";
        get_publication: "get_publication";
        x_publish: "x_publish";
        tiktok_publish: "tiktok_publish";
        delete_posts: "delete_posts";
    }>;
    arguments: z.ZodRecord<z.ZodString, z.ZodUnknown>;
}, z.core.$strip>], "action">;
export type ConnectorAgentRequest = z.infer<typeof connectorAgentRequestSchema>;
/** What a platform handler receives; the host disconnects accounts itself. */
export type ConnectorAgentPlatformRequest = Exclude<ConnectorAgentRequest, {
    action: "disconnect";
}>;
/** One account the Agent disconnects. Every target is named; there is no "all". */
export declare const connectorDisconnectTarget: z.ZodObject<{
    accountId: z.ZodString;
    revision: z.ZodString;
    platform: z.ZodEnum<{
        pinterest: "pinterest";
        dropbox: "dropbox";
        x: "x";
        tiktok: "tiktok";
        youtube: "youtube";
        instagram: "instagram";
        facebook: "facebook";
        threads: "threads";
        "google-drive": "google-drive";
    }>;
}, z.core.$strict>;
export type ConnectorDisconnectTarget = z.infer<typeof connectorDisconnectTarget>;
export declare const connectorDisconnectTargets: z.ZodArray<z.ZodObject<{
    accountId: z.ZodString;
    revision: z.ZodString;
    platform: z.ZodEnum<{
        pinterest: "pinterest";
        dropbox: "dropbox";
        x: "x";
        tiktok: "tiktok";
        youtube: "youtube";
        instagram: "instagram";
        facebook: "facebook";
        threads: "threads";
        "google-drive": "google-drive";
    }>;
}, z.core.$strict>>;
export type ConnectorDisconnectResult = ConnectorDisconnectTarget & ({
    disconnected: true;
} | {
    code?: string;
    disconnected: false;
    error: string;
});
/**
 * Disconnects each target in turn and reports each one; a failure never stops
 * or undoes the others. The host binds disconnectOne to its own accounts.
 */
export declare function disconnectConnectorTargets(targets: readonly ConnectorDisconnectTarget[], disconnectOne: (target: ConnectorDisconnectTarget) => Promise<void>): Promise<{
    results: ConnectorDisconnectResult[];
    nextStep: string;
}>;
export type ConnectorAgentResponse = {
    ok: true;
    value: unknown;
}
/** code is the failure's machine-readable code, such as a reconnect. */
 | {
    ok: false;
    error: string;
    code?: string;
};
export interface EditorConnectorAgentRequest {
    kind: "connector_agent_request";
    requestId: string;
    projectId: string;
    userId: string;
    connectorSessionId?: string;
    /** Logical page identity; response correlation still uses the transport socket. */
    connectorClientId?: string;
    connectorBackendOrigin?: string;
    expiresAt: number;
    input: ConnectorAgentRequest;
}
export { facebookStatisticsInput } from "./d8b74cf4bc288d1dc3375d30";
export { instagramStatisticsInput } from "./956fc7a15b7afc42bf2e93e6";
export { threadsStatisticsInput } from "./a533a1648ea830a61a3cadbb";
export declare const xPublishSchema: z.ZodObject<{
    action: z.ZodEnum<{
        prepare: "prepare";
        cancel: "cancel";
        get_publication: "get_publication";
        publish: "publish";
        retry: "retry";
    }>;
    kind: z.ZodOptional<z.ZodEnum<{
        post: "post";
        article: "article";
    }>>;
    articleTitle: z.ZodOptional<z.ZodString>;
    coverImageAssetId: z.ZodOptional<z.ZodString>;
    text: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    mode: z.ZodOptional<z.ZodEnum<{
        publish: "publish";
        draft: "draft";
    }>>;
    exportTaskId: z.ZodOptional<z.ZodString>;
    videoAssetId: z.ZodOptional<z.ZodString>;
    imageAssetIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    approvalId: z.ZodOptional<z.ZodString>;
    publicationRequestId: z.ZodOptional<z.ZodString>;
    postId: z.ZodOptional<z.ZodString>;
    direct: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export declare const instagramPublishInput: z.ZodObject<{
    action: z.ZodEnum<{
        prepare: "prepare";
        cancel: "cancel";
        get_publication: "get_publication";
        publish: "publish";
        retry: "retry";
    }>;
    exportTaskId: z.ZodOptional<z.ZodString>;
    videoAssetId: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    shareToFeed: z.ZodOptional<z.ZodBoolean>;
    approvalId: z.ZodOptional<z.ZodString>;
    publicationRequestId: z.ZodOptional<z.ZodString>;
    direct: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export declare const facebookPublishInput: z.ZodObject<{
    action: z.ZodEnum<{
        prepare: "prepare";
        cancel: "cancel";
        get_publication: "get_publication";
        publish: "publish";
        retry: "retry";
    }>;
    exportTaskId: z.ZodOptional<z.ZodString>;
    videoAssetId: z.ZodOptional<z.ZodString>;
    pageId: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    approvalId: z.ZodOptional<z.ZodString>;
    publicationRequestId: z.ZodOptional<z.ZodString>;
    direct: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export declare const threadsPublishInput: z.ZodObject<{
    action: z.ZodEnum<{
        prepare: "prepare";
        cancel: "cancel";
        get_publication: "get_publication";
        publish: "publish";
        retry: "retry";
    }>;
    exportTaskId: z.ZodOptional<z.ZodString>;
    videoAssetId: z.ZodOptional<z.ZodString>;
    text: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    approvalId: z.ZodOptional<z.ZodString>;
    publicationRequestId: z.ZodOptional<z.ZodString>;
    direct: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strict>;
export declare const connectorToolSchemas: {
    list_references: z.ZodObject<{
        pinId: z.ZodOptional<z.ZodString>;
        boardId: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
        kind: z.ZodEnum<{
            boards: "boards";
            pins: "pins";
        }>;
        query: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    tiktok_publish: z.ZodObject<{
        action: z.ZodEnum<{
            prepare: "prepare";
            cancel: "cancel";
            get_publication: "get_publication";
            publish: "publish";
            retry: "retry";
        }>;
        mode: z.ZodOptional<z.ZodEnum<{
            direct: "direct";
            inbox: "inbox";
        }>>;
        exportTaskId: z.ZodOptional<z.ZodString>;
        videoAssetId: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        privacyLevel: z.ZodOptional<z.ZodEnum<{
            PUBLIC_TO_EVERYONE: "PUBLIC_TO_EVERYONE";
            MUTUAL_FOLLOW_FRIENDS: "MUTUAL_FOLLOW_FRIENDS";
            FOLLOWER_OF_CREATOR: "FOLLOWER_OF_CREATOR";
            SELF_ONLY: "SELF_ONLY";
        }>>;
        videoCoverTimestampMs: z.ZodOptional<z.ZodNumber>;
        approvalId: z.ZodOptional<z.ZodString>;
        publicationRequestId: z.ZodOptional<z.ZodString>;
        allowComment: z.ZodOptional<z.ZodBoolean>;
        allowDuet: z.ZodOptional<z.ZodBoolean>;
        allowStitch: z.ZodOptional<z.ZodBoolean>;
        ownBrand: z.ZodOptional<z.ZodBoolean>;
        brandedContent: z.ZodOptional<z.ZodBoolean>;
        brandedContentPolicyConfirmed: z.ZodOptional<z.ZodBoolean>;
        musicUsageConfirmed: z.ZodOptional<z.ZodBoolean>;
        direct: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>;
    x_publish: z.ZodObject<{
        action: z.ZodEnum<{
            prepare: "prepare";
            cancel: "cancel";
            get_publication: "get_publication";
            publish: "publish";
            retry: "retry";
        }>;
        kind: z.ZodOptional<z.ZodEnum<{
            post: "post";
            article: "article";
        }>>;
        articleTitle: z.ZodOptional<z.ZodString>;
        coverImageAssetId: z.ZodOptional<z.ZodString>;
        text: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        mode: z.ZodOptional<z.ZodEnum<{
            publish: "publish";
            draft: "draft";
        }>>;
        exportTaskId: z.ZodOptional<z.ZodString>;
        videoAssetId: z.ZodOptional<z.ZodString>;
        imageAssetIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        approvalId: z.ZodOptional<z.ZodString>;
        publicationRequestId: z.ZodOptional<z.ZodString>;
        postId: z.ZodOptional<z.ZodString>;
        direct: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strict>;
    get_statistics: z.ZodUnion<readonly [z.ZodObject<{
        videoIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        query: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
        pageSize: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>, z.ZodUnion<readonly [z.ZodObject<{
        postIds: z.ZodArray<z.ZodString>;
        refresh: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>, z.ZodObject<{
        cursor: z.ZodOptional<z.ZodString>;
        startTime: z.ZodOptional<z.ZodString>;
        endTime: z.ZodOptional<z.ZodString>;
        maxPosts: z.ZodOptional<z.ZodNumber>;
        refresh: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>]>, z.ZodUnion<readonly [z.ZodObject<{
        videoIds: z.ZodArray<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        cursor: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>]>, z.ZodObject<{
        mediaId: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
        includeComments: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>, z.ZodObject<{
        pageId: z.ZodOptional<z.ZodString>;
        videoId: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        mediaId: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>;
    get_account: z.ZodObject<{}, z.core.$strict>;
    delete_posts: z.ZodObject<{
        postIds: z.ZodArray<z.ZodString>;
    }, z.core.$strict>;
    list_files: z.ZodObject<{
        folder: z.ZodOptional<z.ZodString>;
        query: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    import_file: z.ZodObject<{
        fileId: z.ZodString;
    }, z.core.$strict>;
    upload_file: z.ZodObject<{
        action: z.ZodDefault<z.ZodEnum<{
            status: "status";
            cancel: "cancel";
            retry: "retry";
            upload: "upload";
        }>>;
        exportTaskId: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        folder: z.ZodOptional<z.ZodString>;
        sharePublicly: z.ZodOptional<z.ZodBoolean>;
        uploadRequestId: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
    prepare_upload: z.ZodObject<{
        exportTaskId: z.ZodString;
        title: z.ZodString;
    }, z.core.$strict>;
    get_publication: z.ZodObject<{
        approvalId: z.ZodOptional<z.ZodString>;
        publicationRequestId: z.ZodOptional<z.ZodString>;
        exportTaskId: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
};
export declare const googleDriveListFilesSchema: z.ZodObject<{
    query: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export declare const googleDriveUploadFileSchema: z.ZodObject<{
    action: z.ZodDefault<z.ZodEnum<{
        status: "status";
        cancel: "cancel";
        retry: "retry";
        upload: "upload";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    exportTaskId: z.ZodOptional<z.ZodString>;
    sharePublicly: z.ZodOptional<z.ZodBoolean>;
    uploadRequestId: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export declare const dropboxUploadFileSchema: z.ZodObject<{
    folder: z.ZodOptional<z.ZodString>;
    action: z.ZodDefault<z.ZodEnum<{
        status: "status";
        cancel: "cancel";
        retry: "retry";
        upload: "upload";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    exportTaskId: z.ZodOptional<z.ZodString>;
    uploadRequestId: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export declare const xPrepareUploadSchema: z.ZodObject<{
    exportTaskId: z.ZodString;
    title: z.ZodString;
}, z.core.$strict>;
export declare function connectorTools(provider: AgentConnectorProvider): {
    name: "get_statistics" | "get_account" | "list_files" | "import_file" | "upload_file" | "prepare_upload" | "get_publication" | "delete_posts";
    description: string;
    inputSchema: z.core.ZodStandardJSONSchemaPayload<z.ZodUnion<readonly [z.ZodObject<{
        postIds: z.ZodArray<z.ZodString>;
        refresh: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>, z.ZodObject<{
        cursor: z.ZodOptional<z.ZodString>;
        startTime: z.ZodOptional<z.ZodString>;
        endTime: z.ZodOptional<z.ZodString>;
        maxPosts: z.ZodOptional<z.ZodNumber>;
        refresh: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>]> | z.ZodUnion<readonly [z.ZodObject<{
        videoIds: z.ZodArray<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        cursor: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strict>]> | z.ZodObject<{}, z.core.$strict>>;
    billing: {
        chatcutCredits: 0 | null;
        providerBilling: "unknown" | "may_charge";
        amount: null;
        currency: null;
        note: string;
    };
    readOnly: boolean;
}[] | {
    name: "list_references";
    description: string;
    inputSchema: z.core.ZodStandardJSONSchemaPayload<z.ZodObject<{
        pinId: z.ZodOptional<z.ZodString>;
        boardId: z.ZodOptional<z.ZodString>;
        cursor: z.ZodOptional<z.ZodString>;
        kind: z.ZodEnum<{
            boards: "boards";
            pins: "pins";
        }>;
        query: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    readOnly: boolean;
}[];
