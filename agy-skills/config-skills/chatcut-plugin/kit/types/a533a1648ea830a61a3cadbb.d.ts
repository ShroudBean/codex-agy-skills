import { z } from "zod";
export declare const threadsIdSchema: z.ZodString;
export declare const threadsStatisticsInput: z.ZodObject<{
    mediaId: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type ThreadsStatisticsInput = z.infer<typeof threadsStatisticsInput>;
export declare const threadsInsightMetrics: readonly ["views", "likes", "replies", "reposts", "quotes"];
