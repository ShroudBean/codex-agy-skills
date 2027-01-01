import type { z } from "./f1c0b9a9a4be52a509cb83f2";
import type { appearanceSettingsSchema, appearanceStrokeSchema, appearanceBodyRegionSchema } from "./b8f2dfac055cb2db7c6fdb82";
import type { AppearanceKind } from "./59e183b5998478e592ba4402";
export type AppearanceFeature = {
    control: "number" | "skin-tone" | "manual" | "preset";
    defaultValue: number;
    group: string;
    key: string;
    kind: AppearanceKind;
    max: number;
    min: number;
    name: string;
    onlyGlobal: boolean;
    presetOnly: boolean;
};
export type MakeupPreset = {
    category: string;
    defaultValue: number;
    exclusions: readonly string[];
    id: string;
    name: string;
};
export type AppearanceSettings = z.infer<typeof appearanceSettingsSchema>;
export type AppearanceStroke = z.infer<typeof appearanceStrokeSchema>;
export type AppearanceBodyRegion = z.infer<typeof appearanceBodyRegionSchema>;
export interface BeautyPreset {
    defaultValue: number;
    id: string;
    name: string;
    values: readonly {
        key: string;
        max: number;
        min: number;
        slider: string | null;
    }[];
}
export interface AppearanceDefinitions {
    beautyPresets: readonly BeautyPreset[];
    features: readonly AppearanceFeature[];
    makeupPresets: readonly MakeupPreset[];
}
