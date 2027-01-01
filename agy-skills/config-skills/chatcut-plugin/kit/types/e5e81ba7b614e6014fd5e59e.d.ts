import { z } from "./f1c0b9a9a4be52a509cb83f2";
export declare const memoryAssetBaseSchema: z.ZodObject<{
    error: z.ZodOptional<z.ZodType<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown, z.core.$ZodTypeInternals<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown>>>;
    folderId: z.ZodNullable<z.ZodString>;
    hidden: z.ZodBoolean;
    id: z.ZodString;
    name: z.ZodString;
    origin: z.ZodOptional<z.ZodEnum<{
        template: "template";
        imported: "imported";
        generated: "generated";
        derived: "derived";
        recorded: "recorded";
        clipboard: "clipboard";
        library: "library";
    }>>;
    projectId: z.ZodString;
    resourcePath: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodNumber;
    status: z.ZodOptional<z.ZodType<import("./5e8c189cd30e67a3ba0eb14d").Status, unknown, z.core.$ZodTypeInternals<import("./5e8c189cd30e67a3ba0eb14d").Status, unknown>>>;
}, z.core.$strip>;
export declare const memoryFileAssetBaseSchema: z.ZodObject<{
    error: z.ZodOptional<z.ZodType<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown, z.core.$ZodTypeInternals<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown>>>;
    folderId: z.ZodNullable<z.ZodString>;
    hidden: z.ZodBoolean;
    id: z.ZodString;
    name: z.ZodString;
    origin: z.ZodOptional<z.ZodEnum<{
        template: "template";
        imported: "imported";
        generated: "generated";
        derived: "derived";
        recorded: "recorded";
        clipboard: "clipboard";
        library: "library";
    }>>;
    projectId: z.ZodString;
    resourcePath: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodNumber;
    status: z.ZodOptional<z.ZodType<import("./5e8c189cd30e67a3ba0eb14d").Status, unknown, z.core.$ZodTypeInternals<import("./5e8c189cd30e67a3ba0eb14d").Status, unknown>>>;
    filename: z.ZodString;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    mimeType: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const memoryFileAssetSchema: z.ZodObject<{
    originalFilename: z.ZodOptional<z.ZodString>;
    sizeBytes: z.ZodNumber;
    mimeType: z.ZodString;
    path: z.ZodString;
    fullContentSha256: z.ZodOptional<z.ZodString>;
    sourceRevision: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"file">;
    error: z.ZodOptional<z.ZodType<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown, z.core.$ZodTypeInternals<import("./5e8c189cd30e67a3ba0eb14d").FluxError, unknown>>>;
    folderId: z.ZodNullable<z.ZodString>;
    hidden: z.ZodBoolean;
    id: z.ZodString;
    name: z.ZodString;
    origin: z.ZodOptional<z.ZodEnum<{
        template: "template";
        imported: "imported";
        generated: "generated";
        derived: "derived";
        recorded: "recorded";
        clipboard: "clipboard";
        library: "library";
    }>>;
    projectId: z.ZodString;
    resourcePath: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodNumber;
    status: z.ZodOptional<z.ZodType<import("./5e8c189cd30e67a3ba0eb14d").Status, unknown, z.core.$ZodTypeInternals<import("./5e8c189cd30e67a3ba0eb14d").Status, unknown>>>;
    metadata: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    filename: z.ZodString;
}, z.core.$strip>;
export type MemoryAssetBase = z.infer<typeof memoryAssetBaseSchema>;
export type MemoryFileAssetBase = z.infer<typeof memoryFileAssetBaseSchema>;
export type MemoryFileAssetModel = z.infer<typeof memoryFileAssetSchema>;
//# sourceMappingURL=asset-schemas.d.ts.map