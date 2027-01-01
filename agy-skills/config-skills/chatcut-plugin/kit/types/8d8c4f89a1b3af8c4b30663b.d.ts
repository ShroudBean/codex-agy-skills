import { type BaseAudioEffectItemModel, type BasePixelEffectItemModel } from "./5e8c189cd30e67a3ba0eb14d";
export type MemoryEffectItemModel = MemoryAudioEffectItemModel | MemoryPixelEffectItemModel;
export type MemoryAudioEffectItemModel = BaseAudioEffectItemModel;
export interface MemoryPixelEffectItemModel extends BasePixelEffectItemModel {
    trackId: string | null;
}
//# sourceMappingURL=effects.d.ts.map