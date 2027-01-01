import { z } from "./f1c0b9a9a4be52a509cb83f2";
import type { MediaProcessingConfiguration } from "./86719c2172067a73f5663547";
export declare const normalBlendingModeByDefault: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
    normal: "normal";
    color: "color";
    "color-burn": "color-burn";
    "color-dodge": "color-dodge";
    darken: "darken";
    difference: "difference";
    exclusion: "exclusion";
    "hard-light": "hard-light";
    hue: "hue";
    lighten: "lighten";
    luminosity: "luminosity";
    multiply: "multiply";
    overlay: "overlay";
    saturation: "saturation";
    screen: "screen";
    "soft-light": "soft-light";
}>>, z.ZodEnum<{
    normal: "normal";
    color: "color";
    "color-burn": "color-burn";
    "color-dodge": "color-dodge";
    darken: "darken";
    difference: "difference";
    exclusion: "exclusion";
    "hard-light": "hard-light";
    hue: "hue";
    lighten: "lighten";
    luminosity: "luminosity";
    multiply: "multiply";
    overlay: "overlay";
    saturation: "saturation";
    screen: "screen";
    "soft-light": "soft-light";
}>>;
export declare const preservePitchByDefault: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
    changePitch: "changePitch";
    preservePitch: "preservePitch";
}>>, z.ZodEnum<{
    changePitch: "changePitch";
    preservePitch: "preservePitch";
}>>;
export declare const audioItemViewSchema: z.ZodObject<{
    beats: z.ZodOptional<z.ZodEnum<{
        all: "all";
        off: "off";
        downbeats: "downbeats";
    }>>;
}, z.core.$strip>;
export { itemColorGradeSchema } from "./67de7ad4b0b354f7d3e00ce2";
export declare const itemAppearanceSchema: z.ZodObject<{
    enabled: z.ZodBoolean;
    settings: z.ZodObject<{
        mode: z.ZodEnum<{
            individual: "individual";
            unified: "unified";
        }>;
        groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
        global: z.ZodRecord<z.ZodString, z.ZodNumber>;
        people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
        skinTone: z.ZodObject<{
            id: z.ZodNullable<z.ZodString>;
            temperature: z.ZodNumber;
            amount: z.ZodNumber;
        }, z.core.$strict>;
        makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
            selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                id: z.ZodString;
                amount: z.ZodNumber;
            }, z.core.$strict>>;
            disabledParts: z.ZodArray<z.ZodString>;
        }, z.core.$strict>>;
        preset: z.ZodNullable<z.ZodObject<{
            id: z.ZodString;
            amount: z.ZodNumber;
        }, z.core.$strict>>;
        manual: z.ZodObject<{
            tool: z.ZodEnum<{
                smooth: "smooth";
                liquify: "liquify";
                blemish: "blemish";
            }>;
            size: z.ZodNumber;
            strength: z.ZodNumber;
            erase: z.ZodBoolean;
            protectFeatures: z.ZodBoolean;
            strokes: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                personId: z.ZodString;
                space: z.ZodDefault<z.ZodEnum<{
                    source: "source";
                    "face-uv": "face-uv";
                }>>;
                tool: z.ZodEnum<{
                    smooth: "smooth";
                    liquify: "liquify";
                    blemish: "blemish";
                }>;
                points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                size: z.ZodNumber;
                strength: z.ZodNumber;
                erase: z.ZodBoolean;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        bodyRegions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            tool: z.ZodEnum<{
                scale: "scale";
                stretch: "stretch";
                slim: "slim";
            }>;
            center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
            size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
            rotation: z.ZodNumber;
            amount: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>;
}, z.core.$strict>;
export declare const itemAppearanceSettingsSchema: z.ZodObject<{
    beauty: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        settings: z.ZodObject<{
            mode: z.ZodEnum<{
                individual: "individual";
                unified: "unified";
            }>;
            groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
            global: z.ZodRecord<z.ZodString, z.ZodNumber>;
            people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
            skinTone: z.ZodObject<{
                id: z.ZodNullable<z.ZodString>;
                temperature: z.ZodNumber;
                amount: z.ZodNumber;
            }, z.core.$strict>;
            makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                disabledParts: z.ZodArray<z.ZodString>;
            }, z.core.$strict>>;
            preset: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                amount: z.ZodNumber;
            }, z.core.$strict>>;
            manual: z.ZodObject<{
                tool: z.ZodEnum<{
                    smooth: "smooth";
                    liquify: "liquify";
                    blemish: "blemish";
                }>;
                size: z.ZodNumber;
                strength: z.ZodNumber;
                erase: z.ZodBoolean;
                protectFeatures: z.ZodBoolean;
                strokes: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    personId: z.ZodString;
                    space: z.ZodDefault<z.ZodEnum<{
                        source: "source";
                        "face-uv": "face-uv";
                    }>>;
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            bodyRegions: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                tool: z.ZodEnum<{
                    scale: "scale";
                    stretch: "stretch";
                    slim: "slim";
                }>;
                center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                rotation: z.ZodNumber;
                amount: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>;
    }, z.core.$strict>>;
    body: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        settings: z.ZodObject<{
            mode: z.ZodEnum<{
                individual: "individual";
                unified: "unified";
            }>;
            groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
            global: z.ZodRecord<z.ZodString, z.ZodNumber>;
            people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
            skinTone: z.ZodObject<{
                id: z.ZodNullable<z.ZodString>;
                temperature: z.ZodNumber;
                amount: z.ZodNumber;
            }, z.core.$strict>;
            makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                disabledParts: z.ZodArray<z.ZodString>;
            }, z.core.$strict>>;
            preset: z.ZodNullable<z.ZodObject<{
                id: z.ZodString;
                amount: z.ZodNumber;
            }, z.core.$strict>>;
            manual: z.ZodObject<{
                tool: z.ZodEnum<{
                    smooth: "smooth";
                    liquify: "liquify";
                    blemish: "blemish";
                }>;
                size: z.ZodNumber;
                strength: z.ZodNumber;
                erase: z.ZodBoolean;
                protectFeatures: z.ZodBoolean;
                strokes: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    personId: z.ZodString;
                    space: z.ZodDefault<z.ZodEnum<{
                        source: "source";
                        "face-uv": "face-uv";
                    }>>;
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                }, z.core.$strict>>;
            }, z.core.$strict>;
            bodyRegions: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                tool: z.ZodEnum<{
                    scale: "scale";
                    stretch: "stretch";
                    slim: "slim";
                }>;
                center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                rotation: z.ZodNumber;
                amount: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export declare const cropControlSchema: z.ZodObject<{
    enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    top: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    right: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    bottom: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    left: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
}, z.core.$strict>;
export declare const compositeControlSchema: z.ZodObject<{
    enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
        normal: "normal";
        color: "color";
        "color-burn": "color-burn";
        "color-dodge": "color-dodge";
        darken: "darken";
        difference: "difference";
        exclusion: "exclusion";
        "hard-light": "hard-light";
        hue: "hue";
        lighten: "lighten";
        luminosity: "luminosity";
        multiply: "multiply";
        overlay: "overlay";
        saturation: "saturation";
        screen: "screen";
        "soft-light": "soft-light";
    }>>, z.ZodEnum<{
        normal: "normal";
        color: "color";
        "color-burn": "color-burn";
        "color-dodge": "color-dodge";
        darken: "darken";
        difference: "difference";
        exclusion: "exclusion";
        "hard-light": "hard-light";
        hue: "hue";
        lighten: "lighten";
        luminosity: "luminosity";
        multiply: "multiply";
        overlay: "overlay";
        saturation: "saturation";
        screen: "screen";
        "soft-light": "soft-light";
    }>>;
    borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
}, z.core.$strict>;
export declare const volumeControlSchema: z.ZodObject<{
    enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    level: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
}, z.core.$strict>;
export declare const transformControlSchema: z.ZodObject<{
    enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    flipHorizontal: z.ZodOptional<z.ZodBoolean>;
    flipVertical: z.ZodOptional<z.ZodBoolean>;
    height: z.ZodNumber;
    left: z.ZodNumber;
    rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    top: z.ZodNumber;
    width: z.ZodNumber;
}, z.core.$strict>;
export declare const clipColorSchema: z.ZodString;
export declare const pixelItemShape: {
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
};
export declare const croppedPixelItemShape: {
    crop: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        top: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        right: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        bottom: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        left: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    keepAspectRatio: z.ZodBoolean;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
};
export declare const trackItemShape: {
    trackId: z.ZodString;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
};
export declare const speedCurveSchema: z.ZodObject<{
    mode: z.ZodLiteral<"curve">;
    interpolation: z.ZodEnum<{
        linear: "linear";
        smooth: "smooth";
    }>;
    points: z.ZodArray<z.ZodObject<{
        sourceTimestamp: z.ZodNumber;
        rate: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>;
export declare const mediaSpeedSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    mode: z.ZodLiteral<"constant">;
    rate: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    mode: z.ZodLiteral<"curve">;
    interpolation: z.ZodEnum<{
        linear: "linear";
        smooth: "smooth";
    }>;
    points: z.ZodArray<z.ZodObject<{
        sourceTimestamp: z.ZodNumber;
        rate: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>], "mode">;
export declare const mediaSpeedControlSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    mode: z.ZodLiteral<"constant">;
    rate: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    mode: z.ZodLiteral<"curve">;
    interpolation: z.ZodEnum<{
        linear: "linear";
        smooth: "smooth";
    }>;
    points: z.ZodArray<z.ZodObject<{
        sourceTimestamp: z.ZodNumber;
        rate: z.ZodNumber;
    }, z.core.$strict>>;
    enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
}, z.core.$strict>], "mode">;
export declare const audioChannelMappingSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    layout: z.ZodLiteral<"source">;
    streams: z.ZodArray<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    layout: z.ZodLiteral<"mono">;
    channels: z.ZodArray<z.ZodObject<{
        streamIndex: z.ZodNumber;
        channelIndex: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    layout: z.ZodLiteral<"stereo">;
    channels: z.ZodArray<z.ZodObject<{
        streamIndex: z.ZodNumber;
        channelIndex: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    layout: z.ZodLiteral<"discrete">;
    channels: z.ZodArray<z.ZodObject<{
        streamIndex: z.ZodNumber;
        channelIndex: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>], "layout">;
export type AudioChannelMapping = z.infer<typeof audioChannelMappingSchema>;
export declare const audioStreamSelectionSchema: z.ZodObject<{
    channelMapping: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        layout: z.ZodLiteral<"source">;
        streams: z.ZodArray<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        layout: z.ZodLiteral<"mono">;
        channels: z.ZodArray<z.ZodObject<{
            streamIndex: z.ZodNumber;
            channelIndex: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        layout: z.ZodLiteral<"stereo">;
        channels: z.ZodArray<z.ZodObject<{
            streamIndex: z.ZodNumber;
            channelIndex: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        layout: z.ZodLiteral<"discrete">;
        channels: z.ZodArray<z.ZodObject<{
            streamIndex: z.ZodNumber;
            channelIndex: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>], "layout">>;
    audioStreamIndexes: z.ZodOptional<z.ZodNever>;
    audioStreamIndex: z.ZodOptional<z.ZodNever>;
    processing: z.ZodOptional<z.ZodType<MediaProcessingConfiguration, unknown, z.core.$ZodTypeInternals<MediaProcessingConfiguration, unknown>>>;
}, z.core.$strip>;
export declare const audioItemSchema: z.ZodObject<{
    channelMapping: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        layout: z.ZodLiteral<"source">;
        streams: z.ZodArray<z.ZodNumber>;
    }, z.core.$strict>, z.ZodObject<{
        layout: z.ZodLiteral<"mono">;
        channels: z.ZodArray<z.ZodObject<{
            streamIndex: z.ZodNumber;
            channelIndex: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        layout: z.ZodLiteral<"stereo">;
        channels: z.ZodArray<z.ZodObject<{
            streamIndex: z.ZodNumber;
            channelIndex: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>, z.ZodObject<{
        layout: z.ZodLiteral<"discrete">;
        channels: z.ZodArray<z.ZodObject<{
            streamIndex: z.ZodNumber;
            channelIndex: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>], "layout">>;
    audioStreamIndexes: z.ZodOptional<z.ZodNever>;
    audioStreamIndex: z.ZodOptional<z.ZodNever>;
    processing: z.ZodOptional<z.ZodType<MediaProcessingConfiguration, unknown, z.core.$ZodTypeInternals<MediaProcessingConfiguration, unknown>>>;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    view: z.ZodOptional<z.ZodObject<{
        beats: z.ZodOptional<z.ZodEnum<{
            all: "all";
            off: "off";
            downbeats: "downbeats";
        }>>;
    }, z.core.$strip>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    direction: z.ZodOptional<z.ZodEnum<{
        reverse: "reverse";
        forward: "forward";
    }>>;
    speed: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        mode: z.ZodLiteral<"constant">;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        mode: z.ZodLiteral<"curve">;
        interpolation: z.ZodEnum<{
            linear: "linear";
            smooth: "smooth";
        }>;
        points: z.ZodArray<z.ZodObject<{
            sourceTimestamp: z.ZodNumber;
            rate: z.ZodNumber;
        }, z.core.$strict>>;
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    }, z.core.$strict>], "mode">>;
    playbackRate: z.ZodOptional<z.ZodNever>;
    speedCurve: z.ZodOptional<z.ZodNever>;
    assetId: z.ZodString;
    audioPitchMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
        changePitch: "changePitch";
        preservePitch: "preservePitch";
    }>>, z.ZodEnum<{
        changePitch: "changePitch";
        preservePitch: "preservePitch";
    }>>;
    tone: z.ZodOptional<z.ZodNever>;
    compressor: z.ZodOptional<z.ZodNever>;
    noiseGate: z.ZodOptional<z.ZodNever>;
    limiter: z.ZodOptional<z.ZodNever>;
    reverb: z.ZodOptional<z.ZodNever>;
    deesser: z.ZodOptional<z.ZodNever>;
    dynamicEqualizer: z.ZodOptional<z.ZodNever>;
    dialogueLevel: z.ZodOptional<z.ZodNever>;
    volume: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        level: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    sourceIn: z.ZodNumber;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    trackId: z.ZodString;
    type: z.ZodLiteral<"audio">;
    pan: z.ZodOptional<z.ZodNumber>;
    equalizer: z.ZodOptional<z.ZodObject<{
        highPass: z.ZodOptional<z.ZodObject<{
            frequency: z.ZodNumber;
            q: z.ZodNumber;
        }, z.core.$strict>>;
        bands: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            high: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
            highMid: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
            low: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
            lowMid: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>>;
        lowPass: z.ZodOptional<z.ZodObject<{
            frequency: z.ZodNumber;
            q: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    dynamics: z.ZodOptional<z.ZodObject<{
        noiseGate: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            thresholdDb: z.ZodDefault<z.ZodNumber>;
            maxReductionDb: z.ZodDefault<z.ZodNumber>;
            ratio: z.ZodDefault<z.ZodNumber>;
            attackMs: z.ZodDefault<z.ZodNumber>;
            releaseMs: z.ZodDefault<z.ZodNumber>;
            knee: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strict>>;
        compressor: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            threshold: z.ZodDefault<z.ZodNumber>;
            ratio: z.ZodDefault<z.ZodNumber>;
            knee: z.ZodDefault<z.ZodNumber>;
            attack: z.ZodDefault<z.ZodNumber>;
            release: z.ZodDefault<z.ZodNumber>;
            makeup: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strict>>;
        limiter: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            inputGainDb: z.ZodDefault<z.ZodNumber>;
            ceilingDb: z.ZodDefault<z.ZodNumber>;
            releaseMs: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strip>;
export declare const captionsItemSchema: z.ZodObject<{
    token: z.ZodOptional<z.ZodObject<{
        animation: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.ZodUnknown, z.ZodObject<{
            enter: z.ZodOptional<z.ZodObject<{
                durationMs: z.ZodNumber;
                easing: z.ZodOptional<z.ZodString>;
                keyframes: z.ZodArray<z.ZodObject<{
                    clipPath: z.ZodOptional<z.ZodString>;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    transform: z.ZodOptional<z.ZodObject<{
                        rotate: z.ZodOptional<z.ZodNumber>;
                        scale: z.ZodOptional<z.ZodNumber>;
                        translateX: z.ZodOptional<z.ZodString>;
                        translateY: z.ZodOptional<z.ZodString>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
            exit: z.ZodOptional<z.ZodObject<{
                durationMs: z.ZodNumber;
                easing: z.ZodOptional<z.ZodString>;
                keyframes: z.ZodArray<z.ZodObject<{
                    clipPath: z.ZodOptional<z.ZodString>;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    transform: z.ZodOptional<z.ZodObject<{
                        rotate: z.ZodOptional<z.ZodNumber>;
                        scale: z.ZodOptional<z.ZodNumber>;
                        translateX: z.ZodOptional<z.ZodString>;
                        translateY: z.ZodOptional<z.ZodString>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>>>;
    }, z.core.$strict>>;
    activeToken: z.ZodOptional<z.ZodObject<{
        animation: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.ZodUnknown, z.ZodObject<{
            enter: z.ZodOptional<z.ZodObject<{
                durationMs: z.ZodNumber;
                easing: z.ZodOptional<z.ZodString>;
                keyframes: z.ZodArray<z.ZodObject<{
                    clipPath: z.ZodOptional<z.ZodString>;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    transform: z.ZodOptional<z.ZodObject<{
                        rotate: z.ZodOptional<z.ZodNumber>;
                        scale: z.ZodOptional<z.ZodNumber>;
                        translateX: z.ZodOptional<z.ZodString>;
                        translateY: z.ZodOptional<z.ZodString>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
            exit: z.ZodOptional<z.ZodObject<{
                durationMs: z.ZodNumber;
                easing: z.ZodOptional<z.ZodString>;
                keyframes: z.ZodArray<z.ZodObject<{
                    clipPath: z.ZodOptional<z.ZodString>;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    transform: z.ZodOptional<z.ZodObject<{
                        rotate: z.ZodOptional<z.ZodNumber>;
                        scale: z.ZodOptional<z.ZodNumber>;
                        translateX: z.ZodOptional<z.ZodString>;
                        translateY: z.ZodOptional<z.ZodString>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>>>;
        color: z.ZodOptional<z.ZodString>;
        background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                none: "none";
                fade: "fade";
                bounce: "bounce";
                slide: "slide";
            }>>>;
            borderRadius: z.ZodOptional<z.ZodNumber>;
            color: z.ZodString;
            opacity: z.ZodOptional<z.ZodNumber>;
            paddingX: z.ZodOptional<z.ZodNumber>;
            paddingY: z.ZodOptional<z.ZodNumber>;
            radius: z.ZodOptional<z.ZodNumber>;
            shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
    }, z.core.$strict>>;
    stackedActiveStyle: z.ZodOptional<z.ZodObject<{
        background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                none: "none";
                fade: "fade";
                bounce: "bounce";
                slide: "slide";
            }>>>;
            borderRadius: z.ZodOptional<z.ZodNumber>;
            color: z.ZodString;
            opacity: z.ZodOptional<z.ZodNumber>;
            paddingX: z.ZodOptional<z.ZodNumber>;
            paddingY: z.ZodOptional<z.ZodNumber>;
            radius: z.ZodOptional<z.ZodNumber>;
            shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    reveal: z.ZodOptional<z.ZodObject<{
        mode: z.ZodEnum<{
            all: "all";
            progressive: "progressive";
        }>;
        unit: z.ZodLiteral<"word">;
    }, z.core.$strict>>;
    template: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        path: z.ZodString;
        runtime: z.ZodEnum<{
            html: "html";
            remotion: "remotion";
        }>;
        properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
        capabilities: z.ZodOptional<z.ZodArray<z.ZodType<{
            id: string;
            type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
            enabled?: boolean | undefined;
            trackId?: string | null | undefined;
            selection?: import("./1c5f9fb567aa871b48d2e581").ProcessingSelection;
        }, unknown, z.core.$ZodTypeInternals<{
            id: string;
            type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
            enabled?: boolean | undefined;
            trackId?: string | null | undefined;
            selection?: import("./1c5f9fb567aa871b48d2e581").ProcessingSelection;
        }, unknown>>>>;
    }, z.core.$strip>>>;
    align: z.ZodOptional<z.ZodEnum<{
        center: "center";
        left: "left";
        right: "right";
    }>>;
    backgroundColor: z.ZodOptional<z.ZodString>;
    backgroundOpacity: z.ZodOptional<z.ZodNumber>;
    backgroundRadius: z.ZodOptional<z.ZodNumber>;
    color: z.ZodOptional<z.ZodString>;
    decor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            join: z.ZodOptional<z.ZodEnum<{
                round: "round";
                bevel: "bevel";
                miter: "miter";
            }>>;
            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">;
            width: z.ZodNumber;
        }, z.core.$strict>>>;
        shadows: z.ZodOptional<z.ZodArray<z.ZodObject<{
            angleDeg: z.ZodNumber;
            blur: z.ZodNumber;
            distance: z.ZodNumber;
            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">;
            spread: z.ZodOptional<z.ZodNumber>;
            strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                join: z.ZodOptional<z.ZodEnum<{
                    round: "round";
                    bevel: "bevel";
                    miter: "miter";
                }>>;
                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"solid">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        linear: "linear";
                        radial: "radial";
                    }>;
                    scope: z.ZodOptional<z.ZodEnum<{
                        block: "block";
                        line: "line";
                        char: "char";
                    }>>;
                    stops: z.ZodArray<z.ZodObject<{
                        color: z.ZodString;
                        offset: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                    type: z.ZodLiteral<"gradient">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodString;
                    kind: z.ZodEnum<{
                        brushed: "brushed";
                        dots: "dots";
                        gingham: "gingham";
                        grain: "grain";
                        stripes: "stripes";
                    }>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"pattern">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    blend: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        multiply: "multiply";
                        overlay: "overlay";
                        screen: "screen";
                    }>>;
                    presetId: z.ZodString;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"texture">;
                }, z.core.$strict>], "type">;
                width: z.ZodNumber;
            }, z.core.$strict>>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    decorationSlot: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>>;
    direction: z.ZodOptional<z.ZodEnum<{
        auto: "auto";
        ltr: "ltr";
        rtl: "rtl";
    }>>;
    displayMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        single: "single";
        stacked: "stacked";
    }>>>;
    fontFallbacks: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    fontFamily: z.ZodOptional<z.ZodString>;
    fontSize: z.ZodOptional<z.ZodNumber>;
    fontStyle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        italic: z.ZodOptional<z.ZodBoolean>;
        variant: z.ZodOptional<z.ZodString>;
        weight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
    }, z.core.$strip>]>>;
    fontWeight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
    highlightColors: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    highlightUnit: z.ZodOptional<z.ZodEnum<{
        off: "off";
        line: "line";
        word: "word";
    }>>;
    letterSpacing: z.ZodOptional<z.ZodNumber>;
    lineHeight: z.ZodOptional<z.ZodNumber>;
    maxCharactersPerLine: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
    maxLines: z.ZodOptional<z.ZodNumber>;
    normalBackground: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            none: "none";
            fade: "fade";
            bounce: "bounce";
            slide: "slide";
        }>>>;
        borderRadius: z.ZodOptional<z.ZodNumber>;
        color: z.ZodString;
        opacity: z.ZodOptional<z.ZodNumber>;
        paddingX: z.ZodOptional<z.ZodNumber>;
        paddingY: z.ZodOptional<z.ZodNumber>;
        radius: z.ZodOptional<z.ZodNumber>;
        shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    opacity: z.ZodOptional<z.ZodNumber>;
    padding: z.ZodOptional<z.ZodNumber>;
    pacing: z.ZodOptional<z.ZodEnum<{
        auto: "auto";
        word: "word";
        phrase: "phrase";
    }>>;
    shadowStrength: z.ZodOptional<z.ZodNumber>;
    stackedActiveOnTop: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    stackedGap: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    stackedLineTiltDeg: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        active: z.ZodNumber;
        normal: z.ZodNumber;
    }, z.core.$strip>>>;
    strokeColor: z.ZodOptional<z.ZodString>;
    strokeOpacity: z.ZodOptional<z.ZodNumber>;
    strokeWidth: z.ZodOptional<z.ZodNumber>;
    textShadow: z.ZodOptional<z.ZodString>;
    textTransform: z.ZodOptional<z.ZodEnum<{
        none: "none";
        uppercase: "uppercase";
    }>>;
    verticalAlign: z.ZodOptional<z.ZodEnum<{
        center: "center";
        "flex-end": "flex-end";
        "flex-start": "flex-start";
    }>>;
    wordGlow: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>>;
    wordsPerPage: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    writingMode: z.ZodOptional<z.ZodEnum<{
        "horizontal-tb": "horizontal-tb";
        "vertical-lr": "vertical-lr";
        "vertical-rl": "vertical-rl";
    }>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    assetId: z.ZodString;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    captionTracks: z.ZodOptional<z.ZodArray<z.ZodObject<{
        cards: z.ZodArray<z.ZodObject<{
            timing: z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"unplaced">;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"timeline">;
                start: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                end: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"source">;
                ranges: z.ZodArray<z.ZodObject<{
                    occurrenceId: z.ZodString;
                    sourceStart: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                    sourceEnd: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                    startTrimLimit: z.ZodOptional<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
                    endTrimLimit: z.ZodOptional<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
                }, z.core.$strip>>;
            }, z.core.$strip>], "kind">;
            tokens: z.ZodArray<z.ZodObject<{
                timing: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    kind: z.ZodLiteral<"unplaced">;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"timeline">;
                    start: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                    end: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"source">;
                    ranges: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        occurrenceId: z.ZodString;
                        sourceStart: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        sourceEnd: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        startTrimLimit: z.ZodOptional<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
                        endTrimLimit: z.ZodOptional<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>], "kind">;
                displayReplacementHead: z.ZodOptional<z.ZodBoolean>;
                displayReplacementTail: z.ZodOptional<z.ZodBoolean>;
                highlight: z.ZodOptional<z.ZodBoolean>;
                hidden: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                id: z.ZodString;
                languageCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                lineIndex: z.ZodOptional<z.ZodNumber>;
                manualGroupId: z.ZodOptional<z.ZodString>;
                rawText: z.ZodOptional<z.ZodString>;
                sourceBindings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    occurrenceId: z.ZodString;
                    sourceTokenIds: z.ZodArray<z.ZodString>;
                    sourceStart: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                    sourceEnd: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                }, z.core.$strip>>>;
                sourceOccurrenceId: z.ZodOptional<z.ZodString>;
                sourceTokenIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                text: z.ZodString;
                timingSource: z.ZodOptional<z.ZodEnum<{
                    manual: "manual";
                    aligned: "aligned";
                    measured: "measured";
                }>>;
                translationSource: z.ZodOptional<z.ZodObject<{
                    translationAssetId: z.ZodString;
                    segmentId: z.ZodString;
                    text: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$loose>>;
            detached: z.ZodOptional<z.ZodBoolean>;
            locked: z.ZodOptional<z.ZodBoolean>;
            timingEdited: z.ZodOptional<z.ZodBoolean>;
            translationSource: z.ZodOptional<z.ZodObject<{
                translationAssetId: z.ZodString;
                segmentId: z.ZodString;
                text: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            height: z.ZodOptional<z.ZodNumber>;
            hidden: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            left: z.ZodOptional<z.ZodNumber>;
            style: z.ZodOptional<z.ZodObject<{
                reveal: z.ZodOptional<z.ZodObject<{
                    mode: z.ZodEnum<{
                        all: "all";
                        progressive: "progressive";
                    }>;
                    unit: z.ZodLiteral<"word">;
                }, z.core.$strict>>;
                template: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    path: z.ZodString;
                    runtime: z.ZodEnum<{
                        html: "html";
                        remotion: "remotion";
                    }>;
                    properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
                    capabilities: z.ZodOptional<z.ZodArray<z.ZodType<{
                        id: string;
                        type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
                        enabled?: boolean | undefined;
                        trackId?: string | null | undefined;
                        selection?: import("./1c5f9fb567aa871b48d2e581").ProcessingSelection;
                    }, unknown, z.core.$ZodTypeInternals<{
                        id: string;
                        type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
                        enabled?: boolean | undefined;
                        trackId?: string | null | undefined;
                        selection?: import("./1c5f9fb567aa871b48d2e581").ProcessingSelection;
                    }, unknown>>>>;
                }, z.core.$strip>>>;
                align: z.ZodOptional<z.ZodEnum<{
                    center: "center";
                    left: "left";
                    right: "right";
                }>>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                backgroundOpacity: z.ZodOptional<z.ZodNumber>;
                backgroundRadius: z.ZodOptional<z.ZodNumber>;
                color: z.ZodOptional<z.ZodString>;
                decor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        join: z.ZodOptional<z.ZodEnum<{
                            round: "round";
                            bevel: "bevel";
                            miter: "miter";
                        }>>;
                        paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                            color: z.ZodString;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"solid">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            kind: z.ZodEnum<{
                                linear: "linear";
                                radial: "radial";
                            }>;
                            scope: z.ZodOptional<z.ZodEnum<{
                                block: "block";
                                line: "line";
                                char: "char";
                            }>>;
                            stops: z.ZodArray<z.ZodObject<{
                                color: z.ZodString;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strict>>;
                            type: z.ZodLiteral<"gradient">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            backgroundColor: z.ZodOptional<z.ZodString>;
                            color: z.ZodString;
                            kind: z.ZodEnum<{
                                brushed: "brushed";
                                dots: "dots";
                                gingham: "gingham";
                                grain: "grain";
                                stripes: "stripes";
                            }>;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"pattern">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            blend: z.ZodOptional<z.ZodEnum<{
                                normal: "normal";
                                multiply: "multiply";
                                overlay: "overlay";
                                screen: "screen";
                            }>>;
                            presetId: z.ZodString;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"texture">;
                        }, z.core.$strict>], "type">;
                        width: z.ZodNumber;
                    }, z.core.$strict>>>;
                    shadows: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        angleDeg: z.ZodNumber;
                        blur: z.ZodNumber;
                        distance: z.ZodNumber;
                        paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                            color: z.ZodString;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"solid">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            kind: z.ZodEnum<{
                                linear: "linear";
                                radial: "radial";
                            }>;
                            scope: z.ZodOptional<z.ZodEnum<{
                                block: "block";
                                line: "line";
                                char: "char";
                            }>>;
                            stops: z.ZodArray<z.ZodObject<{
                                color: z.ZodString;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strict>>;
                            type: z.ZodLiteral<"gradient">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            backgroundColor: z.ZodOptional<z.ZodString>;
                            color: z.ZodString;
                            kind: z.ZodEnum<{
                                brushed: "brushed";
                                dots: "dots";
                                gingham: "gingham";
                                grain: "grain";
                                stripes: "stripes";
                            }>;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"pattern">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            blend: z.ZodOptional<z.ZodEnum<{
                                normal: "normal";
                                multiply: "multiply";
                                overlay: "overlay";
                                screen: "screen";
                            }>>;
                            presetId: z.ZodString;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"texture">;
                        }, z.core.$strict>], "type">;
                        spread: z.ZodOptional<z.ZodNumber>;
                        strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            join: z.ZodOptional<z.ZodEnum<{
                                round: "round";
                                bevel: "bevel";
                                miter: "miter";
                            }>>;
                            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                color: z.ZodString;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"solid">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                kind: z.ZodEnum<{
                                    linear: "linear";
                                    radial: "radial";
                                }>;
                                scope: z.ZodOptional<z.ZodEnum<{
                                    block: "block";
                                    line: "line";
                                    char: "char";
                                }>>;
                                stops: z.ZodArray<z.ZodObject<{
                                    color: z.ZodString;
                                    offset: z.ZodNumber;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                }, z.core.$strict>>;
                                type: z.ZodLiteral<"gradient">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                backgroundColor: z.ZodOptional<z.ZodString>;
                                color: z.ZodString;
                                kind: z.ZodEnum<{
                                    brushed: "brushed";
                                    dots: "dots";
                                    gingham: "gingham";
                                    grain: "grain";
                                    stripes: "stripes";
                                }>;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"pattern">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                blend: z.ZodOptional<z.ZodEnum<{
                                    normal: "normal";
                                    multiply: "multiply";
                                    overlay: "overlay";
                                    screen: "screen";
                                }>>;
                                presetId: z.ZodString;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"texture">;
                            }, z.core.$strict>], "type">;
                            width: z.ZodNumber;
                        }, z.core.$strict>>>;
                    }, z.core.$strict>>>;
                }, z.core.$strict>>>;
                decorationSlot: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>>;
                direction: z.ZodOptional<z.ZodEnum<{
                    auto: "auto";
                    ltr: "ltr";
                    rtl: "rtl";
                }>>;
                displayMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    single: "single";
                    stacked: "stacked";
                }>>>;
                fontFallbacks: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                fontFamily: z.ZodOptional<z.ZodString>;
                fontSize: z.ZodOptional<z.ZodNumber>;
                fontStyle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                    italic: z.ZodOptional<z.ZodBoolean>;
                    variant: z.ZodOptional<z.ZodString>;
                    weight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
                }, z.core.$strip>]>>;
                fontWeight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
                highlightColors: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                highlightUnit: z.ZodOptional<z.ZodEnum<{
                    off: "off";
                    line: "line";
                    word: "word";
                }>>;
                letterSpacing: z.ZodOptional<z.ZodNumber>;
                lineHeight: z.ZodOptional<z.ZodNumber>;
                maxCharactersPerLine: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
                maxLines: z.ZodOptional<z.ZodNumber>;
                normalBackground: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        none: "none";
                        fade: "fade";
                        bounce: "bounce";
                        slide: "slide";
                    }>>>;
                    borderRadius: z.ZodOptional<z.ZodNumber>;
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    paddingX: z.ZodOptional<z.ZodNumber>;
                    paddingY: z.ZodOptional<z.ZodNumber>;
                    radius: z.ZodOptional<z.ZodNumber>;
                    shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>>>;
                opacity: z.ZodOptional<z.ZodNumber>;
                rotation: z.ZodOptional<z.ZodNumber>;
                padding: z.ZodOptional<z.ZodNumber>;
                pacing: z.ZodOptional<z.ZodEnum<{
                    auto: "auto";
                    word: "word";
                    phrase: "phrase";
                }>>;
                punctuationMode: z.ZodOptional<z.ZodEnum<{
                    all: "all";
                    none: "none";
                    default: "default";
                }>>;
                chineseScript: z.ZodOptional<z.ZodEnum<{
                    original: "original";
                    simplified: "simplified";
                    traditional: "traditional";
                }>>;
                shadowStrength: z.ZodOptional<z.ZodNumber>;
                stackedActiveOnTop: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                stackedGap: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                stackedLineTiltDeg: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    active: z.ZodNumber;
                    normal: z.ZodNumber;
                }, z.core.$strip>>>;
                strokeColor: z.ZodOptional<z.ZodString>;
                strokeOpacity: z.ZodOptional<z.ZodNumber>;
                strokeWidth: z.ZodOptional<z.ZodNumber>;
                textShadow: z.ZodOptional<z.ZodString>;
                textTransform: z.ZodOptional<z.ZodEnum<{
                    none: "none";
                    uppercase: "uppercase";
                }>>;
                verticalAlign: z.ZodOptional<z.ZodEnum<{
                    center: "center";
                    "flex-end": "flex-end";
                    "flex-start": "flex-start";
                }>>;
                wordGlow: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>>;
                wordsPerPage: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                writingMode: z.ZodOptional<z.ZodEnum<{
                    "horizontal-tb": "horizontal-tb";
                    "vertical-lr": "vertical-lr";
                    "vertical-rl": "vertical-rl";
                }>>;
                token: z.ZodOptional<z.ZodObject<{
                    animation: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.ZodUnknown, z.ZodObject<{
                        enter: z.ZodOptional<z.ZodObject<{
                            durationMs: z.ZodNumber;
                            easing: z.ZodOptional<z.ZodString>;
                            keyframes: z.ZodArray<z.ZodObject<{
                                clipPath: z.ZodOptional<z.ZodString>;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                transform: z.ZodOptional<z.ZodObject<{
                                    rotate: z.ZodOptional<z.ZodNumber>;
                                    scale: z.ZodOptional<z.ZodNumber>;
                                    translateX: z.ZodOptional<z.ZodString>;
                                    translateY: z.ZodOptional<z.ZodString>;
                                }, z.core.$strict>>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                        exit: z.ZodOptional<z.ZodObject<{
                            durationMs: z.ZodNumber;
                            easing: z.ZodOptional<z.ZodString>;
                            keyframes: z.ZodArray<z.ZodObject<{
                                clipPath: z.ZodOptional<z.ZodString>;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                transform: z.ZodOptional<z.ZodObject<{
                                    rotate: z.ZodOptional<z.ZodNumber>;
                                    scale: z.ZodOptional<z.ZodNumber>;
                                    translateX: z.ZodOptional<z.ZodString>;
                                    translateY: z.ZodOptional<z.ZodString>;
                                }, z.core.$strict>>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>>>;
                }, z.core.$loose>>;
                activeToken: z.ZodOptional<z.ZodObject<{
                    animation: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.ZodUnknown, z.ZodObject<{
                        enter: z.ZodOptional<z.ZodObject<{
                            durationMs: z.ZodNumber;
                            easing: z.ZodOptional<z.ZodString>;
                            keyframes: z.ZodArray<z.ZodObject<{
                                clipPath: z.ZodOptional<z.ZodString>;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                transform: z.ZodOptional<z.ZodObject<{
                                    rotate: z.ZodOptional<z.ZodNumber>;
                                    scale: z.ZodOptional<z.ZodNumber>;
                                    translateX: z.ZodOptional<z.ZodString>;
                                    translateY: z.ZodOptional<z.ZodString>;
                                }, z.core.$strict>>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                        exit: z.ZodOptional<z.ZodObject<{
                            durationMs: z.ZodNumber;
                            easing: z.ZodOptional<z.ZodString>;
                            keyframes: z.ZodArray<z.ZodObject<{
                                clipPath: z.ZodOptional<z.ZodString>;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                transform: z.ZodOptional<z.ZodObject<{
                                    rotate: z.ZodOptional<z.ZodNumber>;
                                    scale: z.ZodOptional<z.ZodNumber>;
                                    translateX: z.ZodOptional<z.ZodString>;
                                    translateY: z.ZodOptional<z.ZodString>;
                                }, z.core.$strict>>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>>>;
                    color: z.ZodOptional<z.ZodString>;
                    background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                            none: "none";
                            fade: "fade";
                            bounce: "bounce";
                            slide: "slide";
                        }>>>;
                        borderRadius: z.ZodOptional<z.ZodNumber>;
                        color: z.ZodString;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        paddingX: z.ZodOptional<z.ZodNumber>;
                        paddingY: z.ZodOptional<z.ZodNumber>;
                        radius: z.ZodOptional<z.ZodNumber>;
                        shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    }, z.core.$strip>>>;
                }, z.core.$loose>>;
                stackedActiveStyle: z.ZodOptional<z.ZodObject<{
                    background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                            none: "none";
                            fade: "fade";
                            bounce: "bounce";
                            slide: "slide";
                        }>>>;
                        borderRadius: z.ZodOptional<z.ZodNumber>;
                        color: z.ZodString;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        paddingX: z.ZodOptional<z.ZodNumber>;
                        paddingY: z.ZodOptional<z.ZodNumber>;
                        radius: z.ZodOptional<z.ZodNumber>;
                        shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    }, z.core.$strip>>>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$loose>>;
            }, z.core.$loose>>;
            textStyleRanges: z.ZodOptional<z.ZodArray<z.ZodObject<{
                endOffset: z.ZodNumber;
                id: z.ZodString;
                lineIndex: z.ZodNumber;
                selectedText: z.ZodString;
                emphasis: z.ZodOptional<z.ZodBoolean>;
                startOffset: z.ZodNumber;
                style: z.ZodObject<{
                    decor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            backdropBlur: z.ZodOptional<z.ZodNumber>;
                            border: z.ZodOptional<z.ZodObject<{
                                color: z.ZodString;
                                style: z.ZodOptional<z.ZodEnum<{
                                    solid: "solid";
                                    dashed: "dashed";
                                }>>;
                                width: z.ZodNumber;
                            }, z.core.$strict>>;
                            borderRadius: z.ZodOptional<z.ZodNumber>;
                            boxShadow: z.ZodOptional<z.ZodString>;
                            paddingX: z.ZodNumber;
                            paddingY: z.ZodNumber;
                            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                color: z.ZodString;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"solid">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                kind: z.ZodEnum<{
                                    linear: "linear";
                                    radial: "radial";
                                }>;
                                scope: z.ZodOptional<z.ZodEnum<{
                                    block: "block";
                                    line: "line";
                                    char: "char";
                                }>>;
                                stops: z.ZodArray<z.ZodObject<{
                                    color: z.ZodString;
                                    offset: z.ZodNumber;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                }, z.core.$strict>>;
                                type: z.ZodLiteral<"gradient">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                backgroundColor: z.ZodOptional<z.ZodString>;
                                color: z.ZodString;
                                kind: z.ZodEnum<{
                                    brushed: "brushed";
                                    dots: "dots";
                                    gingham: "gingham";
                                    grain: "grain";
                                    stripes: "stripes";
                                }>;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"pattern">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                blend: z.ZodOptional<z.ZodEnum<{
                                    normal: "normal";
                                    multiply: "multiply";
                                    overlay: "overlay";
                                    screen: "screen";
                                }>>;
                                presetId: z.ZodString;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"texture">;
                            }, z.core.$strict>], "type">;
                            shape: z.ZodEnum<{
                                none: "none";
                                rect: "rect";
                                bubble: "bubble";
                                pill: "pill";
                                ribbon: "ribbon";
                                "rounded-lines": "rounded-lines";
                                slash: "slash";
                                tape: "tape";
                            }>;
                            skewDeg: z.ZodOptional<z.ZodNumber>;
                            tailPosition: z.ZodOptional<z.ZodEnum<{
                                "bottom-center": "bottom-center";
                                "bottom-left": "bottom-left";
                                "bottom-right": "bottom-right";
                            }>>;
                        }, z.core.$strict>>>;
                        effects: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                            color: z.ZodOptional<z.ZodString>;
                            intensity: z.ZodNumber;
                            radius: z.ZodNumber;
                            threshold: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"bloom">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodNumber;
                            bevel: z.ZodOptional<z.ZodNumber>;
                            depth: z.ZodNumber;
                            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                color: z.ZodString;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"solid">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                kind: z.ZodEnum<{
                                    linear: "linear";
                                    radial: "radial";
                                }>;
                                scope: z.ZodOptional<z.ZodEnum<{
                                    block: "block";
                                    line: "line";
                                    char: "char";
                                }>>;
                                stops: z.ZodArray<z.ZodObject<{
                                    color: z.ZodString;
                                    offset: z.ZodNumber;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                }, z.core.$strict>>;
                                type: z.ZodLiteral<"gradient">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                backgroundColor: z.ZodOptional<z.ZodString>;
                                color: z.ZodString;
                                kind: z.ZodEnum<{
                                    brushed: "brushed";
                                    dots: "dots";
                                    gingham: "gingham";
                                    grain: "grain";
                                    stripes: "stripes";
                                }>;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"pattern">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                blend: z.ZodOptional<z.ZodEnum<{
                                    normal: "normal";
                                    multiply: "multiply";
                                    overlay: "overlay";
                                    screen: "screen";
                                }>>;
                                presetId: z.ZodString;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"texture">;
                            }, z.core.$strict>], "type">;
                            type: z.ZodLiteral<"extrude3d">;
                        }, z.core.$strict>, z.ZodObject<{
                            depth: z.ZodNumber;
                            highlight: z.ZodString;
                            lightAngleDeg: z.ZodNumber;
                            shadow: z.ZodString;
                            type: z.ZodLiteral<"bevel">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodNumber;
                            color: z.ZodString;
                            intensity: z.ZodNumber;
                            speed: z.ZodNumber;
                            type: z.ZodLiteral<"shimmer">;
                            width: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            intensity: z.ZodNumber;
                            rgbSplitPx: z.ZodNumber;
                            scanlines: z.ZodOptional<z.ZodBoolean>;
                            speed: z.ZodNumber;
                            type: z.ZodLiteral<"glitch">;
                        }, z.core.$strict>, z.ZodObject<{
                            amplitude: z.ZodNumber;
                            frequency: z.ZodOptional<z.ZodNumber>;
                            kind: z.ZodEnum<{
                                arc: "arc";
                                bulge: "bulge";
                                flag: "flag";
                                wave: "wave";
                            }>;
                            speed: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"warp">;
                        }, z.core.$strict>, z.ZodObject<{
                            amount: z.ZodNumber;
                            kind: z.ZodEnum<{
                                grain: "grain";
                                halftone: "halftone";
                                paper: "paper";
                            }>;
                            seed: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"distress">;
                        }, z.core.$strict>], "type">>>;
                        fill: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                            color: z.ZodString;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"solid">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            kind: z.ZodEnum<{
                                linear: "linear";
                                radial: "radial";
                            }>;
                            scope: z.ZodOptional<z.ZodEnum<{
                                block: "block";
                                line: "line";
                                char: "char";
                            }>>;
                            stops: z.ZodArray<z.ZodObject<{
                                color: z.ZodString;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strict>>;
                            type: z.ZodLiteral<"gradient">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            backgroundColor: z.ZodOptional<z.ZodString>;
                            color: z.ZodString;
                            kind: z.ZodEnum<{
                                brushed: "brushed";
                                dots: "dots";
                                gingham: "gingham";
                                grain: "grain";
                                stripes: "stripes";
                            }>;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"pattern">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            blend: z.ZodOptional<z.ZodEnum<{
                                normal: "normal";
                                multiply: "multiply";
                                overlay: "overlay";
                                screen: "screen";
                            }>>;
                            presetId: z.ZodString;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"texture">;
                        }, z.core.$strict>], "type">>;
                        innerShadows: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            angleDeg: z.ZodNumber;
                            blur: z.ZodNumber;
                            distance: z.ZodNumber;
                            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                color: z.ZodString;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"solid">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                kind: z.ZodEnum<{
                                    linear: "linear";
                                    radial: "radial";
                                }>;
                                scope: z.ZodOptional<z.ZodEnum<{
                                    block: "block";
                                    line: "line";
                                    char: "char";
                                }>>;
                                stops: z.ZodArray<z.ZodObject<{
                                    color: z.ZodString;
                                    offset: z.ZodNumber;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                }, z.core.$strict>>;
                                type: z.ZodLiteral<"gradient">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                backgroundColor: z.ZodOptional<z.ZodString>;
                                color: z.ZodString;
                                kind: z.ZodEnum<{
                                    brushed: "brushed";
                                    dots: "dots";
                                    gingham: "gingham";
                                    grain: "grain";
                                    stripes: "stripes";
                                }>;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"pattern">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                blend: z.ZodOptional<z.ZodEnum<{
                                    normal: "normal";
                                    multiply: "multiply";
                                    overlay: "overlay";
                                    screen: "screen";
                                }>>;
                                presetId: z.ZodString;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"texture">;
                            }, z.core.$strict>], "type">;
                        }, z.core.$strict>>>;
                        ornaments: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            animate: z.ZodOptional<z.ZodObject<{
                                intensity: z.ZodOptional<z.ZodNumber>;
                                kind: z.ZodEnum<{
                                    pop: "pop";
                                    flicker: "flicker";
                                    sway: "sway";
                                    twinkle: "twinkle";
                                }>;
                                speed: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strict>>;
                            cycle: z.ZodOptional<z.ZodObject<{
                                offsetYEm: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                                palette: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodString>>>;
                                rotateDeg: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                                scale: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                            }, z.core.$strict>>;
                            graphic: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                colors: z.ZodOptional<z.ZodArray<z.ZodString>>;
                                presetId: z.ZodEnum<{
                                    ribbon: "ribbon";
                                    "brush-card": "brush-card";
                                    burst: "burst";
                                    flame: "flame";
                                    keycap: "keycap";
                                    "leaf-cluster": "leaf-cluster";
                                    "no-entry": "no-entry";
                                    sparkles: "sparkles";
                                    "tape-strip": "tape-strip";
                                    tianzige: "tianzige";
                                }>;
                                roughen: z.ZodOptional<z.ZodNumber>;
                                seed: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"preset">;
                            }, z.core.$strict>, z.ZodObject<{
                                shapes: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                                    d: z.ZodString;
                                    fill: z.ZodOptional<z.ZodString>;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                    stroke: z.ZodOptional<z.ZodString>;
                                    strokeDasharray: z.ZodOptional<z.ZodString>;
                                    strokeLinecap: z.ZodOptional<z.ZodEnum<{
                                        square: "square";
                                        butt: "butt";
                                        round: "round";
                                    }>>;
                                    strokeLinejoin: z.ZodOptional<z.ZodEnum<{
                                        round: "round";
                                        bevel: "bevel";
                                        miter: "miter";
                                    }>>;
                                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"path">;
                                }, z.core.$strict>, z.ZodObject<{
                                    fill: z.ZodOptional<z.ZodString>;
                                    height: z.ZodNumber;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                    rx: z.ZodOptional<z.ZodNumber>;
                                    stroke: z.ZodOptional<z.ZodString>;
                                    strokeDasharray: z.ZodOptional<z.ZodString>;
                                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"rect">;
                                    width: z.ZodNumber;
                                    x: z.ZodNumber;
                                    y: z.ZodNumber;
                                }, z.core.$strict>, z.ZodObject<{
                                    cx: z.ZodNumber;
                                    cy: z.ZodNumber;
                                    fill: z.ZodOptional<z.ZodString>;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                    r: z.ZodNumber;
                                    stroke: z.ZodOptional<z.ZodString>;
                                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"circle">;
                                }, z.core.$strict>, z.ZodObject<{
                                    fill: z.ZodOptional<z.ZodString>;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                    points: z.ZodString;
                                    stroke: z.ZodOptional<z.ZodString>;
                                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"polygon">;
                                }, z.core.$strict>, z.ZodObject<{
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                    stroke: z.ZodString;
                                    strokeDasharray: z.ZodOptional<z.ZodString>;
                                    strokeLinecap: z.ZodOptional<z.ZodEnum<{
                                        square: "square";
                                        butt: "butt";
                                        round: "round";
                                    }>>;
                                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"line">;
                                    x1: z.ZodNumber;
                                    x2: z.ZodNumber;
                                    y1: z.ZodNumber;
                                    y2: z.ZodNumber;
                                }, z.core.$strict>], "type">>;
                                type: z.ZodLiteral<"inline">;
                                viewBox: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
                            }, z.core.$strict>], "type">;
                            layer: z.ZodEnum<{
                                behind: "behind";
                                front: "front";
                            }>;
                            layoutSpacing: z.ZodOptional<z.ZodObject<{
                                minCharAdvanceEm: z.ZodOptional<z.ZodNumber>;
                                minLetterSpacingEm: z.ZodOptional<z.ZodNumber>;
                                minLineHeight: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strict>>;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            placement: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                cellAspect: z.ZodOptional<z.ZodEnum<{
                                    square: "square";
                                    fit: "fit";
                                    "min-square": "min-square";
                                }>>;
                                fit: z.ZodOptional<z.ZodEnum<{
                                    stretch: "stretch";
                                    "9-slice": "9-slice";
                                    "tile-x": "tile-x";
                                }>>;
                                minWidthEm: z.ZodOptional<z.ZodNumber>;
                                mode: z.ZodLiteral<"backdrop">;
                                offsetEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                                padEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                                skewDeg: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strict>, z.ZodObject<{
                                anchorBasis: z.ZodOptional<z.ZodEnum<{
                                    bbox: "bbox";
                                    contour: "contour";
                                }>>;
                                mode: z.ZodLiteral<"anchor">;
                                offsetEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                                rotateDeg: z.ZodOptional<z.ZodNumber>;
                                scaleX: z.ZodOptional<z.ZodNumber>;
                                scaleY: z.ZodOptional<z.ZodNumber>;
                                sizeEm: z.ZodNumber;
                                targetPoint: z.ZodEnum<{
                                    center: "center";
                                    "bottom-center": "bottom-center";
                                    "bottom-left": "bottom-left";
                                    "bottom-right": "bottom-right";
                                    "middle-left": "middle-left";
                                    "middle-right": "middle-right";
                                    "top-center": "top-center";
                                    "top-left": "top-left";
                                    "top-right": "top-right";
                                }>;
                            }, z.core.$strict>], "mode">;
                            scope: z.ZodEnum<{
                                block: "block";
                                line: "line";
                                word: "word";
                                char: "char";
                            }>;
                        }, z.core.$strict>>>;
                        presetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        shadows: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            angleDeg: z.ZodNumber;
                            blur: z.ZodNumber;
                            distance: z.ZodNumber;
                            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                color: z.ZodString;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"solid">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                kind: z.ZodEnum<{
                                    linear: "linear";
                                    radial: "radial";
                                }>;
                                scope: z.ZodOptional<z.ZodEnum<{
                                    block: "block";
                                    line: "line";
                                    char: "char";
                                }>>;
                                stops: z.ZodArray<z.ZodObject<{
                                    color: z.ZodString;
                                    offset: z.ZodNumber;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                }, z.core.$strict>>;
                                type: z.ZodLiteral<"gradient">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                backgroundColor: z.ZodOptional<z.ZodString>;
                                color: z.ZodString;
                                kind: z.ZodEnum<{
                                    brushed: "brushed";
                                    dots: "dots";
                                    gingham: "gingham";
                                    grain: "grain";
                                    stripes: "stripes";
                                }>;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"pattern">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                blend: z.ZodOptional<z.ZodEnum<{
                                    normal: "normal";
                                    multiply: "multiply";
                                    overlay: "overlay";
                                    screen: "screen";
                                }>>;
                                presetId: z.ZodString;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"texture">;
                            }, z.core.$strict>], "type">;
                            spread: z.ZodOptional<z.ZodNumber>;
                            strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                                join: z.ZodOptional<z.ZodEnum<{
                                    round: "round";
                                    bevel: "bevel";
                                    miter: "miter";
                                }>>;
                                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                    color: z.ZodString;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"solid">;
                                }, z.core.$strict>, z.ZodObject<{
                                    angleDeg: z.ZodOptional<z.ZodNumber>;
                                    kind: z.ZodEnum<{
                                        linear: "linear";
                                        radial: "radial";
                                    }>;
                                    scope: z.ZodOptional<z.ZodEnum<{
                                        block: "block";
                                        line: "line";
                                        char: "char";
                                    }>>;
                                    stops: z.ZodArray<z.ZodObject<{
                                        color: z.ZodString;
                                        offset: z.ZodNumber;
                                        opacity: z.ZodOptional<z.ZodNumber>;
                                    }, z.core.$strict>>;
                                    type: z.ZodLiteral<"gradient">;
                                }, z.core.$strict>, z.ZodObject<{
                                    angleDeg: z.ZodOptional<z.ZodNumber>;
                                    backgroundColor: z.ZodOptional<z.ZodString>;
                                    color: z.ZodString;
                                    kind: z.ZodEnum<{
                                        brushed: "brushed";
                                        dots: "dots";
                                        gingham: "gingham";
                                        grain: "grain";
                                        stripes: "stripes";
                                    }>;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                    scale: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"pattern">;
                                }, z.core.$strict>, z.ZodObject<{
                                    angleDeg: z.ZodOptional<z.ZodNumber>;
                                    blend: z.ZodOptional<z.ZodEnum<{
                                        normal: "normal";
                                        multiply: "multiply";
                                        overlay: "overlay";
                                        screen: "screen";
                                    }>>;
                                    presetId: z.ZodString;
                                    scale: z.ZodOptional<z.ZodNumber>;
                                    type: z.ZodLiteral<"texture">;
                                }, z.core.$strict>], "type">;
                                width: z.ZodNumber;
                            }, z.core.$strict>>>;
                        }, z.core.$strict>>>;
                        strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                            join: z.ZodOptional<z.ZodEnum<{
                                round: "round";
                                bevel: "bevel";
                                miter: "miter";
                            }>>;
                            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                                color: z.ZodString;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"solid">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                kind: z.ZodEnum<{
                                    linear: "linear";
                                    radial: "radial";
                                }>;
                                scope: z.ZodOptional<z.ZodEnum<{
                                    block: "block";
                                    line: "line";
                                    char: "char";
                                }>>;
                                stops: z.ZodArray<z.ZodObject<{
                                    color: z.ZodString;
                                    offset: z.ZodNumber;
                                    opacity: z.ZodOptional<z.ZodNumber>;
                                }, z.core.$strict>>;
                                type: z.ZodLiteral<"gradient">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                backgroundColor: z.ZodOptional<z.ZodString>;
                                color: z.ZodString;
                                kind: z.ZodEnum<{
                                    brushed: "brushed";
                                    dots: "dots";
                                    gingham: "gingham";
                                    grain: "grain";
                                    stripes: "stripes";
                                }>;
                                opacity: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"pattern">;
                            }, z.core.$strict>, z.ZodObject<{
                                angleDeg: z.ZodOptional<z.ZodNumber>;
                                blend: z.ZodOptional<z.ZodEnum<{
                                    normal: "normal";
                                    multiply: "multiply";
                                    overlay: "overlay";
                                    screen: "screen";
                                }>>;
                                presetId: z.ZodString;
                                scale: z.ZodOptional<z.ZodNumber>;
                                type: z.ZodLiteral<"texture">;
                            }, z.core.$strict>], "type">;
                            width: z.ZodNumber;
                        }, z.core.$strict>>>;
                        textDecoration: z.ZodOptional<z.ZodEnum<{
                            none: "none";
                            "line-through": "line-through";
                            underline: "underline";
                        }>>;
                        textTransform: z.ZodOptional<z.ZodEnum<{
                            none: "none";
                            lowercase: "lowercase";
                            uppercase: "uppercase";
                        }>>;
                    }, z.core.$strict>>>;
                    template: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        properties: z.ZodArray<z.ZodType<{
                            default: string;
                            id: string;
                            type: "text";
                            color?: string | undefined;
                            decor?: {
                                background?: {
                                    paddingX: number;
                                    paddingY: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    shape: "none" | "rect" | "bubble" | "pill" | "ribbon" | "rounded-lines" | "slash" | "tape";
                                    backdropBlur?: number | undefined;
                                    border?: {
                                        color: string;
                                        width: number;
                                        style?: "solid" | "dashed" | undefined;
                                    } | undefined;
                                    borderRadius?: number | undefined;
                                    boxShadow?: string | undefined;
                                    skewDeg?: number | undefined;
                                    tailPosition?: "bottom-center" | "bottom-left" | "bottom-right" | undefined;
                                } | null | undefined;
                                effects?: ({
                                    intensity: number;
                                    radius: number;
                                    type: "bloom";
                                    color?: string | undefined;
                                    threshold?: number | undefined;
                                } | {
                                    angleDeg: number;
                                    depth: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    type: "extrude3d";
                                    bevel?: number | undefined;
                                } | {
                                    depth: number;
                                    highlight: string;
                                    lightAngleDeg: number;
                                    shadow: string;
                                    type: "bevel";
                                } | {
                                    angleDeg: number;
                                    color: string;
                                    intensity: number;
                                    speed: number;
                                    type: "shimmer";
                                    width: number;
                                } | {
                                    intensity: number;
                                    rgbSplitPx: number;
                                    speed: number;
                                    type: "glitch";
                                    scanlines?: boolean | undefined;
                                } | {
                                    amplitude: number;
                                    kind: "arc" | "bulge" | "flag" | "wave";
                                    type: "warp";
                                    frequency?: number | undefined;
                                    speed?: number | undefined;
                                } | {
                                    amount: number;
                                    kind: "grain" | "halftone" | "paper";
                                    type: "distress";
                                    seed?: number | undefined;
                                })[] | undefined;
                                fill?: {
                                    color: string;
                                    type: "solid";
                                    opacity?: number | undefined;
                                } | {
                                    kind: "linear" | "radial";
                                    stops: {
                                        color: string;
                                        offset: number;
                                        opacity?: number | undefined;
                                    }[];
                                    type: "gradient";
                                    angleDeg?: number | undefined;
                                    scope?: "block" | "line" | "char" | undefined;
                                } | {
                                    color: string;
                                    kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                    type: "pattern";
                                    angleDeg?: number | undefined;
                                    backgroundColor?: string | undefined;
                                    opacity?: number | undefined;
                                    scale?: number | undefined;
                                } | {
                                    presetId: string;
                                    type: "texture";
                                    angleDeg?: number | undefined;
                                    blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                    scale?: number | undefined;
                                } | undefined;
                                innerShadows?: {
                                    angleDeg: number;
                                    blur: number;
                                    distance: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                }[] | undefined;
                                ornaments?: {
                                    graphic: {
                                        presetId: "ribbon" | "brush-card" | "burst" | "flame" | "keycap" | "leaf-cluster" | "no-entry" | "sparkles" | "tape-strip" | "tianzige";
                                        type: "preset";
                                        colors?: string[] | undefined;
                                        roughen?: number | undefined;
                                        seed?: number | undefined;
                                    } | {
                                        shapes: ({
                                            d: string;
                                            type: "path";
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeDasharray?: string | undefined;
                                            strokeLinecap?: "square" | "butt" | "round" | undefined;
                                            strokeLinejoin?: "round" | "bevel" | "miter" | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            height: number;
                                            type: "rect";
                                            width: number;
                                            x: number;
                                            y: number;
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            rx?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeDasharray?: string | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            cx: number;
                                            cy: number;
                                            r: number;
                                            type: "circle";
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            points: string;
                                            type: "polygon";
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            stroke: string;
                                            type: "line";
                                            x1: number;
                                            x2: number;
                                            y1: number;
                                            y2: number;
                                            opacity?: number | undefined;
                                            strokeDasharray?: string | undefined;
                                            strokeLinecap?: "square" | "butt" | "round" | undefined;
                                            strokeWidth?: number | undefined;
                                        })[];
                                        type: "inline";
                                        viewBox: [number, number, number, number];
                                    };
                                    layer: "behind" | "front";
                                    placement: {
                                        mode: "backdrop";
                                        cellAspect?: "square" | "fit" | "min-square" | undefined;
                                        fit?: "stretch" | "9-slice" | "tile-x" | undefined;
                                        minWidthEm?: number | undefined;
                                        offsetEm?: [number, number] | undefined;
                                        padEm?: [number, number, number, number] | undefined;
                                        skewDeg?: number | undefined;
                                    } | {
                                        mode: "anchor";
                                        sizeEm: number;
                                        targetPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                                        anchorBasis?: "bbox" | "contour" | undefined;
                                        offsetEm?: [number, number] | undefined;
                                        rotateDeg?: number | undefined;
                                        scaleX?: number | undefined;
                                        scaleY?: number | undefined;
                                    };
                                    scope: "block" | "line" | "word" | "char";
                                    animate?: {
                                        kind: "pop" | "flicker" | "sway" | "twinkle";
                                        intensity?: number | undefined;
                                        speed?: number | undefined;
                                    } | undefined;
                                    cycle?: {
                                        offsetYEm?: number[] | undefined;
                                        palette?: string[][] | undefined;
                                        rotateDeg?: number[] | undefined;
                                        scale?: number[] | undefined;
                                    } | undefined;
                                    layoutSpacing?: {
                                        minCharAdvanceEm?: number | undefined;
                                        minLetterSpacingEm?: number | undefined;
                                        minLineHeight?: number | undefined;
                                    } | undefined;
                                    opacity?: number | undefined;
                                }[] | undefined;
                                presetId?: string | null | undefined;
                                shadows?: {
                                    angleDeg: number;
                                    blur: number;
                                    distance: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    spread?: number | undefined;
                                    strokes?: {
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        width: number;
                                        join?: "round" | "bevel" | "miter" | undefined;
                                    }[] | undefined;
                                }[] | undefined;
                                strokes?: {
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    width: number;
                                    join?: "round" | "bevel" | "miter" | undefined;
                                }[] | undefined;
                                textDecoration?: "none" | "line-through" | "underline" | undefined;
                                textTransform?: "none" | "lowercase" | "uppercase" | undefined;
                            } | undefined;
                            fontFamily?: string | undefined;
                            fontSize?: number | undefined;
                            fontWeight?: string | undefined;
                            styleRanges?: {
                                endOffset: number;
                                startOffset: number;
                                backgroundColor?: string | undefined;
                                color?: string | undefined;
                                decorOverride?: {
                                    background?: {
                                        paddingX: number;
                                        paddingY: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        shape: "none" | "rect" | "bubble" | "pill" | "ribbon" | "rounded-lines" | "slash" | "tape";
                                        backdropBlur?: number | undefined;
                                        border?: {
                                            color: string;
                                            width: number;
                                            style?: "solid" | "dashed" | undefined;
                                        } | undefined;
                                        borderRadius?: number | undefined;
                                        boxShadow?: string | undefined;
                                        skewDeg?: number | undefined;
                                        tailPosition?: "bottom-center" | "bottom-left" | "bottom-right" | undefined;
                                    } | null | undefined;
                                    effects?: ({
                                        intensity: number;
                                        radius: number;
                                        type: "bloom";
                                        color?: string | undefined;
                                        threshold?: number | undefined;
                                    } | {
                                        angleDeg: number;
                                        depth: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        type: "extrude3d";
                                        bevel?: number | undefined;
                                    } | {
                                        depth: number;
                                        highlight: string;
                                        lightAngleDeg: number;
                                        shadow: string;
                                        type: "bevel";
                                    } | {
                                        angleDeg: number;
                                        color: string;
                                        intensity: number;
                                        speed: number;
                                        type: "shimmer";
                                        width: number;
                                    } | {
                                        intensity: number;
                                        rgbSplitPx: number;
                                        speed: number;
                                        type: "glitch";
                                        scanlines?: boolean | undefined;
                                    } | {
                                        amplitude: number;
                                        kind: "arc" | "bulge" | "flag" | "wave";
                                        type: "warp";
                                        frequency?: number | undefined;
                                        speed?: number | undefined;
                                    } | {
                                        amount: number;
                                        kind: "grain" | "halftone" | "paper";
                                        type: "distress";
                                        seed?: number | undefined;
                                    })[] | undefined;
                                    fill?: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    } | undefined;
                                    innerShadows?: {
                                        angleDeg: number;
                                        blur: number;
                                        distance: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                    }[] | undefined;
                                    ornaments?: {
                                        graphic: {
                                            presetId: "ribbon" | "brush-card" | "burst" | "flame" | "keycap" | "leaf-cluster" | "no-entry" | "sparkles" | "tape-strip" | "tianzige";
                                            type: "preset";
                                            colors?: string[] | undefined;
                                            roughen?: number | undefined;
                                            seed?: number | undefined;
                                        } | {
                                            shapes: ({
                                                d: string;
                                                type: "path";
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeDasharray?: string | undefined;
                                                strokeLinecap?: "square" | "butt" | "round" | undefined;
                                                strokeLinejoin?: "round" | "bevel" | "miter" | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                height: number;
                                                type: "rect";
                                                width: number;
                                                x: number;
                                                y: number;
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                rx?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeDasharray?: string | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                cx: number;
                                                cy: number;
                                                r: number;
                                                type: "circle";
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                points: string;
                                                type: "polygon";
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                stroke: string;
                                                type: "line";
                                                x1: number;
                                                x2: number;
                                                y1: number;
                                                y2: number;
                                                opacity?: number | undefined;
                                                strokeDasharray?: string | undefined;
                                                strokeLinecap?: "square" | "butt" | "round" | undefined;
                                                strokeWidth?: number | undefined;
                                            })[];
                                            type: "inline";
                                            viewBox: [number, number, number, number];
                                        };
                                        layer: "behind" | "front";
                                        placement: {
                                            mode: "backdrop";
                                            cellAspect?: "square" | "fit" | "min-square" | undefined;
                                            fit?: "stretch" | "9-slice" | "tile-x" | undefined;
                                            minWidthEm?: number | undefined;
                                            offsetEm?: [number, number] | undefined;
                                            padEm?: [number, number, number, number] | undefined;
                                            skewDeg?: number | undefined;
                                        } | {
                                            mode: "anchor";
                                            sizeEm: number;
                                            targetPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                                            anchorBasis?: "bbox" | "contour" | undefined;
                                            offsetEm?: [number, number] | undefined;
                                            rotateDeg?: number | undefined;
                                            scaleX?: number | undefined;
                                            scaleY?: number | undefined;
                                        };
                                        scope: "block" | "line" | "word" | "char";
                                        animate?: {
                                            kind: "pop" | "flicker" | "sway" | "twinkle";
                                            intensity?: number | undefined;
                                            speed?: number | undefined;
                                        } | undefined;
                                        cycle?: {
                                            offsetYEm?: number[] | undefined;
                                            palette?: string[][] | undefined;
                                            rotateDeg?: number[] | undefined;
                                            scale?: number[] | undefined;
                                        } | undefined;
                                        layoutSpacing?: {
                                            minCharAdvanceEm?: number | undefined;
                                            minLetterSpacingEm?: number | undefined;
                                            minLineHeight?: number | undefined;
                                        } | undefined;
                                        opacity?: number | undefined;
                                    }[] | undefined;
                                    presetId?: string | null | undefined;
                                    shadows?: {
                                        angleDeg: number;
                                        blur: number;
                                        distance: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        spread?: number | undefined;
                                        strokes?: {
                                            paint: {
                                                color: string;
                                                type: "solid";
                                                opacity?: number | undefined;
                                            } | {
                                                kind: "linear" | "radial";
                                                stops: {
                                                    color: string;
                                                    offset: number;
                                                    opacity?: number | undefined;
                                                }[];
                                                type: "gradient";
                                                angleDeg?: number | undefined;
                                                scope?: "block" | "line" | "char" | undefined;
                                            } | {
                                                color: string;
                                                kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                                type: "pattern";
                                                angleDeg?: number | undefined;
                                                backgroundColor?: string | undefined;
                                                opacity?: number | undefined;
                                                scale?: number | undefined;
                                            } | {
                                                presetId: string;
                                                type: "texture";
                                                angleDeg?: number | undefined;
                                                blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                                scale?: number | undefined;
                                            };
                                            width: number;
                                            join?: "round" | "bevel" | "miter" | undefined;
                                        }[] | undefined;
                                    }[] | undefined;
                                    strokes?: {
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        width: number;
                                        join?: "round" | "bevel" | "miter" | undefined;
                                    }[] | undefined;
                                    textDecoration?: "none" | "line-through" | "underline" | undefined;
                                    textTransform?: "none" | "lowercase" | "uppercase" | undefined;
                                } | undefined;
                                fill?: {
                                    color: string;
                                    type: "solid";
                                    opacity?: number | undefined;
                                } | {
                                    kind: "linear" | "radial";
                                    stops: {
                                        color: string;
                                        offset: number;
                                        opacity?: number | undefined;
                                    }[];
                                    type: "gradient";
                                    angleDeg?: number | undefined;
                                    scope?: "block" | "line" | "char" | undefined;
                                } | {
                                    color: string;
                                    kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                    type: "pattern";
                                    angleDeg?: number | undefined;
                                    backgroundColor?: string | undefined;
                                    opacity?: number | undefined;
                                    scale?: number | undefined;
                                } | {
                                    presetId: string;
                                    type: "texture";
                                    angleDeg?: number | undefined;
                                    blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                    scale?: number | undefined;
                                } | undefined;
                                fontFamily?: string | undefined;
                                fontSizeScale?: number | undefined;
                                fontWeight?: string | undefined;
                                italic?: boolean | undefined;
                            }[] | undefined;
                        }, unknown, z.core.$ZodTypeInternals<{
                            default: string;
                            id: string;
                            type: "text";
                            color?: string | undefined;
                            decor?: {
                                background?: {
                                    paddingX: number;
                                    paddingY: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    shape: "none" | "rect" | "bubble" | "pill" | "ribbon" | "rounded-lines" | "slash" | "tape";
                                    backdropBlur?: number | undefined;
                                    border?: {
                                        color: string;
                                        width: number;
                                        style?: "solid" | "dashed" | undefined;
                                    } | undefined;
                                    borderRadius?: number | undefined;
                                    boxShadow?: string | undefined;
                                    skewDeg?: number | undefined;
                                    tailPosition?: "bottom-center" | "bottom-left" | "bottom-right" | undefined;
                                } | null | undefined;
                                effects?: ({
                                    intensity: number;
                                    radius: number;
                                    type: "bloom";
                                    color?: string | undefined;
                                    threshold?: number | undefined;
                                } | {
                                    angleDeg: number;
                                    depth: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    type: "extrude3d";
                                    bevel?: number | undefined;
                                } | {
                                    depth: number;
                                    highlight: string;
                                    lightAngleDeg: number;
                                    shadow: string;
                                    type: "bevel";
                                } | {
                                    angleDeg: number;
                                    color: string;
                                    intensity: number;
                                    speed: number;
                                    type: "shimmer";
                                    width: number;
                                } | {
                                    intensity: number;
                                    rgbSplitPx: number;
                                    speed: number;
                                    type: "glitch";
                                    scanlines?: boolean | undefined;
                                } | {
                                    amplitude: number;
                                    kind: "arc" | "bulge" | "flag" | "wave";
                                    type: "warp";
                                    frequency?: number | undefined;
                                    speed?: number | undefined;
                                } | {
                                    amount: number;
                                    kind: "grain" | "halftone" | "paper";
                                    type: "distress";
                                    seed?: number | undefined;
                                })[] | undefined;
                                fill?: {
                                    color: string;
                                    type: "solid";
                                    opacity?: number | undefined;
                                } | {
                                    kind: "linear" | "radial";
                                    stops: {
                                        color: string;
                                        offset: number;
                                        opacity?: number | undefined;
                                    }[];
                                    type: "gradient";
                                    angleDeg?: number | undefined;
                                    scope?: "block" | "line" | "char" | undefined;
                                } | {
                                    color: string;
                                    kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                    type: "pattern";
                                    angleDeg?: number | undefined;
                                    backgroundColor?: string | undefined;
                                    opacity?: number | undefined;
                                    scale?: number | undefined;
                                } | {
                                    presetId: string;
                                    type: "texture";
                                    angleDeg?: number | undefined;
                                    blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                    scale?: number | undefined;
                                } | undefined;
                                innerShadows?: {
                                    angleDeg: number;
                                    blur: number;
                                    distance: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                }[] | undefined;
                                ornaments?: {
                                    graphic: {
                                        presetId: "ribbon" | "brush-card" | "burst" | "flame" | "keycap" | "leaf-cluster" | "no-entry" | "sparkles" | "tape-strip" | "tianzige";
                                        type: "preset";
                                        colors?: string[] | undefined;
                                        roughen?: number | undefined;
                                        seed?: number | undefined;
                                    } | {
                                        shapes: ({
                                            d: string;
                                            type: "path";
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeDasharray?: string | undefined;
                                            strokeLinecap?: "square" | "butt" | "round" | undefined;
                                            strokeLinejoin?: "round" | "bevel" | "miter" | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            height: number;
                                            type: "rect";
                                            width: number;
                                            x: number;
                                            y: number;
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            rx?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeDasharray?: string | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            cx: number;
                                            cy: number;
                                            r: number;
                                            type: "circle";
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            points: string;
                                            type: "polygon";
                                            fill?: string | undefined;
                                            opacity?: number | undefined;
                                            stroke?: string | undefined;
                                            strokeWidth?: number | undefined;
                                        } | {
                                            stroke: string;
                                            type: "line";
                                            x1: number;
                                            x2: number;
                                            y1: number;
                                            y2: number;
                                            opacity?: number | undefined;
                                            strokeDasharray?: string | undefined;
                                            strokeLinecap?: "square" | "butt" | "round" | undefined;
                                            strokeWidth?: number | undefined;
                                        })[];
                                        type: "inline";
                                        viewBox: [number, number, number, number];
                                    };
                                    layer: "behind" | "front";
                                    placement: {
                                        mode: "backdrop";
                                        cellAspect?: "square" | "fit" | "min-square" | undefined;
                                        fit?: "stretch" | "9-slice" | "tile-x" | undefined;
                                        minWidthEm?: number | undefined;
                                        offsetEm?: [number, number] | undefined;
                                        padEm?: [number, number, number, number] | undefined;
                                        skewDeg?: number | undefined;
                                    } | {
                                        mode: "anchor";
                                        sizeEm: number;
                                        targetPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                                        anchorBasis?: "bbox" | "contour" | undefined;
                                        offsetEm?: [number, number] | undefined;
                                        rotateDeg?: number | undefined;
                                        scaleX?: number | undefined;
                                        scaleY?: number | undefined;
                                    };
                                    scope: "block" | "line" | "word" | "char";
                                    animate?: {
                                        kind: "pop" | "flicker" | "sway" | "twinkle";
                                        intensity?: number | undefined;
                                        speed?: number | undefined;
                                    } | undefined;
                                    cycle?: {
                                        offsetYEm?: number[] | undefined;
                                        palette?: string[][] | undefined;
                                        rotateDeg?: number[] | undefined;
                                        scale?: number[] | undefined;
                                    } | undefined;
                                    layoutSpacing?: {
                                        minCharAdvanceEm?: number | undefined;
                                        minLetterSpacingEm?: number | undefined;
                                        minLineHeight?: number | undefined;
                                    } | undefined;
                                    opacity?: number | undefined;
                                }[] | undefined;
                                presetId?: string | null | undefined;
                                shadows?: {
                                    angleDeg: number;
                                    blur: number;
                                    distance: number;
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    spread?: number | undefined;
                                    strokes?: {
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        width: number;
                                        join?: "round" | "bevel" | "miter" | undefined;
                                    }[] | undefined;
                                }[] | undefined;
                                strokes?: {
                                    paint: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    };
                                    width: number;
                                    join?: "round" | "bevel" | "miter" | undefined;
                                }[] | undefined;
                                textDecoration?: "none" | "line-through" | "underline" | undefined;
                                textTransform?: "none" | "lowercase" | "uppercase" | undefined;
                            } | undefined;
                            fontFamily?: string | undefined;
                            fontSize?: number | undefined;
                            fontWeight?: string | undefined;
                            styleRanges?: {
                                endOffset: number;
                                startOffset: number;
                                backgroundColor?: string | undefined;
                                color?: string | undefined;
                                decorOverride?: {
                                    background?: {
                                        paddingX: number;
                                        paddingY: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        shape: "none" | "rect" | "bubble" | "pill" | "ribbon" | "rounded-lines" | "slash" | "tape";
                                        backdropBlur?: number | undefined;
                                        border?: {
                                            color: string;
                                            width: number;
                                            style?: "solid" | "dashed" | undefined;
                                        } | undefined;
                                        borderRadius?: number | undefined;
                                        boxShadow?: string | undefined;
                                        skewDeg?: number | undefined;
                                        tailPosition?: "bottom-center" | "bottom-left" | "bottom-right" | undefined;
                                    } | null | undefined;
                                    effects?: ({
                                        intensity: number;
                                        radius: number;
                                        type: "bloom";
                                        color?: string | undefined;
                                        threshold?: number | undefined;
                                    } | {
                                        angleDeg: number;
                                        depth: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        type: "extrude3d";
                                        bevel?: number | undefined;
                                    } | {
                                        depth: number;
                                        highlight: string;
                                        lightAngleDeg: number;
                                        shadow: string;
                                        type: "bevel";
                                    } | {
                                        angleDeg: number;
                                        color: string;
                                        intensity: number;
                                        speed: number;
                                        type: "shimmer";
                                        width: number;
                                    } | {
                                        intensity: number;
                                        rgbSplitPx: number;
                                        speed: number;
                                        type: "glitch";
                                        scanlines?: boolean | undefined;
                                    } | {
                                        amplitude: number;
                                        kind: "arc" | "bulge" | "flag" | "wave";
                                        type: "warp";
                                        frequency?: number | undefined;
                                        speed?: number | undefined;
                                    } | {
                                        amount: number;
                                        kind: "grain" | "halftone" | "paper";
                                        type: "distress";
                                        seed?: number | undefined;
                                    })[] | undefined;
                                    fill?: {
                                        color: string;
                                        type: "solid";
                                        opacity?: number | undefined;
                                    } | {
                                        kind: "linear" | "radial";
                                        stops: {
                                            color: string;
                                            offset: number;
                                            opacity?: number | undefined;
                                        }[];
                                        type: "gradient";
                                        angleDeg?: number | undefined;
                                        scope?: "block" | "line" | "char" | undefined;
                                    } | {
                                        color: string;
                                        kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                        type: "pattern";
                                        angleDeg?: number | undefined;
                                        backgroundColor?: string | undefined;
                                        opacity?: number | undefined;
                                        scale?: number | undefined;
                                    } | {
                                        presetId: string;
                                        type: "texture";
                                        angleDeg?: number | undefined;
                                        blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                        scale?: number | undefined;
                                    } | undefined;
                                    innerShadows?: {
                                        angleDeg: number;
                                        blur: number;
                                        distance: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                    }[] | undefined;
                                    ornaments?: {
                                        graphic: {
                                            presetId: "ribbon" | "brush-card" | "burst" | "flame" | "keycap" | "leaf-cluster" | "no-entry" | "sparkles" | "tape-strip" | "tianzige";
                                            type: "preset";
                                            colors?: string[] | undefined;
                                            roughen?: number | undefined;
                                            seed?: number | undefined;
                                        } | {
                                            shapes: ({
                                                d: string;
                                                type: "path";
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeDasharray?: string | undefined;
                                                strokeLinecap?: "square" | "butt" | "round" | undefined;
                                                strokeLinejoin?: "round" | "bevel" | "miter" | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                height: number;
                                                type: "rect";
                                                width: number;
                                                x: number;
                                                y: number;
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                rx?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeDasharray?: string | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                cx: number;
                                                cy: number;
                                                r: number;
                                                type: "circle";
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                points: string;
                                                type: "polygon";
                                                fill?: string | undefined;
                                                opacity?: number | undefined;
                                                stroke?: string | undefined;
                                                strokeWidth?: number | undefined;
                                            } | {
                                                stroke: string;
                                                type: "line";
                                                x1: number;
                                                x2: number;
                                                y1: number;
                                                y2: number;
                                                opacity?: number | undefined;
                                                strokeDasharray?: string | undefined;
                                                strokeLinecap?: "square" | "butt" | "round" | undefined;
                                                strokeWidth?: number | undefined;
                                            })[];
                                            type: "inline";
                                            viewBox: [number, number, number, number];
                                        };
                                        layer: "behind" | "front";
                                        placement: {
                                            mode: "backdrop";
                                            cellAspect?: "square" | "fit" | "min-square" | undefined;
                                            fit?: "stretch" | "9-slice" | "tile-x" | undefined;
                                            minWidthEm?: number | undefined;
                                            offsetEm?: [number, number] | undefined;
                                            padEm?: [number, number, number, number] | undefined;
                                            skewDeg?: number | undefined;
                                        } | {
                                            mode: "anchor";
                                            sizeEm: number;
                                            targetPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                                            anchorBasis?: "bbox" | "contour" | undefined;
                                            offsetEm?: [number, number] | undefined;
                                            rotateDeg?: number | undefined;
                                            scaleX?: number | undefined;
                                            scaleY?: number | undefined;
                                        };
                                        scope: "block" | "line" | "word" | "char";
                                        animate?: {
                                            kind: "pop" | "flicker" | "sway" | "twinkle";
                                            intensity?: number | undefined;
                                            speed?: number | undefined;
                                        } | undefined;
                                        cycle?: {
                                            offsetYEm?: number[] | undefined;
                                            palette?: string[][] | undefined;
                                            rotateDeg?: number[] | undefined;
                                            scale?: number[] | undefined;
                                        } | undefined;
                                        layoutSpacing?: {
                                            minCharAdvanceEm?: number | undefined;
                                            minLetterSpacingEm?: number | undefined;
                                            minLineHeight?: number | undefined;
                                        } | undefined;
                                        opacity?: number | undefined;
                                    }[] | undefined;
                                    presetId?: string | null | undefined;
                                    shadows?: {
                                        angleDeg: number;
                                        blur: number;
                                        distance: number;
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        spread?: number | undefined;
                                        strokes?: {
                                            paint: {
                                                color: string;
                                                type: "solid";
                                                opacity?: number | undefined;
                                            } | {
                                                kind: "linear" | "radial";
                                                stops: {
                                                    color: string;
                                                    offset: number;
                                                    opacity?: number | undefined;
                                                }[];
                                                type: "gradient";
                                                angleDeg?: number | undefined;
                                                scope?: "block" | "line" | "char" | undefined;
                                            } | {
                                                color: string;
                                                kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                                type: "pattern";
                                                angleDeg?: number | undefined;
                                                backgroundColor?: string | undefined;
                                                opacity?: number | undefined;
                                                scale?: number | undefined;
                                            } | {
                                                presetId: string;
                                                type: "texture";
                                                angleDeg?: number | undefined;
                                                blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                                scale?: number | undefined;
                                            };
                                            width: number;
                                            join?: "round" | "bevel" | "miter" | undefined;
                                        }[] | undefined;
                                    }[] | undefined;
                                    strokes?: {
                                        paint: {
                                            color: string;
                                            type: "solid";
                                            opacity?: number | undefined;
                                        } | {
                                            kind: "linear" | "radial";
                                            stops: {
                                                color: string;
                                                offset: number;
                                                opacity?: number | undefined;
                                            }[];
                                            type: "gradient";
                                            angleDeg?: number | undefined;
                                            scope?: "block" | "line" | "char" | undefined;
                                        } | {
                                            color: string;
                                            kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                            type: "pattern";
                                            angleDeg?: number | undefined;
                                            backgroundColor?: string | undefined;
                                            opacity?: number | undefined;
                                            scale?: number | undefined;
                                        } | {
                                            presetId: string;
                                            type: "texture";
                                            angleDeg?: number | undefined;
                                            blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                            scale?: number | undefined;
                                        };
                                        width: number;
                                        join?: "round" | "bevel" | "miter" | undefined;
                                    }[] | undefined;
                                    textDecoration?: "none" | "line-through" | "underline" | undefined;
                                    textTransform?: "none" | "lowercase" | "uppercase" | undefined;
                                } | undefined;
                                fill?: {
                                    color: string;
                                    type: "solid";
                                    opacity?: number | undefined;
                                } | {
                                    kind: "linear" | "radial";
                                    stops: {
                                        color: string;
                                        offset: number;
                                        opacity?: number | undefined;
                                    }[];
                                    type: "gradient";
                                    angleDeg?: number | undefined;
                                    scope?: "block" | "line" | "char" | undefined;
                                } | {
                                    color: string;
                                    kind: "brushed" | "dots" | "gingham" | "grain" | "stripes";
                                    type: "pattern";
                                    angleDeg?: number | undefined;
                                    backgroundColor?: string | undefined;
                                    opacity?: number | undefined;
                                    scale?: number | undefined;
                                } | {
                                    presetId: string;
                                    type: "texture";
                                    angleDeg?: number | undefined;
                                    blend?: "normal" | "multiply" | "overlay" | "screen" | undefined;
                                    scale?: number | undefined;
                                } | undefined;
                                fontFamily?: string | undefined;
                                fontSizeScale?: number | undefined;
                                fontWeight?: string | undefined;
                                italic?: boolean | undefined;
                            }[] | undefined;
                        }, unknown>>>;
                        root: z.ZodType<import("./415848af2938797123f13662").TextTemplateNode<{
                            alignX?: "center" | "end" | "start" | undefined;
                            alignY?: "center" | "end" | "start" | undefined;
                            offsetX?: number | undefined;
                            offsetY?: number | undefined;
                            stretch?: "both" | "height" | "width" | undefined;
                        } | {
                            selfPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                            targetPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                            toNodeId: string;
                            offsetX?: number | undefined;
                            offsetY?: number | undefined;
                            matchSize?: "none" | "both" | "height" | "width" | undefined;
                        }>, unknown, z.core.$ZodTypeInternals<import("./415848af2938797123f13662").TextTemplateNode<{
                            alignX?: "center" | "end" | "start" | undefined;
                            alignY?: "center" | "end" | "start" | undefined;
                            offsetX?: number | undefined;
                            offsetY?: number | undefined;
                            stretch?: "both" | "height" | "width" | undefined;
                        } | {
                            selfPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                            targetPoint: "center" | "bottom-center" | "bottom-left" | "bottom-right" | "middle-left" | "middle-right" | "top-center" | "top-left" | "top-right";
                            toNodeId: string;
                            offsetX?: number | undefined;
                            offsetY?: number | undefined;
                            matchSize?: "none" | "both" | "height" | "width" | undefined;
                        }>, unknown>>;
                        templateId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    }, z.core.$strict>>>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodOptional<z.ZodString>;
                    fontFamily: z.ZodOptional<z.ZodString>;
                    fontSizeScale: z.ZodOptional<z.ZodNumber>;
                    fontStyle: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        italic: "italic";
                    }>>;
                    fontWeight: z.ZodOptional<z.ZodString>;
                    strokeColor: z.ZodOptional<z.ZodString>;
                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                    textDecoration: z.ZodOptional<z.ZodEnum<{
                        none: "none";
                        underline: "underline";
                    }>>;
                    textShadow: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>;
            }, z.core.$strip>>>;
            top: z.ZodOptional<z.ZodNumber>;
            width: z.ZodOptional<z.ZodNumber>;
        }, z.core.$loose>>;
        migrationBaseline: z.ZodOptional<z.ZodObject<{
            version: z.ZodLiteral<1>;
            requiresRebase: z.ZodOptional<z.ZodBoolean>;
            inputFingerprint: z.ZodString;
            wordCount: z.ZodNumber;
            assetIds: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>;
        suppressedTokenIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        translationAssetIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        name: z.ZodOptional<z.ZodString>;
        locked: z.ZodOptional<z.ZodBoolean>;
        generationScope: z.ZodOptional<z.ZodLiteral<"bound-items">>;
        height: z.ZodOptional<z.ZodNumber>;
        id: z.ZodString;
        languageCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        left: z.ZodOptional<z.ZodNumber>;
        sourceFilter: z.ZodOptional<z.ZodObject<{
            includeHiddenTracks: z.ZodOptional<z.ZodLiteral<true>>;
            includeMuted: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>;
        sourceTrackId: z.ZodCodec<z.ZodOptional<z.ZodNullable<z.ZodString>>, z.ZodNullable<z.ZodString>>;
        style: z.ZodOptional<z.ZodObject<{
            reveal: z.ZodOptional<z.ZodObject<{
                mode: z.ZodEnum<{
                    all: "all";
                    progressive: "progressive";
                }>;
                unit: z.ZodLiteral<"word">;
            }, z.core.$strict>>;
            template: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                path: z.ZodString;
                runtime: z.ZodEnum<{
                    html: "html";
                    remotion: "remotion";
                }>;
                properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
                capabilities: z.ZodOptional<z.ZodArray<z.ZodType<{
                    id: string;
                    type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
                    enabled?: boolean | undefined;
                    trackId?: string | null | undefined;
                    selection?: import("./1c5f9fb567aa871b48d2e581").ProcessingSelection;
                }, unknown, z.core.$ZodTypeInternals<{
                    id: string;
                    type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
                    enabled?: boolean | undefined;
                    trackId?: string | null | undefined;
                    selection?: import("./1c5f9fb567aa871b48d2e581").ProcessingSelection;
                }, unknown>>>>;
            }, z.core.$strip>>>;
            align: z.ZodOptional<z.ZodEnum<{
                center: "center";
                left: "left";
                right: "right";
            }>>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            backgroundOpacity: z.ZodOptional<z.ZodNumber>;
            backgroundRadius: z.ZodOptional<z.ZodNumber>;
            color: z.ZodOptional<z.ZodString>;
            decor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    join: z.ZodOptional<z.ZodEnum<{
                        round: "round";
                        bevel: "bevel";
                        miter: "miter";
                    }>>;
                    paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                        color: z.ZodString;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"solid">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        kind: z.ZodEnum<{
                            linear: "linear";
                            radial: "radial";
                        }>;
                        scope: z.ZodOptional<z.ZodEnum<{
                            block: "block";
                            line: "line";
                            char: "char";
                        }>>;
                        stops: z.ZodArray<z.ZodObject<{
                            color: z.ZodString;
                            offset: z.ZodNumber;
                            opacity: z.ZodOptional<z.ZodNumber>;
                        }, z.core.$strict>>;
                        type: z.ZodLiteral<"gradient">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        backgroundColor: z.ZodOptional<z.ZodString>;
                        color: z.ZodString;
                        kind: z.ZodEnum<{
                            brushed: "brushed";
                            dots: "dots";
                            gingham: "gingham";
                            grain: "grain";
                            stripes: "stripes";
                        }>;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        scale: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"pattern">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        blend: z.ZodOptional<z.ZodEnum<{
                            normal: "normal";
                            multiply: "multiply";
                            overlay: "overlay";
                            screen: "screen";
                        }>>;
                        presetId: z.ZodString;
                        scale: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"texture">;
                    }, z.core.$strict>], "type">;
                    width: z.ZodNumber;
                }, z.core.$strict>>>;
                shadows: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    angleDeg: z.ZodNumber;
                    blur: z.ZodNumber;
                    distance: z.ZodNumber;
                    paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                        color: z.ZodString;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"solid">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        kind: z.ZodEnum<{
                            linear: "linear";
                            radial: "radial";
                        }>;
                        scope: z.ZodOptional<z.ZodEnum<{
                            block: "block";
                            line: "line";
                            char: "char";
                        }>>;
                        stops: z.ZodArray<z.ZodObject<{
                            color: z.ZodString;
                            offset: z.ZodNumber;
                            opacity: z.ZodOptional<z.ZodNumber>;
                        }, z.core.$strict>>;
                        type: z.ZodLiteral<"gradient">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        backgroundColor: z.ZodOptional<z.ZodString>;
                        color: z.ZodString;
                        kind: z.ZodEnum<{
                            brushed: "brushed";
                            dots: "dots";
                            gingham: "gingham";
                            grain: "grain";
                            stripes: "stripes";
                        }>;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        scale: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"pattern">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        blend: z.ZodOptional<z.ZodEnum<{
                            normal: "normal";
                            multiply: "multiply";
                            overlay: "overlay";
                            screen: "screen";
                        }>>;
                        presetId: z.ZodString;
                        scale: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"texture">;
                    }, z.core.$strict>], "type">;
                    spread: z.ZodOptional<z.ZodNumber>;
                    strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        join: z.ZodOptional<z.ZodEnum<{
                            round: "round";
                            bevel: "bevel";
                            miter: "miter";
                        }>>;
                        paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                            color: z.ZodString;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"solid">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            kind: z.ZodEnum<{
                                linear: "linear";
                                radial: "radial";
                            }>;
                            scope: z.ZodOptional<z.ZodEnum<{
                                block: "block";
                                line: "line";
                                char: "char";
                            }>>;
                            stops: z.ZodArray<z.ZodObject<{
                                color: z.ZodString;
                                offset: z.ZodNumber;
                                opacity: z.ZodOptional<z.ZodNumber>;
                            }, z.core.$strict>>;
                            type: z.ZodLiteral<"gradient">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            backgroundColor: z.ZodOptional<z.ZodString>;
                            color: z.ZodString;
                            kind: z.ZodEnum<{
                                brushed: "brushed";
                                dots: "dots";
                                gingham: "gingham";
                                grain: "grain";
                                stripes: "stripes";
                            }>;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"pattern">;
                        }, z.core.$strict>, z.ZodObject<{
                            angleDeg: z.ZodOptional<z.ZodNumber>;
                            blend: z.ZodOptional<z.ZodEnum<{
                                normal: "normal";
                                multiply: "multiply";
                                overlay: "overlay";
                                screen: "screen";
                            }>>;
                            presetId: z.ZodString;
                            scale: z.ZodOptional<z.ZodNumber>;
                            type: z.ZodLiteral<"texture">;
                        }, z.core.$strict>], "type">;
                        width: z.ZodNumber;
                    }, z.core.$strict>>>;
                }, z.core.$strict>>>;
            }, z.core.$strict>>>;
            decorationSlot: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>>;
            direction: z.ZodOptional<z.ZodEnum<{
                auto: "auto";
                ltr: "ltr";
                rtl: "rtl";
            }>>;
            displayMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                single: "single";
                stacked: "stacked";
            }>>>;
            fontFallbacks: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            fontFamily: z.ZodOptional<z.ZodString>;
            fontSize: z.ZodOptional<z.ZodNumber>;
            fontStyle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                italic: z.ZodOptional<z.ZodBoolean>;
                variant: z.ZodOptional<z.ZodString>;
                weight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
            }, z.core.$strip>]>>;
            fontWeight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
            highlightColors: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
            highlightUnit: z.ZodOptional<z.ZodEnum<{
                off: "off";
                line: "line";
                word: "word";
            }>>;
            letterSpacing: z.ZodOptional<z.ZodNumber>;
            lineHeight: z.ZodOptional<z.ZodNumber>;
            maxCharactersPerLine: z.ZodNullable<z.ZodOptional<z.ZodNumber>>;
            maxLines: z.ZodOptional<z.ZodNumber>;
            normalBackground: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    none: "none";
                    fade: "fade";
                    bounce: "bounce";
                    slide: "slide";
                }>>>;
                borderRadius: z.ZodOptional<z.ZodNumber>;
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                paddingX: z.ZodOptional<z.ZodNumber>;
                paddingY: z.ZodOptional<z.ZodNumber>;
                radius: z.ZodOptional<z.ZodNumber>;
                shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            opacity: z.ZodOptional<z.ZodNumber>;
            rotation: z.ZodOptional<z.ZodNumber>;
            padding: z.ZodOptional<z.ZodNumber>;
            pacing: z.ZodOptional<z.ZodEnum<{
                auto: "auto";
                word: "word";
                phrase: "phrase";
            }>>;
            punctuationMode: z.ZodOptional<z.ZodEnum<{
                all: "all";
                none: "none";
                default: "default";
            }>>;
            chineseScript: z.ZodOptional<z.ZodEnum<{
                original: "original";
                simplified: "simplified";
                traditional: "traditional";
            }>>;
            shadowStrength: z.ZodOptional<z.ZodNumber>;
            stackedActiveOnTop: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            stackedGap: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            stackedLineTiltDeg: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                active: z.ZodNumber;
                normal: z.ZodNumber;
            }, z.core.$strip>>>;
            strokeColor: z.ZodOptional<z.ZodString>;
            strokeOpacity: z.ZodOptional<z.ZodNumber>;
            strokeWidth: z.ZodOptional<z.ZodNumber>;
            textShadow: z.ZodOptional<z.ZodString>;
            textTransform: z.ZodOptional<z.ZodEnum<{
                none: "none";
                uppercase: "uppercase";
            }>>;
            verticalAlign: z.ZodOptional<z.ZodEnum<{
                center: "center";
                "flex-end": "flex-end";
                "flex-start": "flex-start";
            }>>;
            wordGlow: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>>;
            wordsPerPage: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            writingMode: z.ZodOptional<z.ZodEnum<{
                "horizontal-tb": "horizontal-tb";
                "vertical-lr": "vertical-lr";
                "vertical-rl": "vertical-rl";
            }>>;
            token: z.ZodOptional<z.ZodObject<{
                animation: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.ZodUnknown, z.ZodObject<{
                    enter: z.ZodOptional<z.ZodObject<{
                        durationMs: z.ZodNumber;
                        easing: z.ZodOptional<z.ZodString>;
                        keyframes: z.ZodArray<z.ZodObject<{
                            clipPath: z.ZodOptional<z.ZodString>;
                            offset: z.ZodNumber;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            transform: z.ZodOptional<z.ZodObject<{
                                rotate: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                translateX: z.ZodOptional<z.ZodString>;
                                translateY: z.ZodOptional<z.ZodString>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>;
                    exit: z.ZodOptional<z.ZodObject<{
                        durationMs: z.ZodNumber;
                        easing: z.ZodOptional<z.ZodString>;
                        keyframes: z.ZodArray<z.ZodObject<{
                            clipPath: z.ZodOptional<z.ZodString>;
                            offset: z.ZodNumber;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            transform: z.ZodOptional<z.ZodObject<{
                                rotate: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                translateX: z.ZodOptional<z.ZodString>;
                                translateY: z.ZodOptional<z.ZodString>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>>>;
            }, z.core.$loose>>;
            activeToken: z.ZodOptional<z.ZodObject<{
                animation: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.ZodUnknown, z.ZodObject<{
                    enter: z.ZodOptional<z.ZodObject<{
                        durationMs: z.ZodNumber;
                        easing: z.ZodOptional<z.ZodString>;
                        keyframes: z.ZodArray<z.ZodObject<{
                            clipPath: z.ZodOptional<z.ZodString>;
                            offset: z.ZodNumber;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            transform: z.ZodOptional<z.ZodObject<{
                                rotate: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                translateX: z.ZodOptional<z.ZodString>;
                                translateY: z.ZodOptional<z.ZodString>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>;
                    exit: z.ZodOptional<z.ZodObject<{
                        durationMs: z.ZodNumber;
                        easing: z.ZodOptional<z.ZodString>;
                        keyframes: z.ZodArray<z.ZodObject<{
                            clipPath: z.ZodOptional<z.ZodString>;
                            offset: z.ZodNumber;
                            opacity: z.ZodOptional<z.ZodNumber>;
                            transform: z.ZodOptional<z.ZodObject<{
                                rotate: z.ZodOptional<z.ZodNumber>;
                                scale: z.ZodOptional<z.ZodNumber>;
                                translateX: z.ZodOptional<z.ZodString>;
                                translateY: z.ZodOptional<z.ZodString>;
                            }, z.core.$strict>>;
                        }, z.core.$strict>>;
                    }, z.core.$strict>>;
                }, z.core.$strict>>>>;
                color: z.ZodOptional<z.ZodString>;
                background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        none: "none";
                        fade: "fade";
                        bounce: "bounce";
                        slide: "slide";
                    }>>>;
                    borderRadius: z.ZodOptional<z.ZodNumber>;
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    paddingX: z.ZodOptional<z.ZodNumber>;
                    paddingY: z.ZodOptional<z.ZodNumber>;
                    radius: z.ZodOptional<z.ZodNumber>;
                    shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>>>;
            }, z.core.$loose>>;
            stackedActiveStyle: z.ZodOptional<z.ZodObject<{
                background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    animation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        none: "none";
                        fade: "fade";
                        bounce: "bounce";
                        slide: "slide";
                    }>>>;
                    borderRadius: z.ZodOptional<z.ZodNumber>;
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    paddingX: z.ZodOptional<z.ZodNumber>;
                    paddingY: z.ZodOptional<z.ZodNumber>;
                    radius: z.ZodOptional<z.ZodNumber>;
                    shadow: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                }, z.core.$strip>>>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$loose>>;
            preset: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>;
        top: z.ZodOptional<z.ZodNumber>;
        visible: z.ZodOptional<z.ZodBoolean>;
        width: z.ZodOptional<z.ZodNumber>;
    }, z.core.$loose>>>;
    captionTracksPath: z.ZodOptional<z.ZodString>;
    height: z.ZodNumber;
    id: z.ZodString;
    left: z.ZodNumber;
    preset: z.ZodOptional<z.ZodString>;
    punctuationMode: z.ZodEnum<{
        all: "all";
        none: "none";
        default: "default";
    }>;
    chineseScript: z.ZodOptional<z.ZodEnum<{
        original: "original";
        simplified: "simplified";
        traditional: "traditional";
    }>>;
    rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    top: z.ZodNumber;
    type: z.ZodLiteral<"captions">;
    width: z.ZodNumber;
}, z.core.$strip>;
export declare const gifItemSchema: z.ZodObject<{
    assetId: z.ZodString;
    sourceIn: z.ZodNumber;
    trackId: z.ZodString;
    type: z.ZodLiteral<"gif">;
    crop: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        top: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        right: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        bottom: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        left: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    keepAspectRatio: z.ZodBoolean;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    stabilization: z.ZodOptional<z.ZodObject<{
        cropPolicy: z.ZodDefault<z.ZodEnum<{
            transparent: "transparent";
            auto: "auto";
        }>>;
        enabled: z.ZodBoolean;
        smoothingDurationSeconds: z.ZodDefault<z.ZodNumber>;
        strength: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strict>>;
    appearance: z.ZodOptional<z.ZodObject<{
        beauty: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            settings: z.ZodObject<{
                mode: z.ZodEnum<{
                    individual: "individual";
                    unified: "unified";
                }>;
                groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
                global: z.ZodRecord<z.ZodString, z.ZodNumber>;
                people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
                skinTone: z.ZodObject<{
                    id: z.ZodNullable<z.ZodString>;
                    temperature: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>;
                makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                    selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                        id: z.ZodString;
                        amount: z.ZodNumber;
                    }, z.core.$strict>>;
                    disabledParts: z.ZodArray<z.ZodString>;
                }, z.core.$strict>>;
                preset: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                manual: z.ZodObject<{
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                    protectFeatures: z.ZodBoolean;
                    strokes: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        personId: z.ZodString;
                        space: z.ZodDefault<z.ZodEnum<{
                            source: "source";
                            "face-uv": "face-uv";
                        }>>;
                        tool: z.ZodEnum<{
                            smooth: "smooth";
                            liquify: "liquify";
                            blemish: "blemish";
                        }>;
                        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                        size: z.ZodNumber;
                        strength: z.ZodNumber;
                        erase: z.ZodBoolean;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                bodyRegions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    tool: z.ZodEnum<{
                        scale: "scale";
                        stretch: "stretch";
                        slim: "slim";
                    }>;
                    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    rotation: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
        body: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            settings: z.ZodObject<{
                mode: z.ZodEnum<{
                    individual: "individual";
                    unified: "unified";
                }>;
                groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
                global: z.ZodRecord<z.ZodString, z.ZodNumber>;
                people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
                skinTone: z.ZodObject<{
                    id: z.ZodNullable<z.ZodString>;
                    temperature: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>;
                makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                    selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                        id: z.ZodString;
                        amount: z.ZodNumber;
                    }, z.core.$strict>>;
                    disabledParts: z.ZodArray<z.ZodString>;
                }, z.core.$strict>>;
                preset: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                manual: z.ZodObject<{
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                    protectFeatures: z.ZodBoolean;
                    strokes: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        personId: z.ZodString;
                        space: z.ZodDefault<z.ZodEnum<{
                            source: "source";
                            "face-uv": "face-uv";
                        }>>;
                        tool: z.ZodEnum<{
                            smooth: "smooth";
                            liquify: "liquify";
                            blemish: "blemish";
                        }>;
                        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                        size: z.ZodNumber;
                        strength: z.ZodNumber;
                        erase: z.ZodBoolean;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                bodyRegions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    tool: z.ZodEnum<{
                        scale: "scale";
                        stretch: "stretch";
                        slim: "slim";
                    }>;
                    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    rotation: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    speed: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        mode: z.ZodLiteral<"constant">;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        mode: z.ZodLiteral<"curve">;
        interpolation: z.ZodEnum<{
            linear: "linear";
            smooth: "smooth";
        }>;
        points: z.ZodArray<z.ZodObject<{
            sourceTimestamp: z.ZodNumber;
            rate: z.ZodNumber;
        }, z.core.$strict>>;
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    }, z.core.$strict>], "mode">>;
    playbackRate: z.ZodOptional<z.ZodNever>;
    speedCurve: z.ZodOptional<z.ZodNever>;
}, z.core.$strip>;
export declare const imageItemSchema: z.ZodObject<{
    assetId: z.ZodString;
    trackId: z.ZodString;
    type: z.ZodLiteral<"image">;
    crop: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        top: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        right: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        bottom: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        left: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    keepAspectRatio: z.ZodBoolean;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    appearance: z.ZodOptional<z.ZodObject<{
        beauty: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            settings: z.ZodObject<{
                mode: z.ZodEnum<{
                    individual: "individual";
                    unified: "unified";
                }>;
                groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
                global: z.ZodRecord<z.ZodString, z.ZodNumber>;
                people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
                skinTone: z.ZodObject<{
                    id: z.ZodNullable<z.ZodString>;
                    temperature: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>;
                makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                    selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                        id: z.ZodString;
                        amount: z.ZodNumber;
                    }, z.core.$strict>>;
                    disabledParts: z.ZodArray<z.ZodString>;
                }, z.core.$strict>>;
                preset: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                manual: z.ZodObject<{
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                    protectFeatures: z.ZodBoolean;
                    strokes: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        personId: z.ZodString;
                        space: z.ZodDefault<z.ZodEnum<{
                            source: "source";
                            "face-uv": "face-uv";
                        }>>;
                        tool: z.ZodEnum<{
                            smooth: "smooth";
                            liquify: "liquify";
                            blemish: "blemish";
                        }>;
                        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                        size: z.ZodNumber;
                        strength: z.ZodNumber;
                        erase: z.ZodBoolean;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                bodyRegions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    tool: z.ZodEnum<{
                        scale: "scale";
                        stretch: "stretch";
                        slim: "slim";
                    }>;
                    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    rotation: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
        body: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            settings: z.ZodObject<{
                mode: z.ZodEnum<{
                    individual: "individual";
                    unified: "unified";
                }>;
                groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
                global: z.ZodRecord<z.ZodString, z.ZodNumber>;
                people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
                skinTone: z.ZodObject<{
                    id: z.ZodNullable<z.ZodString>;
                    temperature: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>;
                makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                    selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                        id: z.ZodString;
                        amount: z.ZodNumber;
                    }, z.core.$strict>>;
                    disabledParts: z.ZodArray<z.ZodString>;
                }, z.core.$strict>>;
                preset: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                manual: z.ZodObject<{
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                    protectFeatures: z.ZodBoolean;
                    strokes: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        personId: z.ZodString;
                        space: z.ZodDefault<z.ZodEnum<{
                            source: "source";
                            "face-uv": "face-uv";
                        }>>;
                        tool: z.ZodEnum<{
                            smooth: "smooth";
                            liquify: "liquify";
                            blemish: "blemish";
                        }>;
                        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                        size: z.ZodNumber;
                        strength: z.ZodNumber;
                        erase: z.ZodBoolean;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                bodyRegions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    tool: z.ZodEnum<{
                        scale: "scale";
                        stretch: "stretch";
                        slim: "slim";
                    }>;
                    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    rotation: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strip>;
export declare const motionGraphicItemSchema: z.ZodObject<{
    assetId: z.ZodString;
    attributeOverrides: z.ZodNullable<z.ZodObject<{
        sourceVersion: z.ZodString;
        targets: z.ZodRecord<z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            style: z.ZodOptional<z.ZodObject<{
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodOptional<z.ZodString>;
                fill: z.ZodOptional<z.ZodString>;
                fontFamily: z.ZodOptional<z.ZodString>;
                fontSize: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
                fontWeight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
                letterSpacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
                lineHeight: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
                opacity: z.ZodOptional<z.ZodNumber>;
                stroke: z.ZodOptional<z.ZodString>;
                strokeWidth: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
                textAlign: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            transform: z.ZodOptional<z.ZodObject<{
                rotate: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                translate: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
            }, z.core.$strip>>;
            camera: z.ZodOptional<z.ZodObject<{
                position: z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    z: z.ZodNumber;
                }, z.core.$strip>;
                target: z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    z: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
            objectTransform: z.ZodOptional<z.ZodObject<{
                position: z.ZodOptional<z.ZodObject<{
                    x: z.ZodOptional<z.ZodNumber>;
                    y: z.ZodOptional<z.ZodNumber>;
                    z: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                rotation: z.ZodOptional<z.ZodObject<{
                    x: z.ZodOptional<z.ZodNumber>;
                    y: z.ZodOptional<z.ZodNumber>;
                    z: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                scale: z.ZodOptional<z.ZodObject<{
                    x: z.ZodOptional<z.ZodNumber>;
                    y: z.ZodOptional<z.ZodNumber>;
                    z: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    playbackRate: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    propertyOverrides: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
    trackId: z.ZodString;
    type: z.ZodLiteral<"motion-graphic">;
    crop: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        top: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        right: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        bottom: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        left: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    keepAspectRatio: z.ZodBoolean;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    capabilities: z.ZodOptional<z.ZodType<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown, z.core.$ZodTypeInternals<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown>>>;
}, z.core.$strip>;
export declare const solidItemSchema: z.ZodObject<{
    color: z.ZodString;
    keepAspectRatio: z.ZodBoolean;
    type: z.ZodLiteral<"solid">;
    trackId: z.ZodString;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
}, z.core.$strip>;
export declare const svgItemSchema: z.ZodObject<{
    assetId: z.ZodString;
    trackId: z.ZodString;
    type: z.ZodLiteral<"svg">;
    crop: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        top: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        right: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        bottom: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        left: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    keepAspectRatio: z.ZodBoolean;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
}, z.core.$strip>;
export declare const textItemSchema: z.ZodObject<{
    align: z.ZodEnum<{
        center: "center";
        left: "left";
        right: "right";
    }>;
    background: z.ZodNullable<z.ZodObject<{
        borderRadius: z.ZodNumber;
        color: z.ZodString;
        horizontalPadding: z.ZodNumber;
    }, z.core.$strip>>;
    color: z.ZodString;
    decor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        background: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            backdropBlur: z.ZodOptional<z.ZodNumber>;
            border: z.ZodOptional<z.ZodObject<{
                color: z.ZodString;
                style: z.ZodOptional<z.ZodEnum<{
                    solid: "solid";
                    dashed: "dashed";
                }>>;
                width: z.ZodNumber;
            }, z.core.$strict>>;
            borderRadius: z.ZodOptional<z.ZodNumber>;
            boxShadow: z.ZodOptional<z.ZodString>;
            paddingX: z.ZodNumber;
            paddingY: z.ZodNumber;
            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">;
            shape: z.ZodEnum<{
                none: "none";
                rect: "rect";
                bubble: "bubble";
                pill: "pill";
                ribbon: "ribbon";
                "rounded-lines": "rounded-lines";
                slash: "slash";
                tape: "tape";
            }>;
            skewDeg: z.ZodOptional<z.ZodNumber>;
            tailPosition: z.ZodOptional<z.ZodEnum<{
                "bottom-center": "bottom-center";
                "bottom-left": "bottom-left";
                "bottom-right": "bottom-right";
            }>>;
        }, z.core.$strict>>>;
        effects: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            color: z.ZodOptional<z.ZodString>;
            intensity: z.ZodNumber;
            radius: z.ZodNumber;
            threshold: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"bloom">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodNumber;
            bevel: z.ZodOptional<z.ZodNumber>;
            depth: z.ZodNumber;
            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">;
            type: z.ZodLiteral<"extrude3d">;
        }, z.core.$strict>, z.ZodObject<{
            depth: z.ZodNumber;
            highlight: z.ZodString;
            lightAngleDeg: z.ZodNumber;
            shadow: z.ZodString;
            type: z.ZodLiteral<"bevel">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodNumber;
            color: z.ZodString;
            intensity: z.ZodNumber;
            speed: z.ZodNumber;
            type: z.ZodLiteral<"shimmer">;
            width: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            intensity: z.ZodNumber;
            rgbSplitPx: z.ZodNumber;
            scanlines: z.ZodOptional<z.ZodBoolean>;
            speed: z.ZodNumber;
            type: z.ZodLiteral<"glitch">;
        }, z.core.$strict>, z.ZodObject<{
            amplitude: z.ZodNumber;
            frequency: z.ZodOptional<z.ZodNumber>;
            kind: z.ZodEnum<{
                arc: "arc";
                bulge: "bulge";
                flag: "flag";
                wave: "wave";
            }>;
            speed: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"warp">;
        }, z.core.$strict>, z.ZodObject<{
            amount: z.ZodNumber;
            kind: z.ZodEnum<{
                grain: "grain";
                halftone: "halftone";
                paper: "paper";
            }>;
            seed: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"distress">;
        }, z.core.$strict>], "type">>>;
        fill: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            color: z.ZodString;
            opacity: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"solid">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodOptional<z.ZodNumber>;
            kind: z.ZodEnum<{
                linear: "linear";
                radial: "radial";
            }>;
            scope: z.ZodOptional<z.ZodEnum<{
                block: "block";
                line: "line";
                char: "char";
            }>>;
            stops: z.ZodArray<z.ZodObject<{
                color: z.ZodString;
                offset: z.ZodNumber;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            type: z.ZodLiteral<"gradient">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            color: z.ZodString;
            kind: z.ZodEnum<{
                brushed: "brushed";
                dots: "dots";
                gingham: "gingham";
                grain: "grain";
                stripes: "stripes";
            }>;
            opacity: z.ZodOptional<z.ZodNumber>;
            scale: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"pattern">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodOptional<z.ZodNumber>;
            blend: z.ZodOptional<z.ZodEnum<{
                normal: "normal";
                multiply: "multiply";
                overlay: "overlay";
                screen: "screen";
            }>>;
            presetId: z.ZodString;
            scale: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"texture">;
        }, z.core.$strict>], "type">>;
        innerShadows: z.ZodOptional<z.ZodArray<z.ZodObject<{
            angleDeg: z.ZodNumber;
            blur: z.ZodNumber;
            distance: z.ZodNumber;
            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">;
        }, z.core.$strict>>>;
        ornaments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            animate: z.ZodOptional<z.ZodObject<{
                intensity: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    pop: "pop";
                    flicker: "flicker";
                    sway: "sway";
                    twinkle: "twinkle";
                }>;
                speed: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            cycle: z.ZodOptional<z.ZodObject<{
                offsetYEm: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                palette: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodString>>>;
                rotateDeg: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                scale: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            }, z.core.$strict>>;
            graphic: z.ZodDiscriminatedUnion<[z.ZodObject<{
                colors: z.ZodOptional<z.ZodArray<z.ZodString>>;
                presetId: z.ZodEnum<{
                    ribbon: "ribbon";
                    "brush-card": "brush-card";
                    burst: "burst";
                    flame: "flame";
                    keycap: "keycap";
                    "leaf-cluster": "leaf-cluster";
                    "no-entry": "no-entry";
                    sparkles: "sparkles";
                    "tape-strip": "tape-strip";
                    tianzige: "tianzige";
                }>;
                roughen: z.ZodOptional<z.ZodNumber>;
                seed: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"preset">;
            }, z.core.$strict>, z.ZodObject<{
                shapes: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                    d: z.ZodString;
                    fill: z.ZodOptional<z.ZodString>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    stroke: z.ZodOptional<z.ZodString>;
                    strokeDasharray: z.ZodOptional<z.ZodString>;
                    strokeLinecap: z.ZodOptional<z.ZodEnum<{
                        square: "square";
                        butt: "butt";
                        round: "round";
                    }>>;
                    strokeLinejoin: z.ZodOptional<z.ZodEnum<{
                        round: "round";
                        bevel: "bevel";
                        miter: "miter";
                    }>>;
                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"path">;
                }, z.core.$strict>, z.ZodObject<{
                    fill: z.ZodOptional<z.ZodString>;
                    height: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    rx: z.ZodOptional<z.ZodNumber>;
                    stroke: z.ZodOptional<z.ZodString>;
                    strokeDasharray: z.ZodOptional<z.ZodString>;
                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"rect">;
                    width: z.ZodNumber;
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                }, z.core.$strict>, z.ZodObject<{
                    cx: z.ZodNumber;
                    cy: z.ZodNumber;
                    fill: z.ZodOptional<z.ZodString>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    r: z.ZodNumber;
                    stroke: z.ZodOptional<z.ZodString>;
                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"circle">;
                }, z.core.$strict>, z.ZodObject<{
                    fill: z.ZodOptional<z.ZodString>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    points: z.ZodString;
                    stroke: z.ZodOptional<z.ZodString>;
                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"polygon">;
                }, z.core.$strict>, z.ZodObject<{
                    opacity: z.ZodOptional<z.ZodNumber>;
                    stroke: z.ZodString;
                    strokeDasharray: z.ZodOptional<z.ZodString>;
                    strokeLinecap: z.ZodOptional<z.ZodEnum<{
                        square: "square";
                        butt: "butt";
                        round: "round";
                    }>>;
                    strokeWidth: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"line">;
                    x1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y1: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>], "type">>;
                type: z.ZodLiteral<"inline">;
                viewBox: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
            }, z.core.$strict>], "type">;
            layer: z.ZodEnum<{
                behind: "behind";
                front: "front";
            }>;
            layoutSpacing: z.ZodOptional<z.ZodObject<{
                minCharAdvanceEm: z.ZodOptional<z.ZodNumber>;
                minLetterSpacingEm: z.ZodOptional<z.ZodNumber>;
                minLineHeight: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            opacity: z.ZodOptional<z.ZodNumber>;
            placement: z.ZodDiscriminatedUnion<[z.ZodObject<{
                cellAspect: z.ZodOptional<z.ZodEnum<{
                    square: "square";
                    fit: "fit";
                    "min-square": "min-square";
                }>>;
                fit: z.ZodOptional<z.ZodEnum<{
                    stretch: "stretch";
                    "9-slice": "9-slice";
                    "tile-x": "tile-x";
                }>>;
                minWidthEm: z.ZodOptional<z.ZodNumber>;
                mode: z.ZodLiteral<"backdrop">;
                offsetEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                padEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                skewDeg: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>, z.ZodObject<{
                anchorBasis: z.ZodOptional<z.ZodEnum<{
                    bbox: "bbox";
                    contour: "contour";
                }>>;
                mode: z.ZodLiteral<"anchor">;
                offsetEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                rotateDeg: z.ZodOptional<z.ZodNumber>;
                scaleX: z.ZodOptional<z.ZodNumber>;
                scaleY: z.ZodOptional<z.ZodNumber>;
                sizeEm: z.ZodNumber;
                targetPoint: z.ZodEnum<{
                    center: "center";
                    "bottom-center": "bottom-center";
                    "bottom-left": "bottom-left";
                    "bottom-right": "bottom-right";
                    "middle-left": "middle-left";
                    "middle-right": "middle-right";
                    "top-center": "top-center";
                    "top-left": "top-left";
                    "top-right": "top-right";
                }>;
            }, z.core.$strict>], "mode">;
            scope: z.ZodEnum<{
                block: "block";
                line: "line";
                word: "word";
                char: "char";
            }>;
        }, z.core.$strict>>>;
        presetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        shadows: z.ZodOptional<z.ZodArray<z.ZodObject<{
            angleDeg: z.ZodNumber;
            blur: z.ZodNumber;
            distance: z.ZodNumber;
            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">;
            spread: z.ZodOptional<z.ZodNumber>;
            strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                join: z.ZodOptional<z.ZodEnum<{
                    round: "round";
                    bevel: "bevel";
                    miter: "miter";
                }>>;
                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"solid">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        linear: "linear";
                        radial: "radial";
                    }>;
                    scope: z.ZodOptional<z.ZodEnum<{
                        block: "block";
                        line: "line";
                        char: "char";
                    }>>;
                    stops: z.ZodArray<z.ZodObject<{
                        color: z.ZodString;
                        offset: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                    type: z.ZodLiteral<"gradient">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodString;
                    kind: z.ZodEnum<{
                        brushed: "brushed";
                        dots: "dots";
                        gingham: "gingham";
                        grain: "grain";
                        stripes: "stripes";
                    }>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"pattern">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    blend: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        multiply: "multiply";
                        overlay: "overlay";
                        screen: "screen";
                    }>>;
                    presetId: z.ZodString;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"texture">;
                }, z.core.$strict>], "type">;
                width: z.ZodNumber;
            }, z.core.$strict>>>;
        }, z.core.$strict>>>;
        strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            join: z.ZodOptional<z.ZodEnum<{
                round: "round";
                bevel: "bevel";
                miter: "miter";
            }>>;
            paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">;
            width: z.ZodNumber;
        }, z.core.$strict>>>;
        textDecoration: z.ZodOptional<z.ZodEnum<{
            none: "none";
            "line-through": "line-through";
            underline: "underline";
        }>>;
        textTransform: z.ZodOptional<z.ZodEnum<{
            none: "none";
            lowercase: "lowercase";
            uppercase: "uppercase";
        }>>;
    }, z.core.$strict>>>;
    direction: z.ZodEnum<{
        ltr: "ltr";
        rtl: "rtl";
    }>;
    fontFamily: z.ZodString;
    fontSize: z.ZodNumber;
    fontStyle: z.ZodObject<{
        variant: z.ZodString;
        weight: z.ZodString;
    }, z.core.$strip>;
    letterSpacing: z.ZodNumber;
    lineHeight: z.ZodNumber;
    motion: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        in: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodObject<{
                blinkHz: z.ZodOptional<z.ZodNumber>;
                char: z.ZodOptional<z.ZodString>;
                color: z.ZodOptional<z.ZodString>;
                enabled: z.ZodBoolean;
            }, z.core.$strict>>;
            delaySec: z.ZodOptional<z.ZodNumber>;
            durationSec: z.ZodNumber;
            easing: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                name: z.ZodEnum<{
                    linear: "linear";
                    backOut: "backOut";
                    bounceOut: "bounceOut";
                    cubicOut: "cubicOut";
                    easeInOut: "easeInOut";
                    easeOut: "easeOut";
                    expoOut: "expoOut";
                }>;
                type: z.ZodLiteral<"preset">;
            }, z.core.$strict>, z.ZodObject<{
                points: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
                type: z.ZodLiteral<"cubicBezier">;
            }, z.core.$strict>, z.ZodObject<{
                damping: z.ZodNumber;
                mass: z.ZodOptional<z.ZodNumber>;
                stiffness: z.ZodNumber;
                type: z.ZodLiteral<"spring">;
            }, z.core.$strict>], "type">>;
            keyframes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                blurPx: z.ZodOptional<z.ZodNumber>;
                clipInset: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                glowIntensity: z.ZodOptional<z.ZodNumber>;
                letterSpacingDelta: z.ZodOptional<z.ZodNumber>;
                offset: z.ZodNumber;
                opacity: z.ZodOptional<z.ZodNumber>;
                rotateDeg: z.ZodOptional<z.ZodNumber>;
                scaleX: z.ZodOptional<z.ZodNumber>;
                scaleY: z.ZodOptional<z.ZodNumber>;
                skewXDeg: z.ZodOptional<z.ZodNumber>;
                strokeDrawProgress: z.ZodOptional<z.ZodNumber>;
                tx: z.ZodOptional<z.ZodNumber>;
                ty: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>>;
            presetId: z.ZodOptional<z.ZodString>;
            revealMode: z.ZodOptional<z.ZodEnum<{
                all: "all";
                typewriter: "typewriter";
            }>>;
            stagger: z.ZodOptional<z.ZodObject<{
                order: z.ZodOptional<z.ZodEnum<{
                    reverse: "reverse";
                    center: "center";
                    forward: "forward";
                    random: "random";
                }>>;
                stepSec: z.ZodNumber;
                unit: z.ZodEnum<{
                    block: "block";
                    line: "line";
                    word: "word";
                    char: "char";
                }>;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
        loop: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            easing: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                name: z.ZodEnum<{
                    linear: "linear";
                    backOut: "backOut";
                    bounceOut: "bounceOut";
                    cubicOut: "cubicOut";
                    easeInOut: "easeInOut";
                    easeOut: "easeOut";
                    expoOut: "expoOut";
                }>;
                type: z.ZodLiteral<"preset">;
            }, z.core.$strict>, z.ZodObject<{
                points: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
                type: z.ZodLiteral<"cubicBezier">;
            }, z.core.$strict>, z.ZodObject<{
                damping: z.ZodNumber;
                mass: z.ZodOptional<z.ZodNumber>;
                stiffness: z.ZodNumber;
                type: z.ZodLiteral<"spring">;
            }, z.core.$strict>], "type">>;
            delaySec: z.ZodOptional<z.ZodNumber>;
            durationSec: z.ZodNumber;
            keyframes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                blurPx: z.ZodOptional<z.ZodNumber>;
                clipInset: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                glowIntensity: z.ZodOptional<z.ZodNumber>;
                letterSpacingDelta: z.ZodOptional<z.ZodNumber>;
                offset: z.ZodNumber;
                opacity: z.ZodOptional<z.ZodNumber>;
                rotateDeg: z.ZodOptional<z.ZodNumber>;
                scaleX: z.ZodOptional<z.ZodNumber>;
                scaleY: z.ZodOptional<z.ZodNumber>;
                skewXDeg: z.ZodOptional<z.ZodNumber>;
                strokeDrawProgress: z.ZodOptional<z.ZodNumber>;
                tx: z.ZodOptional<z.ZodNumber>;
                ty: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>>;
            presetId: z.ZodOptional<z.ZodString>;
            stagger: z.ZodOptional<z.ZodObject<{
                order: z.ZodOptional<z.ZodEnum<{
                    reverse: "reverse";
                    center: "center";
                    forward: "forward";
                    random: "random";
                }>>;
                stepSec: z.ZodNumber;
                unit: z.ZodEnum<{
                    block: "block";
                    line: "line";
                    word: "word";
                    char: "char";
                }>;
            }, z.core.$strict>>;
            periodSec: z.ZodNumber;
        }, z.core.$strict>>>;
        out: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            cursor: z.ZodOptional<z.ZodObject<{
                blinkHz: z.ZodOptional<z.ZodNumber>;
                char: z.ZodOptional<z.ZodString>;
                color: z.ZodOptional<z.ZodString>;
                enabled: z.ZodBoolean;
            }, z.core.$strict>>;
            delaySec: z.ZodOptional<z.ZodNumber>;
            durationSec: z.ZodNumber;
            easing: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                name: z.ZodEnum<{
                    linear: "linear";
                    backOut: "backOut";
                    bounceOut: "bounceOut";
                    cubicOut: "cubicOut";
                    easeInOut: "easeInOut";
                    easeOut: "easeOut";
                    expoOut: "expoOut";
                }>;
                type: z.ZodLiteral<"preset">;
            }, z.core.$strict>, z.ZodObject<{
                points: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
                type: z.ZodLiteral<"cubicBezier">;
            }, z.core.$strict>, z.ZodObject<{
                damping: z.ZodNumber;
                mass: z.ZodOptional<z.ZodNumber>;
                stiffness: z.ZodNumber;
                type: z.ZodLiteral<"spring">;
            }, z.core.$strict>], "type">>;
            keyframes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                blurPx: z.ZodOptional<z.ZodNumber>;
                clipInset: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                glowIntensity: z.ZodOptional<z.ZodNumber>;
                letterSpacingDelta: z.ZodOptional<z.ZodNumber>;
                offset: z.ZodNumber;
                opacity: z.ZodOptional<z.ZodNumber>;
                rotateDeg: z.ZodOptional<z.ZodNumber>;
                scaleX: z.ZodOptional<z.ZodNumber>;
                scaleY: z.ZodOptional<z.ZodNumber>;
                skewXDeg: z.ZodOptional<z.ZodNumber>;
                strokeDrawProgress: z.ZodOptional<z.ZodNumber>;
                tx: z.ZodOptional<z.ZodNumber>;
                ty: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>>;
            presetId: z.ZodOptional<z.ZodString>;
            revealMode: z.ZodOptional<z.ZodEnum<{
                all: "all";
                typewriter: "typewriter";
            }>>;
            stagger: z.ZodOptional<z.ZodObject<{
                order: z.ZodOptional<z.ZodEnum<{
                    reverse: "reverse";
                    center: "center";
                    forward: "forward";
                    random: "random";
                }>>;
                stepSec: z.ZodNumber;
                unit: z.ZodEnum<{
                    block: "block";
                    line: "line";
                    word: "word";
                    char: "char";
                }>;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>>;
    resizeOnEdit: z.ZodBoolean;
    strokeColor: z.ZodString;
    strokeWidth: z.ZodNumber;
    styleRanges: z.ZodOptional<z.ZodArray<z.ZodObject<{
        backgroundColor: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        decorOverride: z.ZodOptional<z.ZodObject<{
            background: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
                backdropBlur: z.ZodOptional<z.ZodNumber>;
                border: z.ZodOptional<z.ZodObject<{
                    color: z.ZodString;
                    style: z.ZodOptional<z.ZodEnum<{
                        solid: "solid";
                        dashed: "dashed";
                    }>>;
                    width: z.ZodNumber;
                }, z.core.$strict>>;
                borderRadius: z.ZodOptional<z.ZodNumber>;
                boxShadow: z.ZodOptional<z.ZodString>;
                paddingX: z.ZodNumber;
                paddingY: z.ZodNumber;
                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"solid">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        linear: "linear";
                        radial: "radial";
                    }>;
                    scope: z.ZodOptional<z.ZodEnum<{
                        block: "block";
                        line: "line";
                        char: "char";
                    }>>;
                    stops: z.ZodArray<z.ZodObject<{
                        color: z.ZodString;
                        offset: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                    type: z.ZodLiteral<"gradient">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodString;
                    kind: z.ZodEnum<{
                        brushed: "brushed";
                        dots: "dots";
                        gingham: "gingham";
                        grain: "grain";
                        stripes: "stripes";
                    }>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"pattern">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    blend: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        multiply: "multiply";
                        overlay: "overlay";
                        screen: "screen";
                    }>>;
                    presetId: z.ZodString;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"texture">;
                }, z.core.$strict>], "type">;
                shape: z.ZodEnum<{
                    none: "none";
                    rect: "rect";
                    bubble: "bubble";
                    pill: "pill";
                    ribbon: "ribbon";
                    "rounded-lines": "rounded-lines";
                    slash: "slash";
                    tape: "tape";
                }>;
                skewDeg: z.ZodOptional<z.ZodNumber>;
                tailPosition: z.ZodOptional<z.ZodEnum<{
                    "bottom-center": "bottom-center";
                    "bottom-left": "bottom-left";
                    "bottom-right": "bottom-right";
                }>>;
            }, z.core.$strict>>>>;
            effects: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodOptional<z.ZodString>;
                intensity: z.ZodNumber;
                radius: z.ZodNumber;
                threshold: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"bloom">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodNumber;
                bevel: z.ZodOptional<z.ZodNumber>;
                depth: z.ZodNumber;
                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"solid">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        linear: "linear";
                        radial: "radial";
                    }>;
                    scope: z.ZodOptional<z.ZodEnum<{
                        block: "block";
                        line: "line";
                        char: "char";
                    }>>;
                    stops: z.ZodArray<z.ZodObject<{
                        color: z.ZodString;
                        offset: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                    type: z.ZodLiteral<"gradient">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodString;
                    kind: z.ZodEnum<{
                        brushed: "brushed";
                        dots: "dots";
                        gingham: "gingham";
                        grain: "grain";
                        stripes: "stripes";
                    }>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"pattern">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    blend: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        multiply: "multiply";
                        overlay: "overlay";
                        screen: "screen";
                    }>>;
                    presetId: z.ZodString;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"texture">;
                }, z.core.$strict>], "type">;
                type: z.ZodLiteral<"extrude3d">;
            }, z.core.$strict>, z.ZodObject<{
                depth: z.ZodNumber;
                highlight: z.ZodString;
                lightAngleDeg: z.ZodNumber;
                shadow: z.ZodString;
                type: z.ZodLiteral<"bevel">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodNumber;
                color: z.ZodString;
                intensity: z.ZodNumber;
                speed: z.ZodNumber;
                type: z.ZodLiteral<"shimmer">;
                width: z.ZodNumber;
            }, z.core.$strict>, z.ZodObject<{
                intensity: z.ZodNumber;
                rgbSplitPx: z.ZodNumber;
                scanlines: z.ZodOptional<z.ZodBoolean>;
                speed: z.ZodNumber;
                type: z.ZodLiteral<"glitch">;
            }, z.core.$strict>, z.ZodObject<{
                amplitude: z.ZodNumber;
                frequency: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    arc: "arc";
                    bulge: "bulge";
                    flag: "flag";
                    wave: "wave";
                }>;
                speed: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"warp">;
            }, z.core.$strict>, z.ZodObject<{
                amount: z.ZodNumber;
                kind: z.ZodEnum<{
                    grain: "grain";
                    halftone: "halftone";
                    paper: "paper";
                }>;
                seed: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"distress">;
            }, z.core.$strict>], "type">>>>;
            fill: z.ZodOptional<z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                color: z.ZodString;
                opacity: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"solid">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                kind: z.ZodEnum<{
                    linear: "linear";
                    radial: "radial";
                }>;
                scope: z.ZodOptional<z.ZodEnum<{
                    block: "block";
                    line: "line";
                    char: "char";
                }>>;
                stops: z.ZodArray<z.ZodObject<{
                    color: z.ZodString;
                    offset: z.ZodNumber;
                    opacity: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                type: z.ZodLiteral<"gradient">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                color: z.ZodString;
                kind: z.ZodEnum<{
                    brushed: "brushed";
                    dots: "dots";
                    gingham: "gingham";
                    grain: "grain";
                    stripes: "stripes";
                }>;
                opacity: z.ZodOptional<z.ZodNumber>;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"pattern">;
            }, z.core.$strict>, z.ZodObject<{
                angleDeg: z.ZodOptional<z.ZodNumber>;
                blend: z.ZodOptional<z.ZodEnum<{
                    normal: "normal";
                    multiply: "multiply";
                    overlay: "overlay";
                    screen: "screen";
                }>>;
                presetId: z.ZodString;
                scale: z.ZodOptional<z.ZodNumber>;
                type: z.ZodLiteral<"texture">;
            }, z.core.$strict>], "type">>>;
            innerShadows: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
                angleDeg: z.ZodNumber;
                blur: z.ZodNumber;
                distance: z.ZodNumber;
                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"solid">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        linear: "linear";
                        radial: "radial";
                    }>;
                    scope: z.ZodOptional<z.ZodEnum<{
                        block: "block";
                        line: "line";
                        char: "char";
                    }>>;
                    stops: z.ZodArray<z.ZodObject<{
                        color: z.ZodString;
                        offset: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                    type: z.ZodLiteral<"gradient">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodString;
                    kind: z.ZodEnum<{
                        brushed: "brushed";
                        dots: "dots";
                        gingham: "gingham";
                        grain: "grain";
                        stripes: "stripes";
                    }>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"pattern">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    blend: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        multiply: "multiply";
                        overlay: "overlay";
                        screen: "screen";
                    }>>;
                    presetId: z.ZodString;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"texture">;
                }, z.core.$strict>], "type">;
            }, z.core.$strict>>>>;
            ornaments: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
                animate: z.ZodOptional<z.ZodObject<{
                    intensity: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        pop: "pop";
                        flicker: "flicker";
                        sway: "sway";
                        twinkle: "twinkle";
                    }>;
                    speed: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                cycle: z.ZodOptional<z.ZodObject<{
                    offsetYEm: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    palette: z.ZodOptional<z.ZodArray<z.ZodArray<z.ZodString>>>;
                    rotateDeg: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                    scale: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                }, z.core.$strict>>;
                graphic: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    colors: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    presetId: z.ZodEnum<{
                        ribbon: "ribbon";
                        "brush-card": "brush-card";
                        burst: "burst";
                        flame: "flame";
                        keycap: "keycap";
                        "leaf-cluster": "leaf-cluster";
                        "no-entry": "no-entry";
                        sparkles: "sparkles";
                        "tape-strip": "tape-strip";
                        tianzige: "tianzige";
                    }>;
                    roughen: z.ZodOptional<z.ZodNumber>;
                    seed: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"preset">;
                }, z.core.$strict>, z.ZodObject<{
                    shapes: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                        d: z.ZodString;
                        fill: z.ZodOptional<z.ZodString>;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        stroke: z.ZodOptional<z.ZodString>;
                        strokeDasharray: z.ZodOptional<z.ZodString>;
                        strokeLinecap: z.ZodOptional<z.ZodEnum<{
                            square: "square";
                            butt: "butt";
                            round: "round";
                        }>>;
                        strokeLinejoin: z.ZodOptional<z.ZodEnum<{
                            round: "round";
                            bevel: "bevel";
                            miter: "miter";
                        }>>;
                        strokeWidth: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"path">;
                    }, z.core.$strict>, z.ZodObject<{
                        fill: z.ZodOptional<z.ZodString>;
                        height: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        rx: z.ZodOptional<z.ZodNumber>;
                        stroke: z.ZodOptional<z.ZodString>;
                        strokeDasharray: z.ZodOptional<z.ZodString>;
                        strokeWidth: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"rect">;
                        width: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        cx: z.ZodNumber;
                        cy: z.ZodNumber;
                        fill: z.ZodOptional<z.ZodString>;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        r: z.ZodNumber;
                        stroke: z.ZodOptional<z.ZodString>;
                        strokeWidth: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"circle">;
                    }, z.core.$strict>, z.ZodObject<{
                        fill: z.ZodOptional<z.ZodString>;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        points: z.ZodString;
                        stroke: z.ZodOptional<z.ZodString>;
                        strokeWidth: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"polygon">;
                    }, z.core.$strict>, z.ZodObject<{
                        opacity: z.ZodOptional<z.ZodNumber>;
                        stroke: z.ZodString;
                        strokeDasharray: z.ZodOptional<z.ZodString>;
                        strokeLinecap: z.ZodOptional<z.ZodEnum<{
                            square: "square";
                            butt: "butt";
                            round: "round";
                        }>>;
                        strokeWidth: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"line">;
                        x1: z.ZodNumber;
                        x2: z.ZodNumber;
                        y1: z.ZodNumber;
                        y2: z.ZodNumber;
                    }, z.core.$strict>], "type">>;
                    type: z.ZodLiteral<"inline">;
                    viewBox: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
                }, z.core.$strict>], "type">;
                layer: z.ZodEnum<{
                    behind: "behind";
                    front: "front";
                }>;
                layoutSpacing: z.ZodOptional<z.ZodObject<{
                    minCharAdvanceEm: z.ZodOptional<z.ZodNumber>;
                    minLetterSpacingEm: z.ZodOptional<z.ZodNumber>;
                    minLineHeight: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>>;
                opacity: z.ZodOptional<z.ZodNumber>;
                placement: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    cellAspect: z.ZodOptional<z.ZodEnum<{
                        square: "square";
                        fit: "fit";
                        "min-square": "min-square";
                    }>>;
                    fit: z.ZodOptional<z.ZodEnum<{
                        stretch: "stretch";
                        "9-slice": "9-slice";
                        "tile-x": "tile-x";
                    }>>;
                    minWidthEm: z.ZodOptional<z.ZodNumber>;
                    mode: z.ZodLiteral<"backdrop">;
                    offsetEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                    padEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber, z.ZodNumber], null>>;
                    skewDeg: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strict>, z.ZodObject<{
                    anchorBasis: z.ZodOptional<z.ZodEnum<{
                        bbox: "bbox";
                        contour: "contour";
                    }>>;
                    mode: z.ZodLiteral<"anchor">;
                    offsetEm: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                    rotateDeg: z.ZodOptional<z.ZodNumber>;
                    scaleX: z.ZodOptional<z.ZodNumber>;
                    scaleY: z.ZodOptional<z.ZodNumber>;
                    sizeEm: z.ZodNumber;
                    targetPoint: z.ZodEnum<{
                        center: "center";
                        "bottom-center": "bottom-center";
                        "bottom-left": "bottom-left";
                        "bottom-right": "bottom-right";
                        "middle-left": "middle-left";
                        "middle-right": "middle-right";
                        "top-center": "top-center";
                        "top-left": "top-left";
                        "top-right": "top-right";
                    }>;
                }, z.core.$strict>], "mode">;
                scope: z.ZodEnum<{
                    block: "block";
                    line: "line";
                    word: "word";
                    char: "char";
                }>;
            }, z.core.$strict>>>>;
            presetId: z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
            shadows: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
                angleDeg: z.ZodNumber;
                blur: z.ZodNumber;
                distance: z.ZodNumber;
                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"solid">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        linear: "linear";
                        radial: "radial";
                    }>;
                    scope: z.ZodOptional<z.ZodEnum<{
                        block: "block";
                        line: "line";
                        char: "char";
                    }>>;
                    stops: z.ZodArray<z.ZodObject<{
                        color: z.ZodString;
                        offset: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                    type: z.ZodLiteral<"gradient">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodString;
                    kind: z.ZodEnum<{
                        brushed: "brushed";
                        dots: "dots";
                        gingham: "gingham";
                        grain: "grain";
                        stripes: "stripes";
                    }>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"pattern">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    blend: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        multiply: "multiply";
                        overlay: "overlay";
                        screen: "screen";
                    }>>;
                    presetId: z.ZodString;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"texture">;
                }, z.core.$strict>], "type">;
                spread: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    join: z.ZodOptional<z.ZodEnum<{
                        round: "round";
                        bevel: "bevel";
                        miter: "miter";
                    }>>;
                    paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                        color: z.ZodString;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"solid">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        kind: z.ZodEnum<{
                            linear: "linear";
                            radial: "radial";
                        }>;
                        scope: z.ZodOptional<z.ZodEnum<{
                            block: "block";
                            line: "line";
                            char: "char";
                        }>>;
                        stops: z.ZodArray<z.ZodObject<{
                            color: z.ZodString;
                            offset: z.ZodNumber;
                            opacity: z.ZodOptional<z.ZodNumber>;
                        }, z.core.$strict>>;
                        type: z.ZodLiteral<"gradient">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        backgroundColor: z.ZodOptional<z.ZodString>;
                        color: z.ZodString;
                        kind: z.ZodEnum<{
                            brushed: "brushed";
                            dots: "dots";
                            gingham: "gingham";
                            grain: "grain";
                            stripes: "stripes";
                        }>;
                        opacity: z.ZodOptional<z.ZodNumber>;
                        scale: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"pattern">;
                    }, z.core.$strict>, z.ZodObject<{
                        angleDeg: z.ZodOptional<z.ZodNumber>;
                        blend: z.ZodOptional<z.ZodEnum<{
                            normal: "normal";
                            multiply: "multiply";
                            overlay: "overlay";
                            screen: "screen";
                        }>>;
                        presetId: z.ZodString;
                        scale: z.ZodOptional<z.ZodNumber>;
                        type: z.ZodLiteral<"texture">;
                    }, z.core.$strict>], "type">;
                    width: z.ZodNumber;
                }, z.core.$strict>>>;
            }, z.core.$strict>>>>;
            strokes: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodObject<{
                join: z.ZodOptional<z.ZodEnum<{
                    round: "round";
                    bevel: "bevel";
                    miter: "miter";
                }>>;
                paint: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    color: z.ZodString;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"solid">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    kind: z.ZodEnum<{
                        linear: "linear";
                        radial: "radial";
                    }>;
                    scope: z.ZodOptional<z.ZodEnum<{
                        block: "block";
                        line: "line";
                        char: "char";
                    }>>;
                    stops: z.ZodArray<z.ZodObject<{
                        color: z.ZodString;
                        offset: z.ZodNumber;
                        opacity: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strict>>;
                    type: z.ZodLiteral<"gradient">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    color: z.ZodString;
                    kind: z.ZodEnum<{
                        brushed: "brushed";
                        dots: "dots";
                        gingham: "gingham";
                        grain: "grain";
                        stripes: "stripes";
                    }>;
                    opacity: z.ZodOptional<z.ZodNumber>;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"pattern">;
                }, z.core.$strict>, z.ZodObject<{
                    angleDeg: z.ZodOptional<z.ZodNumber>;
                    blend: z.ZodOptional<z.ZodEnum<{
                        normal: "normal";
                        multiply: "multiply";
                        overlay: "overlay";
                        screen: "screen";
                    }>>;
                    presetId: z.ZodString;
                    scale: z.ZodOptional<z.ZodNumber>;
                    type: z.ZodLiteral<"texture">;
                }, z.core.$strict>], "type">;
                width: z.ZodNumber;
            }, z.core.$strict>>>>;
            textDecoration: z.ZodOptional<z.ZodOptional<z.ZodEnum<{
                none: "none";
                "line-through": "line-through";
                underline: "underline";
            }>>>;
            textTransform: z.ZodOptional<z.ZodOptional<z.ZodEnum<{
                none: "none";
                lowercase: "lowercase";
                uppercase: "uppercase";
            }>>>;
        }, z.core.$strict>>;
        endOffset: z.ZodNumber;
        fill: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            color: z.ZodString;
            opacity: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"solid">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodOptional<z.ZodNumber>;
            kind: z.ZodEnum<{
                linear: "linear";
                radial: "radial";
            }>;
            scope: z.ZodOptional<z.ZodEnum<{
                block: "block";
                line: "line";
                char: "char";
            }>>;
            stops: z.ZodArray<z.ZodObject<{
                color: z.ZodString;
                offset: z.ZodNumber;
                opacity: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strict>>;
            type: z.ZodLiteral<"gradient">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodOptional<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            color: z.ZodString;
            kind: z.ZodEnum<{
                brushed: "brushed";
                dots: "dots";
                gingham: "gingham";
                grain: "grain";
                stripes: "stripes";
            }>;
            opacity: z.ZodOptional<z.ZodNumber>;
            scale: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"pattern">;
        }, z.core.$strict>, z.ZodObject<{
            angleDeg: z.ZodOptional<z.ZodNumber>;
            blend: z.ZodOptional<z.ZodEnum<{
                normal: "normal";
                multiply: "multiply";
                overlay: "overlay";
                screen: "screen";
            }>>;
            presetId: z.ZodString;
            scale: z.ZodOptional<z.ZodNumber>;
            type: z.ZodLiteral<"texture">;
        }, z.core.$strict>], "type">>;
        fontFamily: z.ZodOptional<z.ZodString>;
        fontSizeScale: z.ZodOptional<z.ZodNumber>;
        fontWeight: z.ZodOptional<z.ZodString>;
        italic: z.ZodOptional<z.ZodBoolean>;
        startOffset: z.ZodNumber;
    }, z.core.$strict>>>;
    template: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        templateId: z.ZodString;
        propertyOverrides: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    }, z.core.$strict>>>;
    text: z.ZodString;
    type: z.ZodLiteral<"text">;
    trackId: z.ZodString;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
}, z.core.$strip>;
export declare const videoItemSchema: z.ZodObject<{
    assetId: z.ZodString;
    sourceIn: z.ZodNumber;
    trackId: z.ZodString;
    type: z.ZodLiteral<"video">;
    crop: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        top: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        right: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        bottom: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        left: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    keepAspectRatio: z.ZodBoolean;
    clipColor: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    colorGrade: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        filmLook: z.ZodOptional<z.ZodObject<{
            bleachBypass: z.ZodOptional<z.ZodNumber>;
            colorBlend: z.ZodOptional<z.ZodNumber>;
            coreLook: z.ZodOptional<z.ZodCustom<"cinematic" | "neutral", "cinematic" | "neutral">>;
            creativeEnabled: z.ZodOptional<z.ZodBoolean>;
            damageDustCount: z.ZodOptional<z.ZodNumber>;
            damageDustDiameter: z.ZodOptional<z.ZodNumber>;
            damageEnabled: z.ZodOptional<z.ZodBoolean>;
            damageScratchCount: z.ZodOptional<z.ZodNumber>;
            damageScratchDarkening: z.ZodOptional<z.ZodNumber>;
            damageScratchLightening: z.ZodOptional<z.ZodNumber>;
            damageScratchWidth: z.ZodOptional<z.ZodNumber>;
            damageSeed: z.ZodOptional<z.ZodNumber>;
            effectsBlend: z.ZodOptional<z.ZodNumber>;
            fade: z.ZodOptional<z.ZodNumber>;
            fadeRolloff: z.ZodOptional<z.ZodNumber>;
            filmEffectsEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateCurvature: z.ZodOptional<z.ZodNumber>;
            filmGateCurvatureEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGateEnabled: z.ZodOptional<z.ZodBoolean>;
            filmGatePadding: z.ZodOptional<z.ZodNumber>;
            filmGateRatio: z.ZodOptional<z.ZodNumber>;
            filmGateSoftness: z.ZodOptional<z.ZodNumber>;
            filmLookBlend: z.ZodOptional<z.ZodNumber>;
            flickerDown: z.ZodOptional<z.ZodNumber>;
            flickerEnabled: z.ZodOptional<z.ZodBoolean>;
            flickerFrames: z.ZodOptional<z.ZodNumber>;
            flickerSeed: z.ZodOptional<z.ZodNumber>;
            flickerUp: z.ZodOptional<z.ZodNumber>;
            grainAmount: z.ZodOptional<z.ZodNumber>;
            grainApplyToBlack: z.ZodOptional<z.ZodBoolean>;
            grainEnabled: z.ZodOptional<z.ZodBoolean>;
            grainImageDefocus: z.ZodOptional<z.ZodNumber>;
            grainSaturation: z.ZodOptional<z.ZodNumber>;
            grainSize: z.ZodOptional<z.ZodNumber>;
            grainSoftness: z.ZodOptional<z.ZodNumber>;
            richness: z.ZodOptional<z.ZodNumber>;
            skinBias: z.ZodOptional<z.ZodNumber>;
            splitAmount: z.ZodOptional<z.ZodNumber>;
            splitEnabled: z.ZodOptional<z.ZodBoolean>;
            splitHue: z.ZodOptional<z.ZodNumber>;
            splitMode: z.ZodOptional<z.ZodCustom<"strong" | "natural", "strong" | "natural">>;
            splitPivot: z.ZodOptional<z.ZodNumber>;
            subtractiveSat: z.ZodOptional<z.ZodNumber>;
            vignetteAmount: z.ZodOptional<z.ZodNumber>;
            vignetteEnabled: z.ZodOptional<z.ZodBoolean>;
            vignetteSize: z.ZodOptional<z.ZodNumber>;
            vignetteSoftness: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strict>>;
        corrections: z.ZodArray<z.ZodObject<{
            saturation: z.ZodOptional<z.ZodNumber>;
            temperature: z.ZodOptional<z.ZodNumber>;
            exposure: z.ZodOptional<z.ZodNumber>;
            basicEnabled: z.ZodOptional<z.ZodBoolean>;
            blueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            brightness: z.ZodOptional<z.ZodNumber>;
            clarity: z.ZodOptional<z.ZodNumber>;
            colorWarper: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                mode: z.ZodEnum<{
                    grid: "grid";
                    chroma: "chroma";
                }>;
                hueSat: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma1: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                chromaLuma2: z.ZodOptional<z.ZodObject<{
                    columns: z.ZodNumber;
                    rows: z.ZodNumber;
                    points: z.ZodArray<z.ZodObject<{
                        index: z.ZodNumber;
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                        pinned: z.ZodBoolean;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                axisAngle: z.ZodOptional<z.ZodNumber>;
                strokes: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    mode: z.ZodEnum<{
                        normal: "normal";
                        point: "point";
                    }>;
                    from: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    to: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    chromaRange: z.ZodNumber;
                    exposure: z.ZodNumber;
                }, z.core.$strip>>>;
                pins: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    x: z.ZodNumber;
                    y: z.ZodNumber;
                    chromaRange: z.ZodNumber;
                }, z.core.$strip>>>;
                tonalLow: z.ZodOptional<z.ZodNumber>;
                tonalHigh: z.ZodOptional<z.ZodNumber>;
                tonalPivot: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>>;
            colorWarperEnabled: z.ZodOptional<z.ZodBoolean>;
            contrast: z.ZodOptional<z.ZodNumber>;
            contrastPivot: z.ZodOptional<z.ZodNumber>;
            curvesEnabled: z.ZodOptional<z.ZodBoolean>;
            gain_b: z.ZodOptional<z.ZodNumber>;
            gain_g: z.ZodOptional<z.ZodNumber>;
            gain_r: z.ZodOptional<z.ZodNumber>;
            gain_y: z.ZodOptional<z.ZodNumber>;
            gamma_b: z.ZodOptional<z.ZodNumber>;
            gamma_g: z.ZodOptional<z.ZodNumber>;
            gamma_r: z.ZodOptional<z.ZodNumber>;
            gamma_y: z.ZodOptional<z.ZodNumber>;
            greenCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            highClip: z.ZodOptional<z.ZodNumber>;
            highlights: z.ZodOptional<z.ZodNumber>;
            highSoft: z.ZodOptional<z.ZodNumber>;
            hslEnabled: z.ZodOptional<z.ZodBoolean>;
            hslHueAqua: z.ZodOptional<z.ZodNumber>;
            hslHueBlue: z.ZodOptional<z.ZodNumber>;
            hslHueGreen: z.ZodOptional<z.ZodNumber>;
            hslHueMagenta: z.ZodOptional<z.ZodNumber>;
            hslHueOrange: z.ZodOptional<z.ZodNumber>;
            hslHuePurple: z.ZodOptional<z.ZodNumber>;
            hslHueRed: z.ZodOptional<z.ZodNumber>;
            hslHueYellow: z.ZodOptional<z.ZodNumber>;
            hslLuminanceAqua: z.ZodOptional<z.ZodNumber>;
            hslLuminanceBlue: z.ZodOptional<z.ZodNumber>;
            hslLuminanceGreen: z.ZodOptional<z.ZodNumber>;
            hslLuminanceMagenta: z.ZodOptional<z.ZodNumber>;
            hslLuminanceOrange: z.ZodOptional<z.ZodNumber>;
            hslLuminancePurple: z.ZodOptional<z.ZodNumber>;
            hslLuminanceRed: z.ZodOptional<z.ZodNumber>;
            hslLuminanceYellow: z.ZodOptional<z.ZodNumber>;
            hslSaturationAqua: z.ZodOptional<z.ZodNumber>;
            hslSaturationBlue: z.ZodOptional<z.ZodNumber>;
            hslSaturationGreen: z.ZodOptional<z.ZodNumber>;
            hslSaturationMagenta: z.ZodOptional<z.ZodNumber>;
            hslSaturationOrange: z.ZodOptional<z.ZodNumber>;
            hslSaturationPurple: z.ZodOptional<z.ZodNumber>;
            hslSaturationRed: z.ZodOptional<z.ZodNumber>;
            hslSaturationYellow: z.ZodOptional<z.ZodNumber>;
            hueVsHueCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsLuminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            hueVsSaturationCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lift_b: z.ZodOptional<z.ZodNumber>;
            lift_g: z.ZodOptional<z.ZodNumber>;
            lift_r: z.ZodOptional<z.ZodNumber>;
            lift_y: z.ZodOptional<z.ZodNumber>;
            logHighlight_b: z.ZodOptional<z.ZodNumber>;
            logHighlight_g: z.ZodOptional<z.ZodNumber>;
            logHighlight_r: z.ZodOptional<z.ZodNumber>;
            logHighRange: z.ZodOptional<z.ZodNumber>;
            logLowRange: z.ZodOptional<z.ZodNumber>;
            logMidtone_b: z.ZodOptional<z.ZodNumber>;
            logMidtone_g: z.ZodOptional<z.ZodNumber>;
            logMidtone_r: z.ZodOptional<z.ZodNumber>;
            logShadow_b: z.ZodOptional<z.ZodNumber>;
            logShadow_g: z.ZodOptional<z.ZodNumber>;
            logShadow_r: z.ZodOptional<z.ZodNumber>;
            lookLut: z.ZodOptional<z.ZodString>;
            lookLutIntensity: z.ZodOptional<z.ZodNumber>;
            lowClip: z.ZodOptional<z.ZodNumber>;
            lowSoft: z.ZodOptional<z.ZodNumber>;
            luminanceCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            lumMix: z.ZodOptional<z.ZodNumber>;
            offset_b: z.ZodOptional<z.ZodNumber>;
            offset_g: z.ZodOptional<z.ZodNumber>;
            offset_r: z.ZodOptional<z.ZodNumber>;
            redCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbCurve: z.ZodOptional<z.ZodArray<z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
            }, z.core.$strip>>>;
            rgbMixerBlueBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerBlueNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerBlueRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerEnabled: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerGreenNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerGreenRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonochrome: z.ZodOptional<z.ZodBoolean>;
            rgbMixerMonoGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerMonoRed: z.ZodOptional<z.ZodNumber>;
            rgbMixerPreserveLuminance: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedBlue: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedGreen: z.ZodOptional<z.ZodNumber>;
            rgbMixerRedNormalize: z.ZodOptional<z.ZodBoolean>;
            rgbMixerRedRed: z.ZodOptional<z.ZodNumber>;
            shadows: z.ZodOptional<z.ZodNumber>;
            tint: z.ZodOptional<z.ZodNumber>;
            wheelsEnabled: z.ZodOptional<z.ZodBoolean>;
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            enabled: z.ZodBoolean;
            mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
            automaticColor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                source: z.ZodObject<{
                    bands: z.ZodTuple<[z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>, z.ZodObject<{
                        y: z.ZodNumber;
                        u: z.ZodNumber;
                        v: z.ZodNumber;
                        uu: z.ZodNumber;
                        uv: z.ZodNumber;
                        vv: z.ZodNumber;
                    }, z.core.$strict>], null>;
                    estimates: z.ZodObject<{
                        brightness: z.ZodNumber;
                        contrast: z.ZodNumber;
                        highlights: z.ZodNumber;
                        shadows: z.ZodNumber;
                        saturation: z.ZodNumber;
                        tint: z.ZodNumber;
                        temperature: z.ZodNumber;
                        whites: z.ZodNumber;
                        blacks: z.ZodNumber;
                    }, z.core.$strict>;
                    mean: z.ZodNumber;
                    black: z.ZodNumber;
                    white: z.ZodNumber;
                }, z.core.$strict>;
                correction: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                }, z.core.$strict>;
                match: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    strength: z.ZodNumber;
                    reference: z.ZodOptional<z.ZodObject<{
                        name: z.ZodString;
                        timestamp: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
                        bands: z.ZodTuple<[z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>, z.ZodObject<{
                            y: z.ZodNumber;
                            u: z.ZodNumber;
                            v: z.ZodNumber;
                            uu: z.ZodNumber;
                            uv: z.ZodNumber;
                            vv: z.ZodNumber;
                        }, z.core.$strict>], null>;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                smart: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    mode: z.ZodEnum<{
                        general: "general";
                        degray: "degray";
                    }>;
                    generalStrength: z.ZodNumber;
                    degrayStrength: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composite: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        opacity: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        blendingMode: z.ZodCodec<z.ZodOptional<z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>, z.ZodEnum<{
            normal: "normal";
            color: "color";
            "color-burn": "color-burn";
            "color-dodge": "color-dodge";
            darken: "darken";
            difference: "difference";
            exclusion: "exclusion";
            "hard-light": "hard-light";
            hue: "hue";
            lighten: "lighten";
            luminosity: "luminosity";
            multiply: "multiply";
            overlay: "overlay";
            saturation: "saturation";
            screen: "screen";
            "soft-light": "soft-light";
        }>>;
        borderRadius: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
    }, z.core.$strict>>;
    transform: z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        flipHorizontal: z.ZodOptional<z.ZodBoolean>;
        flipVertical: z.ZodOptional<z.ZodBoolean>;
        height: z.ZodNumber;
        left: z.ZodNumber;
        rotation: z.ZodCodec<z.ZodOptional<z.ZodNumber>, z.ZodNumber>;
        top: z.ZodNumber;
        width: z.ZodNumber;
    }, z.core.$strict>;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    fadeInDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    fadeOutDurationFrames: z.ZodDefault<z.ZodOptional<z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>>;
    id: z.ZodString;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    stabilization: z.ZodOptional<z.ZodObject<{
        cropPolicy: z.ZodDefault<z.ZodEnum<{
            transparent: "transparent";
            auto: "auto";
        }>>;
        enabled: z.ZodBoolean;
        smoothingDurationSeconds: z.ZodDefault<z.ZodNumber>;
        strength: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strict>>;
    appearance: z.ZodOptional<z.ZodObject<{
        beauty: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            settings: z.ZodObject<{
                mode: z.ZodEnum<{
                    individual: "individual";
                    unified: "unified";
                }>;
                groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
                global: z.ZodRecord<z.ZodString, z.ZodNumber>;
                people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
                skinTone: z.ZodObject<{
                    id: z.ZodNullable<z.ZodString>;
                    temperature: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>;
                makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                    selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                        id: z.ZodString;
                        amount: z.ZodNumber;
                    }, z.core.$strict>>;
                    disabledParts: z.ZodArray<z.ZodString>;
                }, z.core.$strict>>;
                preset: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                manual: z.ZodObject<{
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                    protectFeatures: z.ZodBoolean;
                    strokes: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        personId: z.ZodString;
                        space: z.ZodDefault<z.ZodEnum<{
                            source: "source";
                            "face-uv": "face-uv";
                        }>>;
                        tool: z.ZodEnum<{
                            smooth: "smooth";
                            liquify: "liquify";
                            blemish: "blemish";
                        }>;
                        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                        size: z.ZodNumber;
                        strength: z.ZodNumber;
                        erase: z.ZodBoolean;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                bodyRegions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    tool: z.ZodEnum<{
                        scale: "scale";
                        stretch: "stretch";
                        slim: "slim";
                    }>;
                    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    rotation: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
        body: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            settings: z.ZodObject<{
                mode: z.ZodEnum<{
                    individual: "individual";
                    unified: "unified";
                }>;
                groups: z.ZodRecord<z.ZodString, z.ZodBoolean>;
                global: z.ZodRecord<z.ZodString, z.ZodNumber>;
                people: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
                skinTone: z.ZodObject<{
                    id: z.ZodNullable<z.ZodString>;
                    temperature: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>;
                makeup: z.ZodRecord<z.ZodString, z.ZodObject<{
                    selected: z.ZodRecord<z.ZodString, z.ZodObject<{
                        id: z.ZodString;
                        amount: z.ZodNumber;
                    }, z.core.$strict>>;
                    disabledParts: z.ZodArray<z.ZodString>;
                }, z.core.$strict>>;
                preset: z.ZodNullable<z.ZodObject<{
                    id: z.ZodString;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
                manual: z.ZodObject<{
                    tool: z.ZodEnum<{
                        smooth: "smooth";
                        liquify: "liquify";
                        blemish: "blemish";
                    }>;
                    size: z.ZodNumber;
                    strength: z.ZodNumber;
                    erase: z.ZodBoolean;
                    protectFeatures: z.ZodBoolean;
                    strokes: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        personId: z.ZodString;
                        space: z.ZodDefault<z.ZodEnum<{
                            source: "source";
                            "face-uv": "face-uv";
                        }>>;
                        tool: z.ZodEnum<{
                            smooth: "smooth";
                            liquify: "liquify";
                            blemish: "blemish";
                        }>;
                        points: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
                        size: z.ZodNumber;
                        strength: z.ZodNumber;
                        erase: z.ZodBoolean;
                    }, z.core.$strict>>;
                }, z.core.$strict>;
                bodyRegions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    tool: z.ZodEnum<{
                        scale: "scale";
                        stretch: "stretch";
                        slim: "slim";
                    }>;
                    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
                    rotation: z.ZodNumber;
                    amount: z.ZodNumber;
                }, z.core.$strict>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    processing: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        enabled: z.ZodBoolean;
        propertyOverrides: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
    }, z.core.$strict>>>;
    direction: z.ZodOptional<z.ZodEnum<{
        reverse: "reverse";
        forward: "forward";
    }>>;
    speed: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
        mode: z.ZodLiteral<"constant">;
        rate: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        mode: z.ZodLiteral<"curve">;
        interpolation: z.ZodEnum<{
            linear: "linear";
            smooth: "smooth";
        }>;
        points: z.ZodArray<z.ZodObject<{
            sourceTimestamp: z.ZodNumber;
            rate: z.ZodNumber;
        }, z.core.$strict>>;
        enabled: z.ZodCodec<z.ZodOptional<z.ZodBoolean>, z.ZodBoolean>;
    }, z.core.$strict>], "mode">>;
    playbackRate: z.ZodOptional<z.ZodNever>;
    speedCurve: z.ZodOptional<z.ZodNever>;
}, z.core.$strip>;
export declare const audioEffectItemSchema: z.ZodObject<{
    capabilities: z.ZodOptional<z.ZodType<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown, z.core.$ZodTypeInternals<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown>>>;
    reference: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"asset">;
        id: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"builtin">;
        id: z.ZodEnum<{
            reverb: "reverb";
            "de-esser": "de-esser";
            "dynamic-equalizer": "dynamic-equalizer";
        }>;
    }, z.core.$strict>], "kind">;
    enabled: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodString;
    propertyOverrides: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
    sortOrder: z.ZodOptional<z.ZodNumber>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        itemId: z.ZodString;
        kind: z.ZodLiteral<"item">;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"master">;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"track">;
        trackId: z.ZodString;
    }, z.core.$strip>], "kind">;
    type: z.ZodLiteral<"audio-effect">;
}, z.core.$strict>;
export declare const pixelEffectItemSchema: z.ZodObject<{
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    reference: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"asset">;
        id: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"builtin">;
        id: z.ZodLiteral<"color-correction">;
    }, z.core.$strict>], "kind">;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodString;
    processing: z.ZodOptional<z.ZodNever>;
    capabilities: z.ZodOptional<z.ZodType<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown, z.core.$ZodTypeInternals<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown>>>;
    propertyOverrides: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
    sortOrder: z.ZodOptional<z.ZodNumber>;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"track">;
        trackId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"item">;
        itemId: z.ZodString;
    }, z.core.$strip>], "kind">;
    type: z.ZodLiteral<"pixel-effect">;
}, z.core.$strict>;
export declare const storedPixelEffectItemSchema: z.ZodObject<{
    mask: z.ZodOptional<z.ZodType<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown, z.core.$ZodTypeInternals<import("./6e83a9a52b20717af04859b7").MaskGroupModel, unknown>>>;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    reference: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"asset">;
        id: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"builtin">;
        id: z.ZodLiteral<"color-correction">;
    }, z.core.$strict>], "kind">;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodString;
    processing: z.ZodOptional<z.ZodNever>;
    capabilities: z.ZodOptional<z.ZodType<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown, z.core.$ZodTypeInternals<import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityItem[], unknown>>>;
    propertyOverrides: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>>;
    sortOrder: z.ZodOptional<z.ZodNumber>;
    startFrame: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"track">;
        trackId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"item">;
        itemId: z.ZodString;
    }, z.core.$strip>], "kind">;
    type: z.ZodLiteral<"pixel-effect">;
}, z.core.$strict>;
export declare const transitionItemShape: {
    assetId: z.ZodString;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    enabled: z.ZodBoolean;
    id: z.ZodString;
    incomingItemId: z.ZodString;
    outgoingItemId: z.ZodString;
    propertyOverrides: z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>;
    trackId: z.ZodCodec<z.ZodOptional<z.ZodNullable<z.ZodString>>, z.ZodNullable<z.ZodString>>;
};
export declare const audioTransitionItemSchema: z.ZodObject<{
    type: z.ZodLiteral<"audio-transition">;
    assetId: z.ZodString;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    enabled: z.ZodBoolean;
    id: z.ZodString;
    incomingItemId: z.ZodString;
    outgoingItemId: z.ZodString;
    propertyOverrides: z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>;
    trackId: z.ZodCodec<z.ZodOptional<z.ZodNullable<z.ZodString>>, z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const pixelTransitionItemSchema: z.ZodObject<{
    type: z.ZodLiteral<"pixel-transition">;
    animation: z.ZodOptional<z.ZodObject<{
        tracks: z.ZodRecord<z.ZodString, z.ZodObject<{
            timing: z.ZodEnum<{
                progress: "progress";
                microseconds: "microseconds";
            }>;
            points: z.ZodArray<z.ZodObject<{
                time: z.ZodNumber;
                value: z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>;
                easing: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
                    linear: "linear";
                    "ease-in-sine": "ease-in-sine";
                    "ease-in-quad": "ease-in-quad";
                    "ease-in-cubic": "ease-in-cubic";
                    "ease-in-quart": "ease-in-quart";
                    "ease-in-quint": "ease-in-quint";
                    "ease-in-expo": "ease-in-expo";
                    "ease-in-circ": "ease-in-circ";
                    "ease-in-back": "ease-in-back";
                    "ease-in-elastic": "ease-in-elastic";
                    "ease-in-bounce": "ease-in-bounce";
                    "ease-out-sine": "ease-out-sine";
                    "ease-out-quad": "ease-out-quad";
                    "ease-out-cubic": "ease-out-cubic";
                    "ease-out-quart": "ease-out-quart";
                    "ease-out-quint": "ease-out-quint";
                    "ease-out-expo": "ease-out-expo";
                    "ease-out-circ": "ease-out-circ";
                    "ease-out-back": "ease-out-back";
                    "ease-out-elastic": "ease-out-elastic";
                    "ease-out-bounce": "ease-out-bounce";
                    "ease-in-out-sine": "ease-in-out-sine";
                    "ease-in-out-quad": "ease-in-out-quad";
                    "ease-in-out-cubic": "ease-in-out-cubic";
                    "ease-in-out-quart": "ease-in-out-quart";
                    "ease-in-out-quint": "ease-in-out-quint";
                    "ease-in-out-expo": "ease-in-out-expo";
                    "ease-in-out-circ": "ease-in-out-circ";
                    "ease-in-out-back": "ease-in-out-back";
                    "ease-in-out-elastic": "ease-in-out-elastic";
                    "ease-in-out-bounce": "ease-in-out-bounce";
                    ease: "ease";
                    "ease-in": "ease-in";
                    "ease-out": "ease-out";
                    "ease-in-out": "ease-in-out";
                }>, z.ZodLiteral<"step">, z.ZodObject<{
                    type: z.ZodLiteral<"cubic-bezier">;
                    x1: z.ZodNumber;
                    y1: z.ZodNumber;
                    x2: z.ZodNumber;
                    y2: z.ZodNumber;
                }, z.core.$strict>]>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    assetId: z.ZodString;
    durationFrames: z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>;
    enabled: z.ZodBoolean;
    id: z.ZodString;
    incomingItemId: z.ZodString;
    outgoingItemId: z.ZodString;
    propertyOverrides: z.ZodRecord<z.ZodString, z.ZodType<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").JsonValue, unknown>>>;
    trackId: z.ZodCodec<z.ZodOptional<z.ZodNullable<z.ZodString>>, z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const audioChannelStripSchema: z.ZodObject<{
    pan: z.ZodOptional<z.ZodNumber>;
    equalizer: z.ZodOptional<z.ZodObject<{
        highPass: z.ZodOptional<z.ZodObject<{
            frequency: z.ZodNumber;
            q: z.ZodNumber;
        }, z.core.$strict>>;
        bands: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            high: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
            highMid: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
            low: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
            lowMid: z.ZodObject<{
                enabled: z.ZodBoolean;
                frequency: z.ZodNumber;
                gain: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>>;
        lowPass: z.ZodOptional<z.ZodObject<{
            frequency: z.ZodNumber;
            q: z.ZodNumber;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    dynamics: z.ZodOptional<z.ZodObject<{
        noiseGate: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            thresholdDb: z.ZodDefault<z.ZodNumber>;
            maxReductionDb: z.ZodDefault<z.ZodNumber>;
            ratio: z.ZodDefault<z.ZodNumber>;
            attackMs: z.ZodDefault<z.ZodNumber>;
            releaseMs: z.ZodDefault<z.ZodNumber>;
            knee: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strict>>;
        compressor: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            threshold: z.ZodDefault<z.ZodNumber>;
            ratio: z.ZodDefault<z.ZodNumber>;
            knee: z.ZodDefault<z.ZodNumber>;
            attack: z.ZodDefault<z.ZodNumber>;
            release: z.ZodDefault<z.ZodNumber>;
            makeup: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strict>>;
        limiter: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            inputGainDb: z.ZodDefault<z.ZodNumber>;
            ceilingDb: z.ZodDefault<z.ZodNumber>;
            releaseMs: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    gainDb: z.ZodOptional<z.ZodNumber>;
    muted: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type AudioChannelStrip = z.infer<typeof audioChannelStripSchema>;
export declare const trackSchema: z.ZodObject<{
    channelStrip: z.ZodOptional<z.ZodObject<{
        pan: z.ZodOptional<z.ZodNumber>;
        equalizer: z.ZodOptional<z.ZodObject<{
            highPass: z.ZodOptional<z.ZodObject<{
                frequency: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>>;
            bands: z.ZodOptional<z.ZodObject<{
                enabled: z.ZodBoolean;
                high: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    frequency: z.ZodNumber;
                    gain: z.ZodNumber;
                    q: z.ZodNumber;
                }, z.core.$strict>;
                highMid: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    frequency: z.ZodNumber;
                    gain: z.ZodNumber;
                    q: z.ZodNumber;
                }, z.core.$strict>;
                low: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    frequency: z.ZodNumber;
                    gain: z.ZodNumber;
                    q: z.ZodNumber;
                }, z.core.$strict>;
                lowMid: z.ZodObject<{
                    enabled: z.ZodBoolean;
                    frequency: z.ZodNumber;
                    gain: z.ZodNumber;
                    q: z.ZodNumber;
                }, z.core.$strict>;
            }, z.core.$strict>>;
            lowPass: z.ZodOptional<z.ZodObject<{
                frequency: z.ZodNumber;
                q: z.ZodNumber;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        dynamics: z.ZodOptional<z.ZodObject<{
            noiseGate: z.ZodOptional<z.ZodObject<{
                enabled: z.ZodBoolean;
                thresholdDb: z.ZodDefault<z.ZodNumber>;
                maxReductionDb: z.ZodDefault<z.ZodNumber>;
                ratio: z.ZodDefault<z.ZodNumber>;
                attackMs: z.ZodDefault<z.ZodNumber>;
                releaseMs: z.ZodDefault<z.ZodNumber>;
                knee: z.ZodDefault<z.ZodNumber>;
            }, z.core.$strict>>;
            compressor: z.ZodOptional<z.ZodObject<{
                enabled: z.ZodBoolean;
                threshold: z.ZodDefault<z.ZodNumber>;
                ratio: z.ZodDefault<z.ZodNumber>;
                knee: z.ZodDefault<z.ZodNumber>;
                attack: z.ZodDefault<z.ZodNumber>;
                release: z.ZodDefault<z.ZodNumber>;
                makeup: z.ZodDefault<z.ZodNumber>;
            }, z.core.$strict>>;
            limiter: z.ZodOptional<z.ZodObject<{
                enabled: z.ZodBoolean;
                inputGainDb: z.ZodDefault<z.ZodNumber>;
                ceilingDb: z.ZodDefault<z.ZodNumber>;
                releaseMs: z.ZodDefault<z.ZodNumber>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        gainDb: z.ZodOptional<z.ZodNumber>;
        muted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>>;
    outputBusId: z.ZodOptional<z.ZodNever>;
    audioStrip: z.ZodOptional<z.ZodNever>;
    autoSelect: z.ZodOptional<z.ZodBoolean>;
    syncLock: z.ZodOptional<z.ZodBoolean>;
    solo: z.ZodOptional<z.ZodBoolean>;
    audioDucking: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{
        role: z.ZodLiteral<"anchor">;
    }, z.core.$strip>, z.ZodObject<{
        attackMs: z.ZodOptional<z.ZodNumber>;
        duckDepthDb: z.ZodOptional<z.ZodNumber>;
        holdMs: z.ZodOptional<z.ZodNumber>;
        lookaheadMs: z.ZodOptional<z.ZodNumber>;
        preset: z.ZodOptional<z.ZodEnum<{
            smooth: "smooth";
            natural: "natural";
            tight: "tight";
        }>>;
        releaseMs: z.ZodOptional<z.ZodNumber>;
        role: z.ZodLiteral<"follower">;
    }, z.core.$strip>]>>>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodString;
    locked: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    name: z.ZodNullable<z.ZodString>;
    order: z.ZodNumber;
    type: z.ZodEnum<{
        unknown: "unknown";
        audio: "audio";
        video: "video";
    }>;
}, z.core.$strip>;
export type StoredTrackModel = z.infer<typeof trackSchema>;
export type StoredAudioEffectItemModel = z.infer<typeof audioEffectItemSchema>;
export type StoredPixelEffectItemModel = z.infer<typeof pixelEffectItemSchema>;
export type StoredAudioTransitionItemModel = z.infer<typeof audioTransitionItemSchema>;
export type StoredPixelTransitionItemModel = z.infer<typeof pixelTransitionItemSchema>;
