import type { OutputMessage } from "./c66f532748678fae49ce7658";
export declare const DESKTOP_AGENT_DEBUG_SCHEMA_VERSION: 1;
export declare const MAX_DESKTOP_AGENT_DEBUG_TURNS = 200;
export interface DesktopAgentDebugToolCall {
    args?: unknown;
    name: string;
    result?: unknown;
    toolUseId: string;
}
export interface DesktopAgentRuntimeInfo {
    runtime: string;
    model?: string;
    modelSource?: "configured" | "reported";
    agentName?: string;
}
export interface DesktopAgentDebugTurnData {
    runtimeInfo?: DesktopAgentRuntimeInfo;
    enrichedPrompt?: string;
    tokenUsage?: {
        cost?: number;
        durationMs?: number;
        inputTokens?: number;
        model?: string;
        outputTokens?: number;
    };
    toolCalls: DesktopAgentDebugToolCall[];
}
export interface DesktopAgentDebugTurnEntry {
    requestId: string;
    turn: DesktopAgentDebugTurnData;
}
export interface DesktopAgentDebugTurnsSnapshot {
    schemaVersion: typeof DESKTOP_AGENT_DEBUG_SCHEMA_VERSION;
    turns: DesktopAgentDebugTurnEntry[];
}
export declare function isDesktopAgentDebugTurnMessage(message: OutputMessage): boolean;
export declare function reduceDesktopAgentDebugTurns(previous: ReadonlyMap<string, DesktopAgentDebugTurnData>, message: OutputMessage): Map<string, DesktopAgentDebugTurnData>;
export declare function mergeDesktopAgentDebugTurns(persisted: ReadonlyMap<string, DesktopAgentDebugTurnData>, live: ReadonlyMap<string, DesktopAgentDebugTurnData>): Map<string, DesktopAgentDebugTurnData>;
/** Read only own data fields; never invoke getters or persist arbitrary diagnostics. */
export declare function readDesktopAgentRuntimeInfo(value: unknown): DesktopAgentRuntimeInfo | undefined;
