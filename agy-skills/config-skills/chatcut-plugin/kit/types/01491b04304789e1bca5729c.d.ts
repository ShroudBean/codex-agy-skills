import type { Message } from "./a5eb35c1561f1bb827080416";
import type { ChatSummary } from "./08d6a408bd157c4923700bc4";
export type SessionResult<T> = {
    readonly ok: true;
    readonly value: T;
} | {
    readonly ok: false;
    readonly error: Error;
};
export type SessionPromptContent = readonly {
    readonly type: "text";
    readonly text: string;
}[];
export type SessionSnapshot = Readonly<{
    sessionId: string;
    openState: "opening" | "ready" | "error";
    running: boolean;
    /** The editor's existing unified chat messages, including live updates. */
    messages: readonly Message[];
    promptError: Error | null;
    lastAgentError: Error | null;
}>;
export interface Session {
    readonly sessionId: string;
    getSnapshot(): SessionSnapshot;
    subscribe(listener: () => void): () => void;
    /** Resolves on actual submission acceptance, not on model completion. */
    prompt(content: SessionPromptContent, mode: "queue" | "steer"): Promise<SessionResult<{
        accepted: true;
    }>>;
    /** Stop the current turn; pending queued prompts remain. */
    cancel(): Promise<SessionResult<{
        accepted: true;
    }>>;
}
export interface SessionBinding {
    readonly sessionId: string;
    readonly session: Session;
}
export interface SessionReference {
    readonly sessionId: string;
    readonly binding: SessionBinding;
    readonly ready: Promise<SessionBinding>;
    /** Release local subscriptions; does not stop the Agent or delete its history. */
    release(): void;
}
export interface SessionRetainOptions {
    readonly source: string;
    readonly signal?: AbortSignal;
}
export type SessionListSnapshot = Readonly<{
    phase: "pending" | "ready" | "error";
    /** Native project chat summaries; sessionId is the existing chatId. */
    chats: readonly ChatSummary[];
    error: Error | null;
}>;
export interface Sessions {
    readonly list: {
        getSnapshot(): SessionListSnapshot;
        subscribe(listener: () => void): () => void;
    };
    /** Always a fresh project chat; leaves editor navigation unchanged. */
    create(): Promise<string>;
    retain(sessionId: string, options: SessionRetainOptions): SessionReference;
    using<T>(sessionId: string, options: SessionRetainOptions, operation: (reference: SessionReference) => T | Promise<T>): Promise<T>;
}
