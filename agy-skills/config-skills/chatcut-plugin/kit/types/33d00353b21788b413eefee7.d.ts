export interface XPostReference {
    postId: string;
    text: string;
    createdAt?: string;
}
declare function parseXPostId(value: unknown): string;
declare function parseXPostReference(value: unknown): XPostReference;
export declare const xPostReferenceSchema: {
    parse: typeof parseXPostReference;
    safeParse: (value: unknown) => {
        data: XPostReference;
        success: true;
    } | {
        error: Error;
        success: false;
    };
    shape: {
        postId: {
            parse: typeof parseXPostId;
            safeParse: (value: unknown) => {
                data: string;
                success: true;
            } | {
                error: Error;
                success: false;
            };
        };
    };
};
export declare const xPostUrl: (postId: string) => string;
export declare const xPostLabel: (post: XPostReference) => string;
export {};
