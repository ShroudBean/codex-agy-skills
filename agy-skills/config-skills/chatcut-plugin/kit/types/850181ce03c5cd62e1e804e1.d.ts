import { z } from "./f1c0b9a9a4be52a509cb83f2";
export declare const automaticColorSchema: z.ZodObject<{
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
}, z.core.$strict>;
export type AutomaticColor = z.infer<typeof automaticColorSchema>;
