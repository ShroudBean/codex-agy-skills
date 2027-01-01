import type { ModelValue } from "./fe707de844bcfb6d4666ee88";
export declare const NEOROUTER_SONNET_MODEL = "neorouter:claude-sonnet-5-5";
export type DesktopModelValue = ModelValue | typeof NEOROUTER_SONNET_MODEL;
/** The local API integration is separate from the shared model catalog. */
export declare function getDesktopSupportedModels(localDevelopment: boolean): {
    desc: string;
    label: string;
    value: DesktopModelValue;
}[];
