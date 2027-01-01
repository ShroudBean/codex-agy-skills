import type { OutputColorSpace } from "./79a0a95c1529864d655ac4ee";
/** Composited encoded signal, prior to display calibration and range packing. */
export interface SignalRange {
    above: number;
    atCeiling: number;
    atFloor: number;
    below: number;
    max: number;
    mean: number;
    min: number;
}
type Triple<T> = [T, T, T];
/** Chroma radii are relative to the longest 100% RGB primary vector.
 * Luma intervals use normalized Y′ with an exclusive upper bound.
 * The sector is centered on the given RGB direction, angles in radians.
 */
export interface ColorDistributionOptions {
    axisRgb: Triple<number>;
    halfAngle: number;
    highLuma: number;
    lowLuma: number;
    maxLuma: number;
    maxRadius: number;
    minLuma: number;
    minRadius: number;
    neutralRadius: number;
}
export interface ColorMeasurementOptions {
    analysis?: ColorDistributionOptions;
    /** CIE 1976 u′v′ chromaticity diagram counts. */
    chromaticityUv?: boolean;
    /** CIE 1931 xy chromaticity diagram counts. */
    chromaticityXy?: boolean;
    /** RGB histogram. When waveform is requested, sum its columns instead. */
    histogram?: boolean;
    vectorscope?: boolean;
    waveform?: boolean;
}
export interface ColorDistribution {
    angleSum: number;
    /** 1024 bins from 0 to 1. */
    lumaHistogram: string;
    maxRadius: number;
    neutralCount: number;
    /** 1001 bins from 0 to 1. Only bin indices saturate. */
    radiusHistogram: string;
    radiusSum: number;
    sectorCount: number;
    zones: Triple<{
        count: number;
        sum: Triple<number>;
    }>;
}
/** Full-frame statistics. Count buffers are base64 little-endian uint32. */
export interface ColorMeasurement {
    analysis?: ColorDistribution;
    /** [257 Cr rows][257 Cb columns], both from -0.5 to 0.5. */
    chroma?: string;
    /** [257 v′ rows][257 u′ columns], 0 to 1, display-clamped linear light excluding black. */
    chromaticityUv?: string;
    /** [257 y rows][257 x columns], 0 to 1, display-clamped linear light excluding black. */
    chromaticityXy?: string;
    coefficients: Triple<number>;
    height: number;
    luma: SignalRange;
    meanNits: number;
    /** Mean display tristimulus, Y in cd/m². SDR white 100, HLG reference peak 1000. */
    meanXYZ: Triple<number>;
    outputColorSpace: OutputColorSpace;
    peakNits: number;
    precision: "float16" | "unorm8";
    rgb: Triple<SignalRange>;
    /** [R,G,B][256 horizontal bins][256 signal levels]. */
    rgbColumns?: string;
    /** [R,G,B][256 signal levels]. */
    rgbHistogram?: string;
    width: number;
}
export {};
