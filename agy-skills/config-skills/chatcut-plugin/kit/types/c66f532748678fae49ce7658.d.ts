/**
 * Agent Output Protocol — shared between agent, backend, and editor.
 *
 * Event mapping (Anthropic API SSE → Agent output):
 *
 *   content_block_start (thinking) → thinking_start
 *   content_block_delta (thinking) → thinking_delta
 *   content_block_stop  (thinking) → thinking_end
 *   content_block_start (text)     → text_start
 *   content_block_delta (text)     → text_delta
 *   content_block_stop  (text)     → text_end
 *   content_block_start (tool_use) → tool_start   (early signal with tool name)
 *   content_block_delta (json)     → (no output, input streamed internally)
 *   content_block_stop  (tool_use) → tool_end
 *   message_start / message_stop   → (no output)
 *   message_delta                  → (no output)
 *
 *   assistant message              → tool_use  (complete tool call with full input)
 *   user message (tool_result)     → tool_result
 *   result message                 → done
 */
import type { SkillSubmissionDisplay } from "./65266182ef487b749121124a";
export interface AskUserQuestionOption {
    description: string;
    label: string;
    value?: string;
}
export interface AskUserQuestion {
    details?: string;
    header: string;
    id?: string;
    metadata?: Record<string, string>;
    multiSelect?: boolean;
    options: AskUserQuestionOption[];
    question: string;
}
/** Structured progress carried by retry heartbeat output messages. */
export interface AgentRetryProgress {
    attempt?: number;
    /** Source-reported retry reason (display/diagnostic evidence only). */
    detail?: string;
    /**
     * The provider's error class for the failed attempt: a Claude SDK error
     * such as "overloaded", or an ACP agent's failure category such as
     * "connection" or "service".
     */
    error?: string;
    /** HTTP status of the failed attempt; absent when it got no response. */
    errorStatus?: number;
    kind: "api_retry" | "attempt_retry";
    maxAttempts?: number;
    maxRetries?: number;
    nextAttempt?: number;
    retryDelayMs?: number;
    retrying: true;
}
/** Structured progress carried by compaction heartbeat output messages. */
export interface AgentCompactionProgress {
    compactMetadata?: {
        durationMs?: number;
        postTokens?: number;
        preTokens: number;
        trigger: "auto" | "manual";
    };
    kind: "compaction_completed" | "compaction_status";
    status?: "compacting" | "idle";
}
export declare const SKILL_GUARD_METADATA_KIND = "skill_guard";
export declare const SKILL_GUARD_ALLOW_OPTION_VALUE = "allow";
export declare const SKILL_GUARD_CANCEL_OPTION_VALUE = "cancel";
export declare const SKILL_GUARD_ADJUST_OPTION_PREFIX = "adjust:";
export declare const CUSTOM_CONNECTOR_APPROVAL_METADATA_KIND = "custom_connector_approval";
export declare const GUARDED_SKILL_NAMES: readonly ["digital-human", "image-gen", "motion-graphic-gen", "video-gen", "video-translation", "lipsync", "voice"];
export type GuardedSkillName = (typeof GUARDED_SKILL_NAMES)[number];
export interface SkillGuardReference {
    assetId?: string;
    label: string;
    mediaType: "audio" | "image" | "motion-graphic" | "video";
    name: string;
    thumbnailUrl: null | string;
}
/**
 * One setting a person weighs before paying, shown on every confirmation card.
 * Name models as the picker does. Leave out IDs, provider model names, billing
 * usage, layout coordinates and defaults that add nothing. A value that reads
 * badly alone stays a stable code the card words in the user's language.
 */
export interface SkillGuardDisplayTextField {
    key: string;
    label: string;
    type: "text";
    value: string;
}
export interface SkillGuardDisplayReferencesField {
    items: SkillGuardReference[];
    key: string;
    label: string;
    type: "references";
}
export type SkillGuardDisplayField = SkillGuardDisplayReferencesField | SkillGuardDisplayTextField;
/**
 * Types emitted by the agent process (sandbox → backend).
 *
 * Streaming lifecycle signals (from Anthropic API content_block events):
 * - `thinking_start` — content_block_start(thinking)   — a thinking block began
 * - `thinking_delta` — content_block_delta(thinking)   — streaming thinking chunk
 * - `thinking_end`   — content_block_stop (thinking)   — a thinking block finished
 * - `text_start`     — content_block_start(text)       — a text block began
 * - `text_delta`     — content_block_delta(text)       — streaming text chunk
 * - `text_end`       — content_block_stop (text)       — a text block finished
 * - `tool_start`     — content_block_start(tool_use)   — API began generating a tool call
 * - `tool_end`       — content_block_stop (tool_use)   — tool call input generation finished
 *
 * Assembled messages (from complete SDK messages):
 * - `text`        — complete text block (non-streaming mode only)
 * - `tool_use`    — complete tool call with full input
 * - `tool_result` — tool execution result
 *
 * Terminal / control:
 * - `done`        — execution complete (includes cost, tokens, session ID)
 * - `error`       — execution error (humanized message)
 * - `heartbeat`   — periodic alive signal during execution
 *
 * Debug (debug JSONL only, never sent to frontend):
 * - `debug_context`  — enriched prompt, system prompt hash, or token usage
 */
export type AgentOutputType = "ask_user" | "debug_context" | "discard_stream_blocks" | "done" | "error" | "heartbeat" | "script_file_sync" | "steering" | "task_event" | "text" | "text_delta" | "text_end" | "text_start" | "thinking_delta" | "thinking_end" | "thinking_start" | "tool_end" | "tool_result" | "tool_start" | "tool_use";
/**
 * Types added by the backend gateway before forwarding to the editor.
 * These never originate from the agent itself.
 */
export type GatewayOutputType = "export_ready" | "export_request" | "export_started" | "feature_gated" | "insufficient_credits" | "provider_warning";
/** Wire-format message sent from backend to editor via WebSocket. */
export interface OutputMessage {
    content: Record<string, unknown>;
    metadata?: OutputMessageMetadata;
    requestId?: string;
    sessionId: string;
    timestamp: string;
    type: OutputType;
}
export interface AgentErrorDiagnostic {
    category?: string;
    cause?: string;
    code?: string | number;
    exitCode?: number;
    failureStage: string;
    messagePreview?: string;
    messageSha256?: string;
    sdkApiErrorStatus?: number;
    sdkDurationMs?: number;
    sdkErrorCount?: number;
    sdkErrorsPreview?: string[];
    sdkIsError?: boolean;
    sdkModel?: string;
    sdkNumTurns?: number;
    sdkResultPreview?: string;
    sdkSessionId?: string;
    sdkSubtype?: string;
    sdkTerminalReason?: string;
    source: "sdk_result" | "thrown";
    stderrPreview?: string;
    stderrSha256?: string;
    stdoutPreview?: string;
    stdoutSha256?: string;
}
export interface OutputMessageMetadata {
    automaticFollowUp?: boolean;
    /** ACP registry id used by Desktop local agent presentation. */
    acpAgentId?: string;
    cost?: number;
    durationMs?: number;
    /** Full timeline IDs from edits committed during a successful Web turn. */
    editedTimelineIds?: string[];
    /** Stable user-submission identity propagated by the Desktop host. */
    experienceTurnId?: string;
    inputTokens?: number;
    /**
     * Anthropic Messages API `message.id` (e.g. `msg_01XYZ...`).
     * Carried on streaming text/thinking events so backend and editor can
     * derive a stable cross-process block id (`${messageId}:${index}`).
     * Optional — older sandbox versions won't emit it; consumers must fall
     * back to a locally-generated id when missing.
     */
    messageId?: string;
    model?: string;
    modifiedProjectIds?: string[];
    /** Of modifiedProjectIds, those not on screen as the turn ended. */
    unseenProjectIds?: string[];
    /** Specific projects or timelines changed this turn that need locator cards. */
    unseenTargets?: Array<{
        projectId: string;
        timelineId?: string;
    }>;
    numTurns?: number;
    outputTokens?: number;
    replayed?: boolean;
    sdkSessionId?: string;
    seq?: number;
    /** Shared replay commit position, independent of a replica's reserved seq. */
    streamPosition?: number;
    toolName?: string;
    /** Renderer-only marker for events delivered by the Desktop AgentHost. */
    transport?: "desktop-local";
    turn?: number;
}
export type ScriptFileSyncSource = "apply_script" | "edit" | "read_script" | "write";
export interface ScriptFileSyncContent extends Record<string, unknown> {
    content: null | string;
    path: string;
    plannedWindows?: PlannedWindow[];
    projectId: string;
    source: ScriptFileSyncSource;
}
export interface PlannedWindow {
    assetId: string;
    durationFrames: number;
    fromFrame: number;
    sourceEndMs: number;
    sourceStartMs: number;
    trackId: string;
}
/** Full union of all output types the editor can receive. */
export type OutputType = AgentOutputType | GatewayOutputType;
export declare function getAskUserQuestionKey(question: AskUserQuestion): string;
export declare function getAskUserOptionFallbackValue(label: string): string;
export type MotionGraphicTier = "balance" | "quality" | "speed";
export interface AgentConfigSnapshot {
    allowedTools: string[];
    maxTurns: number;
    model: string;
    permissionMode: string;
    skills: string[];
    systemPrompt: string;
}
export interface AgentSkillAttachment {
    builtinSkillName?: string;
    id: string;
    name: string;
    submission?: SkillSubmissionDisplay;
}
export type DebugContextPayload = {
    allowedTools: string[];
    kind: "agent_config";
    maxTurns: number;
    model: string;
    permissionMode: string;
    skills: string[];
    systemPrompt: string;
} | {
    cost?: number;
    durationMs?: number;
    inputTokens?: number;
    kind: "token_usage";
    model?: string;
    outputTokens?: number;
} | {
    hash: string;
    kind: "system_prompt_hash";
} | {
    instruction: string;
    kind: "scenario_info";
    scenarioId: string;
} | {
    kind: "enriched_prompt";
    prompt: string;
};
export interface QuestionBlock {
    answered: boolean;
    answers?: Record<string, string>;
    id: string;
    questions: AskUserQuestion[];
    toolUseId: string;
    type: "question";
}
export type StreamingPhase = "responding" | "reviewing_results" | "thinking" | "using_tool";
