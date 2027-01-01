export declare const rec709DisplayColorSpaces: readonly ["rec709-gamma-2.4", "rec709-gamma-2.2", "srgb"];
export declare const sdrDisplayColorSpaces: readonly ["rec709-gamma-2.4", "rec709-gamma-2.2", "srgb", "display-p3", "p3-d65-gamma-2.4", "p3-d65-gamma-2.2", "rec2020-gamma-2.4", "rec2020-gamma-2.2"];
export declare const displayColorSpaces: readonly ["rec709-gamma-2.4", "rec709-gamma-2.2", "srgb", "display-p3", "p3-d65-gamma-2.4", "p3-d65-gamma-2.2", "rec2020-gamma-2.4", "rec2020-gamma-2.2", "rec2100-pq", "rec2100-hlg"];
export declare const inputColorSpaces: readonly ["rec709-gamma-2.4", "rec709-gamma-2.2", "srgb", "display-p3", "p3-d65-gamma-2.4", "p3-d65-gamma-2.2", "rec2020-gamma-2.4", "rec2020-gamma-2.2", "rec2100-pq", "rec2100-hlg", "rec709-scene", "linear-rec709", "slog3-sgamut3cine", "slog3-sgamut3", "slog3-venice-cine", "slog3-venice", "logc3", "logc3-ei160", "logc3-ei200", "logc3-ei250", "logc3-ei320", "logc3-ei400", "logc3-ei500", "logc3-ei640", "logc3-ei1000", "logc3-ei1280", "logc3-ei1600", "logc3-ei2000", "logc3-ei2560", "logc3-ei3200", "logc4", "clog2", "clog3", "redlog3g10", "applelog", "dlog-dgamut", "vlog-vgamut", "bmdfilm5", "flog-fgamut", "flog2-fgamut", "flog2c-fgamutc", "applelog2", "slog2-sgamut", "clog", "clog-rec709", "clog-rec2020", "clog2-rec709", "clog2-rec2020", "clog3-rec709", "clog3-rec2020", "nlog-rec2020", "davinci-wg-intermediate", "acescg", "acescct", "aces-2065-1"];
export type InputColorSpaceId = (typeof inputColorSpaces)[number];
export type InputColorSpace = InputColorSpaceId | "same-as-timeline";
/** Lowercase SHA-256 of the LUT file bytes. */
export type LutId = string;
export interface MediaInputColor {
    /** Omit for automatic interpretation. */
    inputColorSpace?: InputColorSpace;
    inputLut?: LutId;
}
