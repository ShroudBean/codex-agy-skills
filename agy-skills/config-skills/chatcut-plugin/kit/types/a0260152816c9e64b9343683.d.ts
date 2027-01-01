import { z } from "./f1c0b9a9a4be52a509cb83f2";
import type { Context } from "@deepseek-ai/cordis";
export type { TypertClientRemote, RemoteResult, } from "@deepseek-ai/dsh-typert-protocol";
export type { PluginGeneration, GenerationTask, GenerationState, GenerationJobState, PluginGenerationInput, GenerationCallOptions, } from "./d85fde544c068145aa5eca38";
/** Ordinary Cordis context plus ChatCut's project services. */
export type PluginHostContext = {
    inject(deps: ["project"], apply: (ctx: PluginHostContext & Required<Pick<PluginHostContext, "project" | "projectId" | "projectPath">>) => void | Promise<void>): ReturnType<Context["inject"]>;
} & Context & Readonly<{
    assets?: import("./e3f0cb343633d73e64428690").PluginHostAssets;
    project?: import("./ed04786ed695de1341a075cb").PluginHostProject;
    capture?: import("./b1de4e3f0f2af02a613afb4b").PluginCapture;
    export?: import("./b1de4e3f0f2af02a613afb4b").PluginExport;
    generation?: import("./d85fde544c068145aa5eca38").PluginGeneration;
    projectId?: string;
    projectPath?: string;
}>;
export declare const pluginHostRequestSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    operation: z.ZodLiteral<"host-start">;
    id: z.ZodString;
    revision: z.ZodString;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    operation: z.ZodLiteral<"host-ready">;
    token: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    operation: z.ZodLiteral<"host-call">;
    token: z.ZodString;
    callId: z.ZodString;
    endpoint: z.ZodString;
    args: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
}, z.core.$strict>, z.ZodObject<{
    operation: z.ZodLiteral<"host-stop">;
    token: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    operation: z.ZodLiteral<"host-cancel">;
    token: z.ZodString;
    callId: z.ZodString;
}, z.core.$strict>], "operation">;
export type PluginHostRequest = z.infer<typeof pluginHostRequestSchema>;
export type PluginHostStarted = Readonly<{
    token: string;
    deferred?: true;
}>;
