import { type CloudFileReference } from "./e1f553ebf0803928bb68544c";
export type GoogleDriveFileReference = CloudFileReference;
export declare const googleFileReferenceSchema: {
    parse: (value: unknown) => CloudFileReference;
    safeParse: (value: unknown) => {
        data: CloudFileReference;
        success: true;
    } | {
        error: Error;
        success: false;
    };
    shape: {
        thumbnailUrl: {
            parse: (value: unknown) => string | undefined;
            safeParse: (value: unknown) => {
                data: string | undefined;
                success: true;
            } | {
                error: Error;
                success: false;
            };
        };
    };
};
