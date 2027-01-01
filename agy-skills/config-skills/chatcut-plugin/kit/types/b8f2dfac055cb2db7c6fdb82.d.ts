import { z } from "./f1c0b9a9a4be52a509cb83f2";
export declare const appearanceStrokeSchema: z.ZodObject<{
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
}, z.core.$strict>;
export declare const appearanceBodyRegionSchema: z.ZodObject<{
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
}, z.core.$strict>;
export declare const appearanceSettingsSchema: z.ZodObject<{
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
