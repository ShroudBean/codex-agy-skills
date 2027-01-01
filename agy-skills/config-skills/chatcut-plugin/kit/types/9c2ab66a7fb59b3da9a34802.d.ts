/** Inclusive core, with falloff widths outside each endpoint. */
export type QualifierRange = {
    high: number;
    highSoft?: number;
    low: number;
    lowSoft?: number;
};
/** Straight extended sRGB, independent of the selected analysis space. */
export type QualifierSample = [red: number, green: number, blue: number];
export type ColorQualifier = {
    /** OKLCh degrees. A descending interval crosses zero. */
    hue?: QualifierRange;
    /** Linear Rec.709 Y. */
    luminance?: QualifierRange;
    mode: "hsl";
    /** Relative chroma C/L. */
    saturation?: QualifierRange;
} | {
    blue?: QualifierRange;
    green?: QualifierRange;
    mode: "rgb";
    red?: QualifierRange;
} | {
    luminance: QualifierRange;
    mode: "luma";
} | {
    /** Signed offsets from each sample's L or Y′. Must contain zero. */
    brightness: QualifierRange;
    chromaSoftness?: number;
    chromaTolerance: number;
    exclude?: QualifierSample[];
    include: QualifierSample[];
    mode: "3d";
    space: "oklab" | "ycbcr-709";
};
/** Coordinates for the straight extended sRGB returned by color.sample. */
export declare function qualifierCoordinates([r, g, b]: readonly [
    number,
    number,
    number,
    number
]): {
    red: number;
    green: number;
    blue: number;
    sample: QualifierSample;
    oklab: readonly [number, number, number];
    ycbcr709: readonly [number, number, number];
    luminance: number;
    hue: number | null;
    saturation: number;
};
