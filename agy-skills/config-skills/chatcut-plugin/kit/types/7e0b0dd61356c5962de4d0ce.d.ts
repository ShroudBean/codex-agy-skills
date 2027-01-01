/** Codex app-server 实测支持的推理档位（排除会被静默降级为 medium 的 ultra）。 */
export declare const MAGPIE_REASONING_EFFORTS: readonly ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
export type MagpieReasoningEffort = (typeof MAGPIE_REASONING_EFFORTS)[number];
/** 只向界面传递模型元数据，连接凭据始终由主进程持有。 */
export interface MagpieModel {
    contextWindow?: number;
    maxContextWindow?: number;
    defaultReasoningEffort?: MagpieReasoningEffort;
    id: string;
    name: string;
    reasoningEfforts?: MagpieReasoningEffort[];
}
export interface MagpieModelCatalog {
    defaultModel: string;
    models: MagpieModel[];
    selectedModel: string | null;
}
/** 只保存首次启动的模型元信息，用于保持原生会话目录；不包含地址或凭据。 */
export interface MagpieSessionBinding {
    contextWindow?: number;
    model: string;
}
export interface MagpieModelMetadata {
    /** Requested window bounded by the current gateway entry, before Codex applies its native limits. */
    catalogContextWindow?: number;
    defaultReasoningEffort?: MagpieReasoningEffort;
    reasoningEfforts?: readonly MagpieReasoningEffort[];
}
export interface MagpieChatSettings {
    magpieBinding?: MagpieSessionBinding;
    magpieModel?: string | null;
    magpieReasoningEffort?: MagpieReasoningEffort | null;
}
/** 模型与路由组使用同一 ID 约束，不接受空白或控制字符。 */
export declare function isMagpieModelId(value: unknown): value is string;
export declare function isMagpieContextWindow(value: unknown): value is number;
export declare function isMagpieReasoningEffort(value: unknown): value is MagpieReasoningEffort;
/** 为模型选择受支持的默认推理档位：优先网关声明，其次 medium、high 或首项。 */
export declare function defaultMagpieReasoningEffort(efforts: readonly MagpieReasoningEffort[] | undefined, preferredDefault?: MagpieReasoningEffort): MagpieReasoningEffort | undefined;
/** 项目内保存的基线只能包含合法模型和可选上下文。 */
export declare function isMagpieSessionBinding(value: unknown): value is MagpieSessionBinding;
