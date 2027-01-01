export declare const displayGamuts: readonly ["rec709", "p3", "rec2020"];
export declare const whitePoints: readonly ["d65", "d60"];
export declare const displayPeaks: readonly [100, 500, 1000, 2000, 4000, 10000];
export declare const timelinePrimaries: readonly ["rec709", "p3", "rec2020", "davinci-wide-gamut", "ap1", "ap0"];
export declare const timelineTransfers: readonly ["linear", "srgb", "gamma-2.2", "gamma-2.4", "gamma-2.6", "bt709", "davinci-intermediate", "acescct"];
export declare const inverseAces2Targets: readonly [{
    readonly primaries: "rec709";
    readonly whitePoint: "d65";
    readonly peakLuminance: 100;
}, {
    readonly primaries: "rec709";
    readonly whitePoint: "d65";
    readonly peakLuminance: 500;
}, {
    readonly primaries: "rec709";
    readonly whitePoint: "d65";
    readonly peakLuminance: 1000;
}, {
    readonly primaries: "p3";
    readonly whitePoint: "d65";
    readonly peakLuminance: 100;
}, {
    readonly primaries: "p3";
    readonly whitePoint: "d65";
    readonly peakLuminance: 500;
}, {
    readonly primaries: "p3";
    readonly whitePoint: "d65";
    readonly peakLuminance: 1000;
}, {
    readonly primaries: "rec2020";
    readonly whitePoint: "d65";
    readonly peakLuminance: 500;
}, {
    readonly primaries: "rec2020";
    readonly whitePoint: "d65";
    readonly peakLuminance: 1000;
}];
