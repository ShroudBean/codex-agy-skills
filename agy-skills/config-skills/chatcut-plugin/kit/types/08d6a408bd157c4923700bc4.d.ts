import type { MagpieChatSettings } from "./7e0b0dd61356c5962de4d0ce";
import type { ChatHiddenContextMessage } from "./ba9cceb6723219f805c7d091";
import type { ChatReference } from "./288ef0e5658f7404152efcee";
import type { LocalDisplayReference } from "./bc1b319cefc13cd54eddb403";
import type { AgentExecutionTarget } from "./518ad3e3f320fa6798ec802a";
import type { MemoryChatMessageModel } from "./3ed40d6a923706c0a29ff2b9";
import type { MemoryChatReplyBlockModel, MemoryChatReplyModel } from "./3ed40d6a923706c0a29ff2b9";
import type { ScreenplayContextReceipt } from "./d44569988c2f2ecbb0daf327";
import type { WritingDocumentContextReceipt } from "./ed96b7aff4df8701598d5f94";
import type { AgentWorkTiming } from "./e056bbd87869b44ed2d440e9";
import type { ConnectorAccountSelection, ConnectorProviderIntent } from "./92559d5a42767d66f89bfdde";
import type { LocalSkillAttachment } from "./67cfe8d1fa01c09425560a3e";
import type { ToolResultImageInspection } from "./cb5f985846b2e312c6faf173";
export declare const CHAT_HISTORY_READ_ERROR = "chat_history_read";
export declare class ProjectChatDirectoryError extends Error {
    readonly code: string;
    constructor(cause?: NodeJS.ErrnoException);
}
export declare const PROJECT_CHAT_ID_PATTERN: RegExp;
export declare const PROJECT_CHAT_ENTRY_NAME_PATTERN: RegExp;
/** Cloud chat blocks can store the SDK session ID in metadata. */
export declare function readChatBlockSdkSessionId(sdkSessionId: unknown, metadata: unknown): string | undefined;
/** A saved or projected message date, without coercing legacy metadata. */
export declare function readChatCreatedAt(value: unknown): number | undefined;
/** A project or specific timeline a turn changed or created. */
export interface TurnProjectTarget {
    projectId: string;
    timelineId?: string;
}
/** A saved turn's unseen deliverable targets: unique valid entries, or none. */
export declare function readTurnProjectTargets(value: unknown): TurnProjectTarget[] | undefined;
/** A saved turn's project ids: unique non-empty strings, or none. */
export declare function readTurnProjectIds(value: unknown): string[] | undefined;
/** Resolves turn-end modified project and deliverable target fields for streaming state. */
export declare function readTurnCompletionProjects(completesNow: boolean, metadata: {
    modifiedProjectIds?: unknown;
    unseenProjectIds?: unknown;
    unseenTargets?: unknown;
} | undefined, baseState: {
    projectIds?: string[];
    unseenProjectIds?: string[];
    unseenTargets?: TurnProjectTarget[];
}): {
    projectIds?: string[];
    unseenProjectIds?: string[];
    unseenTargets?: TurnProjectTarget[];
};
/**
 * A send time from the renderer, which is untrusted: epoch ms, never later
 * than when it arrives.
 */
export declare function readSentAt(value: unknown, now?: number): number | undefined;
export declare function isCanonicalProjectChatFile(relativePath: string): boolean;
/** A message the user sent into a running turn, and where the turn read it. */
export interface ProjectChatSteering {
    localAttachmentSource?: LocalAttachmentSourceHandle;
    authorId?: string;
    /** Frozen application context for this request; never a display block or tool. */
    contexts?: ChatHiddenContextMessage[];
    /** How many of the reply's blocks came before the agent read it. */
    blockIndex: number;
    chatReferences?: ChatReference[];
    /** When the user sent it (epoch ms); older records have none. */
    createdAt?: number;
    localReferences?: LocalDisplayReference[];
    localSkills?: LocalSkillAttachment[];
    requestId: string;
    text: string;
}
export type ProjectChatReplyModel = Omit<MemoryChatReplyModel, "blocks"> & {
    blocks: Array<MemoryChatReplyBlockModel & {
        imageInspection?: ToolResultImageInspection;
        /** A nested agent's call: the Agent call that ran it. */
        parentToolCallId?: string;
    }>;
    steering?: ProjectChatSteering[];
    /** Optional host-clock evidence; older replies retain their legacy duration. */
    workTiming?: AgentWorkTiming;
    /** Projects this turn changed or created, as the turn reported them. */
    projectIds?: string[];
    /** Of those, the ones not on screen when the turn ended. */
    unseenProjectIds?: string[];
    /** Specific projects or timelines changed this turn that were not on screen when it ended. */
    unseenTargets?: TurnProjectTarget[];
};
export interface AgentWakeMarker {
    target: "generation" | "transcription" | "upload" | "avatar" | "video-translation";
    items: Array<{
        name: string | null;
        status: string;
        succeeded: boolean;
    }>;
}
export interface PendingAgentWake {
    id: string;
    target: AgentWakeMarker["target"];
    createdAt: number;
    status: "waiting" | "ready";
    items: Array<{
        name: string | null;
    }>;
}
export interface ProjectChatPeerMessageNotice {
    /** Another ChatCut chat or external MCP client sent this message. */
    source: "peer-message";
    messageId: string;
    /**
     * message: another chat wrote it; report: ChatCut relays how chats this one
     * asked ended a turn.
     */
    kind?: "message" | "report";
    fromProjectId?: string;
    fromProjectName?: string;
    fromChatId?: string;
    fromChatTitle?: string;
    fromAgentLabel?: string;
    /** For kind "report": one line per chat that reported. */
    reports?: ChatReportSummary[];
}
/** How one chat's turn ended, as relayed to the chat that asked. */
export interface ChatReportSummary {
    chatId: string;
    projectId: string;
    projectName?: string;
    title: string;
    engineLabel?: string;
    how: "failed" | "finished" | "stopped" | "waiting";
    /** Its final message of the turn, up to CHAT_REPORT_EXCERPT_CHARS. */
    excerpt?: string;
}
export declare function readPeerMessageMeta(peer: {
    fromAgentLabel?: unknown;
    fromChatId?: unknown;
    fromChatTitle?: unknown;
    fromProjectId?: unknown;
    fromProjectName?: unknown;
    kind?: unknown;
    messageId: string;
    reports?: unknown;
}): Omit<ProjectChatPeerMessageNotice, "source">;
export declare function readChatReportSummaries(value: unknown): ChatReportSummary[] | undefined;
export type ProjectChatInternalNotice = {
    source: "agent-wake";
    /** The wait it continues; absent when the Agent continued by itself. */
    wakeId?: string;
    marker?: AgentWakeMarker;
    /** Omit the wake divider row too (used for seamless result handoffs). */
    silent?: boolean;
} | {
    /** A scheduled task's run sent this message into the chat. */
    source: "scheduled-run";
    runId: string;
    taskId: string;
    taskTitle: string;
} | {
    /** A remote WeChat ClawBot message triggered this turn. */
    source: "weixin-claw";
    runId: string;
    weixinMessageId?: string;
} | ProjectChatPeerMessageNotice;
/** A path-free address of sources accepted by main for one user message. */
export interface LocalAttachmentSourceHandle {
    entrySortKey: number;
    requestId: string;
}
export type ProjectChatMessageModel = Omit<MemoryChatMessageModel, "reply"> & {
    /** Frozen voice selection context; excluded from visible prompt/reply blocks. */
    contexts?: ChatHiddenContextMessage[];
    connectorSelections?: ConnectorAccountSelection[];
    connectorProviderIntents?: ConnectorProviderIntent[];
    /** When the user sent it (epoch ms); older entries have none. */
    createdAt?: number;
    screenplayContext?: ScreenplayContextReceipt;
    writingDocumentContext?: WritingDocumentContextReceipt;
    internalNotice?: ProjectChatInternalNotice;
    reply?: ProjectChatReplyModel;
};
export interface ProjectChatBlock {
    aborted?: boolean;
    authorId?: null | string;
    blockType: "text" | "tool_call";
    createdAt?: number;
    id: string;
    metadata?: unknown;
    projectId: string;
    protocolSeq?: null | number;
    requestId?: null | string;
    role: "assistant" | "user";
    sdkSessionId?: null | string;
    sortKey: number;
    source?: null | string;
    text?: null | string;
    toolName?: null | string;
    toolStatus?: "calling" | "completed" | "error" | "interrupted" | "pending" | null;
}
export interface ProjectChatTurnEntry {
    message: ProjectChatMessageModel;
    projectId: string;
    sortKey: number;
    localAttachmentSource?: LocalAttachmentSourceHandle;
    block?: never;
}
export type ProjectChatHistoryEntry = ProjectChatTurnEntry | {
    block: ProjectChatBlock;
    message?: never;
};
export interface ProjectChatPage {
    /** Stable visible conversation identity; independent of transport/provider sessions. */
    chatId: string;
    /** One slot per visible disk entry, newest first. */
    entries: ProjectChatHistoryEntry[];
    nextCursor: number | null;
    success: boolean;
}
export type ChatActivity = "idle" | "needs-input" | "working";
export type ProjectChatActivity = Record<string, ChatActivity>;
export interface ChatSummary {
    chatId: string;
    /**
     * The chat's AI title when one was saved, else its first readable user
     * prompt. Empty when nothing has been said yet — the renderer supplies the
     * placeholder.
     */
    label: string;
    /** True for chats automatically created for a project-level scheduled run. */
    scheduledRun?: boolean;
    /** Latest entry's file modification time in milliseconds; `0` with no records. */
    updatedAt?: number;
    /** Highest entry key on disk; `0` for a chat with no records yet. */
    updatedSortKey: number;
}
export interface ProjectChatList {
    activeChatId: string;
    /** Active chat first, then by `updatedAt` descending, `chatId` breaking ties. */
    chats: ChatSummary[];
}
export interface ProjectChatInferenceSelection {
    effort?: string;
    effortConfigId?: string;
    model?: string;
    modelConfigId?: string;
    modelTier?: "standard" | "max";
    speed?: boolean | string;
    updatedAt?: number;
}
export interface ProjectChatExecutionTargetState extends MagpieChatSettings {
    /** Use the device default without persisting it during a read-only open. */
    readOnly?: boolean;
    executionTarget: AgentExecutionTarget;
    /** Optional model/effort/tier/speed selection persisted alongside this chat's Agent. */
    inference?: ProjectChatInferenceSelection;
    /** False only for a chat that has never chosen an Agent. */
    stored: boolean;
}
export type ProjectChatContext = Partial<ChatHiddenContextMessage> & {
    id: string;
    metadata?: Record<string, unknown>;
    requestId?: string;
};
/**
 * Every write names the chat it means, so a write issued before the user
 * switched lands in the chat that issued it instead of following the
 * selection. Only `read` may omit the chat, and only to bootstrap a caller
 * that has never seen a chat id.
 *
 * Selection is navigation only. Creating/selecting a chat does not cancel or
 * redirect a turn already owned by another chat.
 */
export interface ProjectChatBridge {
    read(projectId: string, chatId: string | undefined, beforeSortKey?: number): Promise<ProjectChatPage>;
    reserve(projectId: string, chatId: string, count: number): Promise<number[]>;
    append(projectId: string, chatId: string, blocks: ProjectChatBlock[]): Promise<ProjectChatBlock[]>;
    update(projectId: string, chatId: string, sortKey: number, id: string, patch: {
        metadata?: Record<string, unknown>;
        requestId?: string;
        text?: string;
    }): Promise<ProjectChatBlock>;
    writeContext(projectId: string, chatId: string, context: ProjectChatContext): Promise<void>;
    /** Null when a read-only Project has no conversations yet. */
    listChats(projectId: string): Promise<ProjectChatList | null>;
    /** Public conversation choice only. Private provider session ids live elsewhere. */
    readExecutionTarget(projectId: string, chatId: string): Promise<ProjectChatExecutionTargetState>;
    /** Changes the Agent for this visible conversation without replacing its history. */
    setExecutionTarget(projectId: string, chatId: string, target: AgentExecutionTarget): Promise<void>;
    /** Creates an empty chat and selects it. */
    createChat(projectId: string): Promise<{
        chatId: string;
    }>;
    selectChat(projectId: string, chatId: string, options?: {
        ensureIfMissing?: boolean;
        title?: string;
    }): Promise<void>;
    /** Deletes the named idle conversations, retaining a valid selection. */
    deleteChats(projectId: string, chatIds: string[]): Promise<ProjectChatList>;
}
