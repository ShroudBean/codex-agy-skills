export interface TextBlock {
    id: string;
    text: string;
    type: "text";
}
export interface ThinkingBlock {
    id: string;
    isComplete: boolean;
    text: string;
    type: "thinking";
}
type Block = TextBlock | ThinkingBlock | {
    id: string;
    type: "question" | "tool_call";
};
/**
 * Append streamed text into chat blocks, converting inline `<thinking>` tags
 * into ThinkingBlock entries so the UI can render them separately.
 */
export declare function appendText(blocks: Block[], text: string, fallbackId?: string): void;
export declare function appendThinking(blocks: Block[], delta: string, fallbackId?: string): void;
/**
 * Text after a break, such as a message the user sent into the running turn,
 * starts its own block: it never continues text written before the break,
 * whether or not the agent's text carries ids that would tell them apart.
 */
export declare function breakText(blocks: Block[], fallbackId?: string): void;
export declare function startThinking(blocks: Block[], fallbackId?: string): void;
export declare function completeThinking(blocks: Block[]): void;
export declare function nextBlockId(): string;
export {};
