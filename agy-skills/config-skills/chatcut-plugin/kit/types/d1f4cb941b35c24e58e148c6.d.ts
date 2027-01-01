/**
 * Project a displayed sRGB8 pixel into the measured Color Warper domain.
 * The grid returns its two unrotated chroma axes and luminance. The diagram
 * returns its stroke coordinates from the top left. Reuse the output while
 * accumulating a frame to avoid allocating a tuple for every sampled pixel.
 */
export declare function projectColorWarperSample(r: number, g: number, b: number, domain: "diagram" | "grid", out: Float32Array): void;
