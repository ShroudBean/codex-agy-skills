import { type CloudFileBinding, type CloudFileReference } from "./e1f553ebf0803928bb68544c";
export type DropboxFileBinding = CloudFileBinding;
export type DropboxFileReference = CloudFileReference;
export declare const dropboxFileReferenceSchema: {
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
export declare const dropboxFileLabel: (file: DropboxFileReference) => string;
