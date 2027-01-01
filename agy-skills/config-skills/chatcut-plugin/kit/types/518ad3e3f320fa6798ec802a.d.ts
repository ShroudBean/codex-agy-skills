export type AgentExecutionTarget = {
    kind: "chatcut";
} | {
    agentId: string;
    kind: "acp-agent";
};
export declare function isChatCutExecutionTarget(value: unknown): value is Extract<AgentExecutionTarget, {
    kind: "chatcut";
}>;
export declare function isAcpAgentExecutionTarget(value: unknown): value is Extract<AgentExecutionTarget, {
    kind: "acp-agent";
}>;
export type AgentToolCategory = "delete" | "edit" | "mcp" | "move" | "other" | "progress" | "read" | "search" | "terminal" | "web";
export type AgentToolVisibility = "internal" | "normal";
