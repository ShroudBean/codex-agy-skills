import type { AgentModel } from "./b726fe96d8095393e584da31";
import type { AgentConfigSnapshot, AgentRetryProgress, AgentSkillAttachment, DebugContextPayload, MotionGraphicTier, OutputType, QuestionBlock, StreamingPhase } from "./c66f532748678fae49ce7658";
import type { TextBlock as BaseTextBlock, ThinkingBlock } from "./d9052604c5c74ecc35580bf1";
import type { ChatReference } from "./288ef0e5658f7404152efcee";
import type { LocalPathReference, LocalPathReferenceKind } from "./bc1b319cefc13cd54eddb403";
import type { HiddenContextSections } from "./10c29f86bab6e3cade92b885";
import type { AgentToolCategory, AgentToolVisibility } from "./518ad3e3f320fa6798ec802a";
import type { ScreenplayContextReceipt } from "./d44569988c2f2ecbb0daf327";
import type { WritingDocumentContextReceipt } from "./ed96b7aff4df8701598d5f94";
import type { DesktopAgentRuntimeInfo } from "./1713bc061b6f1b96c1084572";
import type { AgentErrorEvidence } from "./85b65a7e9c200a5c5feee64f";
import type { DesktopModelValue as ModelValue } from "./036252c614f834ba318c5db5";
import type { AgentWorkTiming } from "./e056bbd87869b44ed2d440e9";
import type { ConnectorAccountSelection, ConnectorProviderIntent } from "./92559d5a42767d66f89bfdde";
import type { DelegationProgress } from "./3d24070ca508ae652f0d7f01";
import type { LocalSkillAttachment } from "./67cfe8d1fa01c09425560a3e";
import type { PersistedGenerationFailure } from "./589b90f96baa6351590530e7";
import type { AgentWakeMarker, ChatReportSummary, LocalAttachmentSourceHandle, TurnProjectTarget } from "./08d6a408bd157c4923700bc4";
import type { TemplateAsset } from "./10c5899403e73887a01b8693";
import type { ToolResultImageSource } from "./cb5f985846b2e312c6faf173";
export type { AgentConfigSnapshot, AgentSkillAttachment, DebugContextPayload, MotionGraphicTier, OutputType, QuestionBlock, StreamingPhase, ThinkingBlock, };
export { DEFAULT_VIDEO_GENERATION_MODEL, HAPPYWAN_VIDEO_DURATIONS, KLING4_FLASH_VIDEO_DURATIONS, KLING4_VIDEO_ASPECT_RATIOS, KLING4_VIDEO_DURATIONS, KLING45_PREVIEW_VIDEO_DURATIONS, KLING_VIDEO_ASPECT_RATIOS, KLING_VIDEO_DURATIONS, MAGI2_VIDEO_DURATIONS, MINIMAX_H3_MAX_VIDEO_DURATIONS, OMNI_VIDEO_ASPECT_RATIOS, OMNI_VIDEO_DURATIONS, SEEDANCE2_FAST_VIDEO_DURATIONS, SEEDANCE25_VIDEO_DURATIONS, VIDEO_ASPECT_RATIOS, VIDEO_DURATIONS, type VideoAspectRatio, type VideoReferenceMode, } from "./ff8a4e1f8aa8d433f1203ccd";
/** Provisioned configs and the Gemini rollout can run models the dev picker no longer lists. */
export type AgentModelId = AgentModel | ModelValue;
export type AgentChatProps = {
    projectId: string;
    conversationId?: never;
} | {
    conversationId: string;
    projectId?: string | null;
    onSelectConversation?: (id: string | null) => void;
};
export type Block = QuestionBlock | TextBlock | ThinkingBlock | ToolCallBlock;
export type ChatMode = "agent" | "image" | "video";
export interface ComposerLocalPathDraft extends LocalReference {
    absolutePath: string;
    /** Clipboard images stay hidden from My Assets until their prompt is accepted. */
    origin?: "clipboard";
    pathKind: LocalPathReferenceKind;
    sourceFile?: File;
}
export interface ComposerUploadDraft extends LocalReference {
    file: File;
    localPath?: string;
    /** Clipboard images stay hidden from My Assets until their prompt is accepted. */
    origin?: "clipboard";
}
export interface LocalReference {
    category: LocalReferenceCategory;
    displayName: string;
    id: string;
    metadata: {
        /** Known for footage the composer has already read, shown on its chip. */
        durationSeconds?: number;
        filename: string;
        fileSize: number;
        mimeType: string;
        thumbnailDataUrl?: string;
    };
    type: "local";
}
export type LocalReferenceCategory = Extract<ChatReference["category"], "audio" | "file" | "gif" | "image" | "svg" | "video">;
/** The scheduled task whose run sent a message. */
export interface ScheduledRunMark {
    taskId: string;
    taskTitle: string;
}
/** Another ChatCut chat or external MCP client that sent a peer message. */
export interface PeerMessageMeta {
    fromAgentLabel?: string;
    fromChatId?: string;
    fromChatTitle?: string;
    fromProjectId?: string;
    fromProjectName?: string;
    /** report: reports ChatCut relays from chats this chat asked. */
    kind?: "message" | "report";
    messageId: string;
    reports?: ChatReportSummary[];
}
/** Marks a user message delivered remotely from WeChat ClawBot. */
export interface WeixinClawMark {
    runId: string;
    weixinMessageId?: string;
}
export interface PendingUserMessage {
    peerMessage?: PeerMessageMeta;
    scheduledRun?: ScheduledRunMark;
    weixinClaw?: WeixinClawMark;
    screenplayContext?: ScreenplayContextReceipt;
    writingDocumentContext?: WritingDocumentContextReceipt;
    localSkills?: LocalSkillAttachment[];
    /**
     * Multiplayer attribution. The prompter's userId — set so the optimistic
     * bubble + streaming assistant reply render the right author dot / "for X"
     * badge before persistence catches up.
     */
    connectorSelections?: ConnectorAccountSelection[];
    connectorProviderIntents?: ConnectorProviderIntent[];
    agentSkills?: AgentSkillAttachment[];
    authorId?: null | string;
    chatReferences: ChatReference[];
    createdAt?: number;
    localReferences: LocalReference[];
    projectId: string | null;
    requestId?: string;
    /** Stable from the first optimistic paint, before expansion or a request ID. */
    submissionId: string;
    text: string;
}
export interface TemplateMentionPreview {
    previewAsset: null | TemplateAsset;
    thumbnailUrl: null | string;
}
export type VideoGenPendingAsset = undefined | {
    assetIds: string[];
    key: number;
    mode: ChatMode;
};
export declare function toLocalPathReference(draft: ComposerLocalPathDraft): LocalPathReference;
export type MessageSource = "agent-wake" | "external-api" | "openai-codex" | "peer-message" | "user";
/** A conversation turn queued behind another conversation working on a project. */
export interface ProjectWaitMarkerData {
    projectId: string;
    projectName: string;
    waitingForConversationId?: string;
    /** When the line was written, that chat was stopped on a question to the user. */
    ownerWaitsForUser?: boolean;
    /** True once the wait ended (lock acquired, cancelled, or failed). */
    resolved?: boolean;
}
export interface Message {
    /** On a turn's last answer: the projects that turn changed or created. */
    projectIds?: string[];
    /** Of those, the ones not on screen when the turn ended. */
    unseenProjectIds?: string[];
    /** Specific projects or timelines changed this turn that need locator cards. */
    unseenTargets?: TurnProjectTarget[];
    projectWait?: ProjectWaitMarkerData;
    peerMessage?: PeerMessageMeta;
    scheduledRun?: ScheduledRunMark;
    weixinClaw?: WeixinClawMark;
    voiceReferenceOffsets?: Array<{
        offset: number;
        referenceIds: string[];
        selectionId?: string;
    }>;
    archiveBlockOffset?: number;
    archiveRequestId?: string;
    presentationActive?: boolean;
    presentationId?: string;
    presentationKind?: "display" | "input" | "question" | "speech" | "work";
    screenplayContext?: ScreenplayContextReceipt;
    writingDocumentContext?: WritingDocumentContextReceipt;
    localSkills?: LocalSkillAttachment[];
    agentWake?: AgentWakeMarker;
    agentWakeSilent?: boolean;
    runtimeInfo?: DesktopAgentRuntimeInfo;
    /**
     * Multiplayer attribution. For user messages: the prompter's userId. For
     * assistant messages: the userId of the human whose prompt produced this
     * assistant response (so the bubble can render "for Alice"). Null on
     * legacy rows that pre-date the multiplayer authorId column.
     */
    connectorSelections?: ConnectorAccountSelection[];
    connectorProviderIntents?: ConnectorProviderIntent[];
    agentSkills?: AgentSkillAttachment[];
    authorId?: null | string;
    blocks: Block[];
    chatReferences: ChatReference[];
    /** When the user sent it (epoch ms); older saved prompts have none. */
    createdAt?: number;
    /** Elapsed turn time minus saved blocking waits; legacy replies keep elapsed time. */
    durationMs?: number;
    waitedMs?: number;
    generationFailure?: PersistedGenerationFailure;
    generationTier?: MotionGraphicTier;
    error?: AgentErrorEvidence & {
        cause?: unknown;
        errorClass?: string;
        errorCode?: number | string;
        errorMessage?: string;
        errorName?: string;
        operation?: string;
        stage?: string;
        userMessage?: string;
    };
    hiddenContext?: HiddenContextSections;
    jobId?: string;
    kind?: "default" | "system";
    localAttachmentSource?: LocalAttachmentSourceHandle;
    localReferences: LocalReference[];
    requestId?: string;
    role: "assistant" | "user";
    scenarioId?: "image-gen" | "motion-graphic" | "video-gen";
    sdkSessionId?: string;
    source?: MessageSource;
    status?: "cancelled" | "failed" | "preparing" | "started";
}
export interface StreamingState {
    acpAgentId?: string;
    blocks: Block[];
    workTiming?: AgentWorkTiming;
    /** Projects the turn changed or created, once it finished. */
    projectIds?: string[];
    /** Of those, the ones not on screen when the turn ended. */
    unseenProjectIds?: string[];
    /** Specific projects or timelines changed this turn that need locator cards. */
    unseenTargets?: TurnProjectTarget[];
    /** When the agent reported the turn finished (its own clock). */
    completedAt?: number;
    creditBlocked?: boolean;
    error?: Message["error"];
    /** When the turn's first output arrived (its own clock). */
    firstOutputAt?: number;
    isComplete: boolean;
    lastTokenAt?: number;
    phase?: StreamingPhase;
    phaseStartedAt?: number;
    retryProgress?: AgentRetryProgress;
    /** When the retry in retryProgress was reported (epoch ms). */
    retryReportedAt?: number;
    /** How long the agent says the turn worked, when it reports one. */
    reportedDurationMs?: number;
    sdkSessionId?: string;
    startedAt?: number;
    status?: Message["status"];
    steeringBoundaries: SteeringBoundary[];
    toolCallIndex: Map<string, number>;
}
export interface SteeringBoundary {
    localSkills?: LocalSkillAttachment[];
    authorId?: null | string;
    blockIndex: number;
    chatReferences: ChatReference[];
    localAttachmentSource?: LocalAttachmentSourceHandle;
    /** When the user sent it (epoch ms); older saved turns have none. */
    createdAt?: number;
    localReferences: LocalReference[];
    requestId: string;
    text: string;
}
export interface TextBlock extends BaseTextBlock {
    /** Keep the latest requested update visible during a live edit. */
    progressUpdate?: boolean;
}
export interface ToolCallBlock {
    id: string;
    tool: ToolCallState;
    type: "tool_call";
}
export interface ToolCallState {
    delegation?: DelegationProgress[];
    /** A nested agent's call: the id of the Agent call that ran it. */
    parentToolId?: string;
    /** Calls a nested agent made, folded under this Agent call for display. */
    childTools?: ToolCallState[];
    args?: unknown;
    category?: AgentToolCategory;
    elapsedMs?: number;
    id: string;
    imageOmissionCount?: number;
    images?: ToolResultImageSource[];
    name: string;
    /** Rebuilt from a replay of output already shown, not a call made now. */
    replayed?: boolean;
    result?: unknown;
    startedAt?: number;
    status: "calling" | "completed" | "error" | "interrupted" | "pending";
    title?: string;
    visibility?: AgentToolVisibility;
}
export type ToolGroupItem = TextBlock | ThinkingBlock | ToolCallBlock;
export interface ToolGroupSummary {
    id: string;
    /** Original blocks in stream order — the expanded view renders these. */
    items: ToolGroupItem[];
    /** Tool states only, in order — summary/status/counters derive from these. */
    tools: ToolCallState[];
    type: "tool_group";
}
