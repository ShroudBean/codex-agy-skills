import { z } from "zod";
export type ChatContextTarget = "agent" | "backend" | "both";
export interface ChatHiddenContextMessage {
    content: string;
    kind: string;
    metadata?: Record<string, unknown>;
    role: "system";
    target: ChatContextTarget;
}
/** Application-owned context, persisted separately from the visible prompt. */
export declare const chatHiddenContextMessageSchema: z.ZodObject<{
    content: z.ZodString;
    kind: z.ZodString;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    role: z.ZodLiteral<"system">;
    target: z.ZodEnum<{
        agent: "agent";
        backend: "backend";
        both: "both";
    }>;
}, z.core.$strict>;
export declare const chatHiddenContextsSchema: z.ZodArray<z.ZodObject<{
    content: z.ZodString;
    kind: z.ZodString;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    role: z.ZodLiteral<"system">;
    target: z.ZodEnum<{
        agent: "agent";
        backend: "backend";
        both: "both";
    }>;
}, z.core.$strict>>;
export declare const GENERATION_FAILURE_HIDDEN_CONTEXT_KIND = "generation-failure-context";
export declare const MAX_GENERATION_FAILURE_CONTEXT_ENTRIES = 5;
export declare const MAX_GENERATION_FAILURE_ERROR_CODE_CHARS = 80;
export declare const MAX_GENERATION_FAILURE_PROMPT_CHARS = 240;
export declare const MAX_GENERATION_FAILURE_REASON_CHARS = 400;
export interface GenerationFailureAgentContextEntry {
    assetType: string;
    errorCode?: string;
    failureKind: "download" | "generation";
    jobId: string;
    mediaPoolCardPresent: boolean;
    prompt?: string;
    reason: string;
    scenarioId: "image-gen" | "video-gen";
}
/**
 * Builds a bounded, sanitized hidden-context message describing recent failed
 * composer-initiated generations in this chat so the Agent can answer follow-up
 * questions or help recover without replacing the original assistant message.
 *
 * Returns `null` when there are no valid failure entries so normal turns incur
 * zero extra hidden context.
 */
export declare function buildGenerationFailureHiddenContext(entries: readonly GenerationFailureAgentContextEntry[]): ChatHiddenContextMessage | null;
