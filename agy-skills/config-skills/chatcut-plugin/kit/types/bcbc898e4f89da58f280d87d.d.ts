import { type MemoryItemModel } from "./2d7f1fb36c24f432cea07e75";
export type ArrangedPiece = {
    item: MemoryItemModel;
    retained: boolean;
    trackId: string;
};
export type OccurrenceLineage = ReadonlyMap<string, readonly ArrangedPiece[]>;
//# sourceMappingURL=arrangement.d.ts.map