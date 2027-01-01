import { z } from "zod";
export declare const instagramStatisticsInput: z.ZodObject<{
    mediaId: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
    includeComments: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type InstagramStatisticsInput = z.infer<typeof instagramStatisticsInput>;
export declare const instagramMetrics: readonly ["views", "reach", "likes", "comments", "saved", "shares"];
export declare const instagramReelMetrics: readonly ["ig_reels_avg_watch_time", "ig_reels_video_view_total_time", "reels_skip_rate"];
