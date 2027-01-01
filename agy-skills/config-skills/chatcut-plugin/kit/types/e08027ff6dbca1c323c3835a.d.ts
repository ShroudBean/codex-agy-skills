import { z } from "zod";
export { facebookMediaUrl, facebookPostUrl, facebookVideoLabel, instagramCoverUrl, instagramMediaLabel, instagramMediaUrl, instagramPostUrl, instagramReelUrl, isInstagramReel, parseFacebookVideoReference, parseInstagramMediaReference, parseStrictUrlString, parseThreadsPostReference, parseTikTokVideoReference, parseYouTubeVideoReference, selectYouTubeThumbnailUrl, threadsCoverUrl, threadsMediaUrl, threadsPostLabel, threadsPostUrl, tiktokVideoLabel, tiktokVideoUrl, youtubeStudioVideoEditUrl, youtubeVideoLabel, youtubeVideoUrl, type FacebookPublishedVideoItem, type FacebookVideoReference, type InstagramMediaReference, type InstagramPublishedMediaItem, type ThreadsPostReference, type ThreadsPublishedMediaItem, type TikTokVideoReference, type YouTubeVideoReference, } from "./d84f84d9d72d9017027f55fb";
/**
 * Published TikTok, YouTube, Instagram, Facebook and Threads posts a user adds to a chat, shared
 * by Desktop and Web: the reference each Details hands the chat, its label
 * and its public URL.
 */
export declare const tiktokVideoReferenceSchema: z.ZodObject<{
    createdAt: z.ZodOptional<z.ZodString>;
    shareUrl: z.ZodURL;
    text: z.ZodString;
    videoId: z.ZodString;
}, z.core.$strict>;
export declare const youtubeVideoReferenceSchema: z.ZodObject<{
    thumbnailUrl: z.ZodOptional<z.ZodURL>;
    title: z.ZodString;
    videoId: z.ZodString;
}, z.core.$strict>;
export declare const instagramMediaReferenceSchema: z.ZodObject<{
    mediaId: z.ZodString;
    caption: z.ZodString;
    timestamp: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export declare const facebookVideoReferenceSchema: z.ZodObject<{
    videoId: z.ZodString;
    pageId: z.ZodOptional<z.ZodString>;
    description: z.ZodString;
    createdTime: z.ZodOptional<z.ZodString>;
    permalinkUrl: z.ZodOptional<z.ZodURL>;
}, z.core.$strict>;
export declare const threadsPostReferenceSchema: z.ZodObject<{
    mediaId: z.ZodString;
    text: z.ZodString;
    timestamp: z.ZodOptional<z.ZodString>;
    permalink: z.ZodOptional<z.ZodURL>;
}, z.core.$strict>;
