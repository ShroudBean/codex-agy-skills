export declare const SUPPORTED_MODELS: readonly [{
    readonly desc: "Most capable for long-running agents";
    readonly label: "Fable 5.1";
    readonly value: "claude-fable-5-1";
}, {
    readonly desc: "Most capable for ambitious work";
    readonly label: "Opus 5.5";
    readonly value: "claude-opus-5-5";
}, {
    readonly desc: "Newest Sonnet, near-Opus quality";
    readonly label: "Sonnet 5.5";
    readonly value: "claude-sonnet-5-5";
}, {
    readonly desc: "Fastest and cheapest";
    readonly label: "Haiku 5.5";
    readonly value: "claude-haiku-5-5";
}, {
    readonly desc: "Google's most capable reasoning model, served by Vertex AI";
    readonly label: "Gemini 4 Carbon";
    readonly value: "vertex:gemini-4-carbon";
}, {
    readonly desc: "Google's efficient frontier reasoning model, served by Vertex AI";
    readonly label: "Gemini 4 Argon";
    readonly value: "vertex:gemini-4-argon";
}, {
    readonly desc: "Google's frontier-level model at a lower price, served by Vertex AI";
    readonly label: "Gemini 4 Neon";
    readonly value: "vertex:gemini-4-neon";
}, {
    readonly desc: "Google's fast and affordable Gemini 4 model, served by Vertex AI";
    readonly label: "Gemini 4 Hydrogen";
    readonly value: "vertex:gemini-4-hydrogen";
}, {
    readonly desc: "Google's newest fast agent model, served by Vertex AI";
    readonly label: "Gemini 3.8 Flash";
    readonly value: "vertex:gemini-3.8-flash";
}, {
    readonly desc: "OpenAI's GPT-6.1 Terra, via OpenRouter";
    readonly label: "GPT-6.1 Terra";
    readonly value: "openrouter:openai/gpt-6.1-terra";
}, {
    readonly desc: "DeepSeek's newest fast reasoning model, via OpenRouter";
    readonly label: "DeepSeek V4.1 Flash 1017";
    readonly value: "openrouter:deepseek/deepseek-v4.1-flash-1017";
}];
export type ModelValue = (typeof SUPPORTED_MODELS)[number]["value"];
export declare const DEFAULT_MODEL: ModelValue;
export declare const EFFORT_LEVELS: readonly ["low", "medium", "high"];
export type EffortValue = (typeof EFFORT_LEVELS)[number];
export declare const DEFAULT_EFFORT: EffortValue;
export declare const GEMINI_3_7_FLASH_ENABLED = "GEMINI_3_7_FLASH_ENABLED";
export declare const GEMINI_3_7_FLASH_VERTEX_MODEL = "vertex:gemini-3.7-flash";
export declare const DEFAULT_VERTEX_GEMINI_MODEL = "vertex:gemini-3.7-flash";
/**
 * Resolve the model used for regular-user agent turns.
 *
 * Provisioned/injected configuration is an explicit operator choice and must
 * win over the rollout flag. The flag only replaces the ordinary client
 * default.
 */
export declare function resolveMainAgentModel<TModel extends string>({ defaultModel, injectedModel, vertexGeminiEnabled, }: {
    defaultModel: TModel;
    injectedModel?: TModel;
    vertexGeminiEnabled: boolean;
}): TModel | typeof DEFAULT_VERTEX_GEMINI_MODEL;
