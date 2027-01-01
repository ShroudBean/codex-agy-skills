export interface AgentErrorEvidence {
    stage?: string;
    error?: unknown;
    cause?: unknown;
    stack?: string;
    stderr?: string;
    exitCode?: number;
    exitSignal?: string;
    spawnToExitMs?: number;
    runtimeProbeStatus?: "pass" | "fail";
    runtimeProbeReason?: string;
    runtimeProbeDurationMs?: number;
    runtimeProbeExitCode?: number;
    runtimeProbeExitSignal?: string;
    runtimeProbeErrno?: string;
    runtimeProbeCodesignStatus?: string;
    runtimeProbeQuarantinePresent?: boolean;
    runtimeProbeQuarantineFlags?: string;
    attempt?: number;
    model?: string;
    modelProvider?: string;
    sdkInitSeen?: boolean;
    firstModelEventSeen?: boolean;
    retryable?: boolean;
    lastSdkMessageType?: string;
    lastSdkMessageAgeMs?: number;
    firstModelEventTimeoutKind?: string;
    firstModelEventTimeoutMs?: number;
    firstModelEventHardTimeoutMs?: number;
    firstModelEventHardRemainingMsAtInit?: number;
    firstModelEventInactivityAgeMs?: number;
    sdkInitAgeMs?: number;
    streamIdleTimeoutMs?: number;
    toolExecutionIdleTimeoutMs?: number;
    assistantToolCount?: number;
    pendingStreamToolCount?: number;
    oldestAssistantToolStartedAt?: number;
    pendingToolAgeMs?: number;
    awaitingUserInputCount?: number;
    userInputWaitMs?: number;
    airActions?: string[];
    airCategory?: string;
    airRecovery?: string;
    runtimeId?: string;
    startupAttemptId?: string;
}
export interface CompleteAgentErrorCorrelation {
    runtimeId: string;
    startupAttemptId: string;
}
/** Mark a source error whose correlation fields cannot be trusted or removed. */
export declare function rejectAgentErrorCorrelation(content: unknown): void;
export declare function isAgentErrorCorrelationRejected(content: unknown): boolean;
/**
 * A runtime and its startup attempt are one join key. Returning either field
 * on its own creates a telemetry record that looks correlated while pointing
 * at no verifiable attempt.
 */
export declare function readCompleteAgentErrorCorrelation(content: unknown): CompleteAgentErrorCorrelation | undefined;
export declare function sanitizeAgentErrorActions(value: unknown): string[] | undefined;
export declare function sanitizeAgentErrorString(value: unknown, maxLength?: number): value is string;
/** Read only own data properties so accessor failures are contained and
 * inherited diagnostic fields cannot enter the error path. */
export declare function readAgentErrorField(content: unknown, key: string): unknown;
/** Read a diagnostic value without letting a throwing accessor replace the
 * original failure. This preserves existing Error accessors such as stack. */
export declare function readAgentErrorValue(content: unknown, key: string): unknown;
export declare function pickAgentErrorEvidence(content: unknown): AgentErrorEvidence;
export declare function nonEmptyString(value: unknown): string | undefined;
export declare function readStructuredErrorCode(value: unknown): number | string | undefined;
