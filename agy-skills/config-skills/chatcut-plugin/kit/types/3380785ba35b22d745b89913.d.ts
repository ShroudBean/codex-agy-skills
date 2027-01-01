import type { RasterValue } from "./ce5a8054789e11037f34d275";
export declare function validateRaster(raster: RasterValue): void;
export declare function decodeRaster(raster: RasterValue): Uint8Array;
export declare function encodeRaster(bytes: Uint8Array, width: number, height: number): Omit<RasterValue, "revision">;
