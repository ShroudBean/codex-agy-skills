export declare const INJECTED_CONFIG_FEATURE_FLAG = "INJECTED_CONFIG";
export declare const DESKTOP_INJECTED_CONFIG_SUFFIX = ".injected-config.json";
export declare const MAX_INJECTED_CONFIG_BYTES: number;
export declare const AGENT_MODELS: readonly ["claude-fable-5", "claude-opus-5", "claude-opus-5-5", "claude-opus-4-7", "claude-sonnet-5", "claude-sonnet-5-5", "claude-sonnet-4-6", "vertex:gemini-3.6-flash", "vertex:gemini-3.7-flash", "vertex:gemini-3.8-flash"];
export declare const AGENT_EFFORTS: readonly ["low", "medium", "high"];
export declare const MOTION_GRAPHICS_QUALITIES: readonly ["speed", "balance", "quality"];
export declare const MOTION_GRAPHICS_MODELS: readonly ["fable-5", "gemini", "gemini-flash", "gemini-3.7-flash", "gemini-3.8-flash", "kimi-k3", "opus-5"];
export type AgentEffort = (typeof AGENT_EFFORTS)[number];
export type AgentModel = (typeof AGENT_MODELS)[number];
export type MotionGraphicsModel = (typeof MOTION_GRAPHICS_MODELS)[number];
export type MotionGraphicsQuality = (typeof MOTION_GRAPHICS_QUALITIES)[number];
export interface InjectedGenerationAutoAllowConfig {
    "digital-human"?: boolean;
    "image-gen"?: boolean;
    lipsync?: boolean;
    voice?: boolean;
    "motion-graphic-gen"?: boolean;
    "video-gen"?: boolean;
    "video-translation"?: boolean;
}
export interface InjectedAgentConfig {
    effort?: AgentEffort;
    generationAutoAllow?: InjectedGenerationAutoAllowConfig;
    model?: AgentModel;
    motionGraphicsModel?: MotionGraphicsModel;
    motionGraphicsQuality?: MotionGraphicsQuality;
    thinking?: boolean;
}
export interface InjectedConfig {
    agent?: InjectedAgentConfig;
}
export type ParseResult<T> = {
    success: true;
    data: T;
} | {
    success: false;
    error: Error;
};
interface GuardSchema<T> {
    safeParse(value: unknown): ParseResult<T>;
    parse(value: unknown): T;
}
interface EnumGuardSchema<T extends string> extends GuardSchema<T> {
    readonly options: readonly T[];
}
export declare const agentModelSchema: EnumGuardSchema<"claude-fable-5" | "claude-opus-5" | "claude-opus-5-5" | "claude-opus-4-7" | "claude-sonnet-5" | "claude-sonnet-5-5" | "claude-sonnet-4-6" | "vertex:gemini-3.6-flash" | "vertex:gemini-3.7-flash" | "vertex:gemini-3.8-flash">;
export declare const agentEffortSchema: EnumGuardSchema<"medium" | "low" | "high">;
export declare const motionGraphicsQualitySchema: EnumGuardSchema<"speed" | "balance" | "quality">;
export declare const motionGraphicsModelSchema: EnumGuardSchema<"fable-5" | "gemini" | "gemini-flash" | "gemini-3.7-flash" | "gemini-3.8-flash" | "kimi-k3" | "opus-5">;
export declare const injectedAgentConfigSchema: GuardSchema<InjectedAgentConfig>;
export declare const injectedConfigSchema: GuardSchema<InjectedConfig>;
export declare function parseInjectedConfig(payload: unknown): InjectedConfig | null;
export declare function mergeInjectedConfigs(base: InjectedConfig | null | undefined, override: InjectedConfig | null | undefined): InjectedConfig;
/** Keep legacy PostHog overrides valid for old clients while new clients use Opus 5.5. */
export declare function parsePostHogInjectedConfig(payload: unknown): InjectedConfig | null;
export {};
