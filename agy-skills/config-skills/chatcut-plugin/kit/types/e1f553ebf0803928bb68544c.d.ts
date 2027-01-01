export type CloudFileReference = {
    fileId: string;
    fileRevision: string;
    mimeType?: string;
    name: string;
    size?: number;
    thumbnailUrl?: string;
};
export type CloudFileBinding = Pick<CloudFileReference, "fileId" | "fileRevision">;
export declare function createCloudFileReferenceSchema(providerName: string): {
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
export declare function formatCloudFileLabel(providerName: string, file: CloudFileReference): string;
