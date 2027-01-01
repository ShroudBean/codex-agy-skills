import type { OutputMessage } from "./c66f532748678fae49ce7658";
export interface AgentWorkTiming {
    startedAt: number;
    completedAt: number;
    waits: Array<{
        startedAt: number;
        completedAt: number;
    }>;
}
type TimingMessage = Pick<OutputMessage, "type" | "content"> & Partial<Pick<OutputMessage, "timestamp">>;
export declare function buildAgentWorkTiming(messages: readonly TimingMessage[], startedAt: number, completedAt: number): AgentWorkTiming | undefined;
export declare function readAgentWorkTiming(value: unknown): AgentWorkTiming | undefined;
export declare function getAgentWorkDuration(timing: AgentWorkTiming): {
    durationMs: number;
    waitedMs: number;
};
export {};
