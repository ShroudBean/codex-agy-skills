import { z } from "zod";
import type { ChatReference } from "./288ef0e5658f7404152efcee";
import type { ConnectorAgentRequest } from "./37375e2e8be0de54a8d673e3";
export declare const connectorReferenceScopeSchema: z.ZodObject<{
    backendOrigin: z.ZodURL;
    userId: z.ZodString;
    projectId: z.ZodString;
    chatId: z.ZodString;
    clientId: z.ZodString;
}, z.core.$strict>;
export type ConnectorReferenceScope = z.infer<typeof connectorReferenceScopeSchema>;
export declare const connectorReferenceSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    provider: z.ZodLiteral<"dropbox">;
    publication: z.ZodOptional<z.ZodNever>;
    file: z.ZodOptional<z.ZodObject<{
        fileId: z.ZodString;
        fileRevision: z.ZodString;
        name: z.ZodString;
        size: z.ZodOptional<z.ZodNumber>;
        mimeType: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    scope: z.ZodObject<{
        backendOrigin: z.ZodURL;
        userId: z.ZodString;
        projectId: z.ZodString;
        chatId: z.ZodString;
        clientId: z.ZodString;
    }, z.core.$strict>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
}, z.core.$strict>, z.ZodObject<{
    provider: z.ZodLiteral<"x">;
    post: z.ZodOptional<z.ZodObject<{
        postId: z.ZodString;
        text: z.ZodString;
        createdAt: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    scope: z.ZodObject<{
        backendOrigin: z.ZodURL;
        userId: z.ZodString;
        projectId: z.ZodString;
        chatId: z.ZodString;
        clientId: z.ZodString;
    }, z.core.$strict>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
    publication: z.ZodOptional<z.ZodObject<{
        approvalId: z.ZodString;
        exportTaskId: z.ZodOptional<z.ZodString>;
        publicationRequestId: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    provider: z.ZodLiteral<"tiktok">;
    publication: z.ZodOptional<z.ZodNever>;
    video: z.ZodOptional<z.ZodObject<{
        createdAt: z.ZodOptional<z.ZodString>;
        shareUrl: z.ZodURL;
        text: z.ZodString;
        videoId: z.ZodString;
    }, z.core.$strict>>;
    scope: z.ZodObject<{
        backendOrigin: z.ZodURL;
        userId: z.ZodString;
        projectId: z.ZodString;
        chatId: z.ZodString;
        clientId: z.ZodString;
    }, z.core.$strict>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
}, z.core.$strict>, z.ZodObject<{
    provider: z.ZodLiteral<"youtube">;
    publication: z.ZodOptional<z.ZodNever>;
    video: z.ZodOptional<z.ZodObject<{
        thumbnailUrl: z.ZodOptional<z.ZodURL>;
        title: z.ZodString;
        videoId: z.ZodString;
    }, z.core.$strict>>;
    scope: z.ZodObject<{
        backendOrigin: z.ZodURL;
        userId: z.ZodString;
        projectId: z.ZodString;
        chatId: z.ZodString;
        clientId: z.ZodString;
    }, z.core.$strict>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
}, z.core.$strict>, z.ZodObject<{
    provider: z.ZodLiteral<"instagram">;
    publication: z.ZodOptional<z.ZodNever>;
    media: z.ZodOptional<z.ZodObject<{
        mediaId: z.ZodString;
        caption: z.ZodString;
        timestamp: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    scope: z.ZodObject<{
        backendOrigin: z.ZodURL;
        userId: z.ZodString;
        projectId: z.ZodString;
        chatId: z.ZodString;
        clientId: z.ZodString;
    }, z.core.$strict>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
}, z.core.$strict>, z.ZodObject<{
    provider: z.ZodLiteral<"facebook">;
    publication: z.ZodOptional<z.ZodNever>;
    video: z.ZodOptional<z.ZodObject<{
        videoId: z.ZodString;
        pageId: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        createdTime: z.ZodOptional<z.ZodString>;
        permalinkUrl: z.ZodOptional<z.ZodURL>;
    }, z.core.$strict>>;
    scope: z.ZodObject<{
        backendOrigin: z.ZodURL;
        userId: z.ZodString;
        projectId: z.ZodString;
        chatId: z.ZodString;
        clientId: z.ZodString;
    }, z.core.$strict>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
}, z.core.$strict>, z.ZodObject<{
    provider: z.ZodLiteral<"threads">;
    publication: z.ZodOptional<z.ZodNever>;
    post: z.ZodOptional<z.ZodObject<{
        mediaId: z.ZodString;
        text: z.ZodString;
        timestamp: z.ZodOptional<z.ZodString>;
        permalink: z.ZodOptional<z.ZodURL>;
    }, z.core.$strict>>;
    scope: z.ZodObject<{
        backendOrigin: z.ZodURL;
        userId: z.ZodString;
        projectId: z.ZodString;
        chatId: z.ZodString;
        clientId: z.ZodString;
    }, z.core.$strict>;
    accountTarget: z.ZodObject<{
        accountId: z.ZodString;
        revision: z.ZodString;
    }, z.core.$strict>;
}, z.core.$strict>], "provider">;
export type ConnectorReference = z.infer<typeof connectorReferenceSchema>;
export declare function connectorChatReference(value: ConnectorReference): ChatReference;
export declare function connectorReferencesForScope(references: readonly ChatReference[], scope: Pick<ConnectorReferenceScope, "userId" | "projectId" | "chatId">): ConnectorReference[];
export declare function bindConnectorReferences(input: ConnectorAgentRequest, references: readonly ConnectorReference[]): ConnectorAgentRequest;
export declare function connectorReferenceContext(ref: ConnectorReference): string;
