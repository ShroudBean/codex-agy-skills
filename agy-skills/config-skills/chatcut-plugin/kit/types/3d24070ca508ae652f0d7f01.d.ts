import { z } from "zod";
/** Persisted task events contain operational progress, never model reasoning or source. */
export declare const delegationProgressSchema: z.ZodObject<{
    kind: z.ZodLiteral<"delegation_progress">;
    taskId: z.ZodString;
    agent: z.ZodString;
    name: z.ZodString;
    sequence: z.ZodNumber;
    at: z.ZodNumber;
    phase: z.ZodEnum<{
        failed: "failed";
        paused: "paused";
        completed: "completed";
        cancelled: "cancelled";
        running: "running";
    }>;
    label: z.ZodString;
    detail: z.ZodString;
    preview: z.ZodOptional<z.ZodObject<{
        sourceReceipt: z.ZodString;
        assetId: z.ZodString;
        name: z.ZodString;
        type: z.ZodEnum<{
            "pixel-effect": "pixel-effect";
            "pixel-transition": "pixel-transition";
            "motion-graphic": "motion-graphic";
        }>;
        path: z.ZodString;
        properties: z.ZodArray<z.ZodUnknown>;
        composition: z.ZodOptional<z.ZodObject<{
            width: z.ZodNumber;
            height: z.ZodNumber;
            duration: z.ZodNumber;
        }, z.core.$strip>>;
        placement: z.ZodOptional<z.ZodObject<{
            timelineId: z.ZodString;
            trackId: z.ZodString;
            targetItemId: z.ZodString;
            startFrame: z.ZodNumber;
            durationFrames: z.ZodNumber;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type DelegationProgress = z.infer<typeof delegationProgressSchema>;
export type ReportDelegationStep = (label: string, detail?: string, preview?: DelegationProgress["preview"]) => void;
