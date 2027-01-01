/**
 * Zero-Zod core helpers and strict parsers for published TikTok, YouTube,
 * Instagram, Facebook and Threads posts shared by Desktop and Web.
 */
export type TikTokVideoReference = {
    createdAt?: string;
    shareUrl: string;
    text: string;
    videoId: string;
};
export type YouTubeVideoReference = {
    thumbnailUrl?: string;
    title: string;
    videoId: string;
};
export type InstagramMediaReference = {
    mediaId: string;
    caption: string;
    timestamp?: string;
};
export type FacebookVideoReference = {
    videoId: string;
    pageId?: string;
    description: string;
    createdTime?: string;
    permalinkUrl?: string;
};
export type ThreadsPostReference = {
    mediaId: string;
    text: string;
    timestamp?: string;
    permalink?: string;
};
export declare function isPlainRecord(value: unknown): value is Record<string, unknown>;
export declare function assertStrictKeys(record: Record<string, unknown>, allowed: ReadonlySet<string>, label: string): void;
export declare function parseStrictUrlString(value: unknown, label: string): string;
export declare function parseTikTokVideoReference(value: unknown): TikTokVideoReference;
export declare const tiktokVideoLabel: (video: TikTokVideoReference) => string;
export declare const tiktokVideoUrl: (video: TikTokVideoReference) => string;
export declare function parseYouTubeVideoReference(value: unknown): YouTubeVideoReference;
export declare const youtubeVideoUrl: (id: string) => string;
export declare const youtubeStudioVideoEditUrl: (id: string) => string;
/**
 * Selects the highest-resolution standard YouTube thumbnail URL.
 * YouTube Data API occasionally includes unlisted high-resolution keys (such as
 * `fhddefault`, `sardefault`, `qhddefault`, `uhddefault`) after `maxres` whose
 * `i.ytimg.com` URLs return HTTP 404, so standard keys always take precedence.
 */
export declare function selectYouTubeThumbnailUrl(thumbnails?: Readonly<Record<string, {
    url?: string;
} | undefined>>): string | undefined;
export declare const youtubeVideoLabel: (video: YouTubeVideoReference) => string;
export declare function parseInstagramMediaReference(value: unknown): InstagramMediaReference;
export declare const instagramMediaLabel: (media: InstagramMediaReference) => string;
export declare function instagramPostUrl(value?: string): string | undefined;
export declare function instagramReelUrl(value?: string): string | undefined;
export declare function isInstagramReel(item: {
    media_type?: string;
    media_product_type?: string;
    permalink?: string;
}): boolean;
/** One item of `api/connectors/instagram/media`. */
export type InstagramPublishedMediaItem = {
    caption?: string;
    children?: {
        data: InstagramPublishedMediaItem[];
        nextCursor?: string;
    };
    id: string;
    media_product_type?: string;
    media_type?: string;
    media_url?: string;
    permalink?: string;
    thumbnail_url?: string;
    timestamp?: string;
};
export declare function instagramMediaUrl(value?: string): string | undefined;
/**
 * Picks a trusted image cover URL for an Instagram post.
 * Never falls back to video `media_url` on `VIDEO` posts or video-first carousels.
 */
export declare function instagramCoverUrl(item: {
    media_type?: string;
    media_url?: string;
    thumbnail_url?: string;
}): string | undefined;
export declare function parseFacebookVideoReference(value: unknown): FacebookVideoReference;
export declare const facebookVideoLabel: (video: FacebookVideoReference) => string;
export declare function facebookPostUrl(value?: string): string | undefined;
export declare function facebookMediaUrl(value?: string): string | undefined;
/** One item of `api/connectors/facebook/statistics` or `media`. */
export type FacebookPublishedVideoItem = {
    id: string;
    pageId?: string;
    description?: string;
    created_time?: string;
    permalink_url?: string;
    length?: number;
    thumbnail_url?: string;
    views?: number;
    like_count?: number;
    comments_count?: number;
};
export declare function parseThreadsPostReference(value: unknown): ThreadsPostReference;
export declare const threadsPostLabel: (post: ThreadsPostReference) => string;
export declare function threadsPostUrl(value?: string): string | undefined;
export declare function threadsMediaUrl(value?: string): string | undefined;
/** One item of `api/connectors/threads/media` or `statistics`. */
export type ThreadsPublishedMediaItem = {
    id: string;
    media_type?: string;
    text?: string;
    permalink?: string;
    timestamp?: string;
    thumbnail_url?: string;
    media_url?: string;
};
/**
 * Picks a trusted image cover URL for a Threads post.
 * Never falls back to video `media_url` on `VIDEO` posts.
 */
export declare function threadsCoverUrl(item: {
    media_type?: string;
    media_url?: string;
    thumbnail_url?: string;
}): string | undefined;
