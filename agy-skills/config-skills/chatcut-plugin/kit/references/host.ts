import type {} from "@deepseek-ai/dsh-storage-domain";
import { z } from "zod/v4";
import type { Context } from "@deepseek-ai/cordis";
export type {
  TypertClientRemote,
  RemoteResult,
} from "@deepseek-ai/dsh-typert-protocol";

export type {
  PluginGeneration,
  GenerationTask,
  GenerationState,
  GenerationJobState,
  PluginGenerationInput,
  GenerationCallOptions,
} from "./plugin-generation";

/** Ordinary Cordis context plus ChatCut's project services. */
export type PluginHostContext = {
  inject(
    deps: ["project"],
    apply: (
      ctx: PluginHostContext &
        Required<
          Pick<PluginHostContext, "project" | "projectId" | "projectPath">
        >,
    ) => void | Promise<void>,
  ): ReturnType<Context["inject"]>;
} & Context &
  Readonly<{
    assets?: import("./plugin-assets").PluginHostAssets;
    project?: import("./plugin-project").PluginHostProject;
    capture?: import("./plugin-export").PluginCapture;
    export?: import("./plugin-export").PluginExport;
    generation?: import("./plugin-generation").PluginGeneration;
    projectId?: string;
    projectPath?: string;
  }>;
export const pluginHostRequestSchema = z.discriminatedUnion("operation", [
  z.strictObject({
    operation: z.literal("host-start"),
    id: z.string(),
    revision: z.string(),
    projectId: z.string().uuid().optional(),
  }),
  z.strictObject({
    operation: z.literal("host-ready"),
    token: z.string().uuid(),
  }),
  z.strictObject({
    operation: z.literal("host-call"),
    token: z.string().uuid(),
    callId: z.string().uuid(),
    endpoint: z
      .string()
      .max(200)
      .regex(/^[A-Za-z0-9_$.-]+\/[A-Za-z0-9_$.-]+$/),
    args: z.record(z.string(), z.json()),
  }),
  z.strictObject({
    operation: z.literal("host-stop"),
    token: z.string().uuid(),
  }),
  z.strictObject({
    operation: z.literal("host-cancel"),
    token: z.string().uuid(),
    callId: z.string().uuid(),
  }),
]);
export type PluginHostRequest = z.infer<typeof pluginHostRequestSchema>;
export type PluginHostStarted = Readonly<{ token: string; deferred?: true }>;
