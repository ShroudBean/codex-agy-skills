import { z } from "zod";
export declare const facebookIdSchema: z.ZodString;
export declare const facebookStatisticsInput: z.ZodObject<{
    pageId: z.ZodOptional<z.ZodString>;
    videoId: z.ZodOptional<z.ZodString>;
    cursor: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type FacebookStatisticsInput = z.infer<typeof facebookStatisticsInput>;
export declare const facebookReelInsightMetrics: readonly ["fb_reels_total_plays", "fb_reels_replay_count", "blue_reels_play_count", "post_video_avg_time_watched", "post_video_view_time", "post_video_likes_by_reaction_type", "post_video_social_actions"];
