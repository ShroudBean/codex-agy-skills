export declare const MAX_LOCAL_PATH_REFERENCES = 32;
export type LocalPathReferenceKind = "directory" | "file";
/**
 * A path the user explicitly attached from the same computer as the agent.
 * It is turn context, not an uploaded file or a project asset.
 *
 * The optional display fields carry what the composer already knows about the
 * file so the persisted attachment pill matches the one the user saw; they are
 * cosmetic and never trusted for file access.
 */
export interface LocalPathReference {
    absolutePath: string;
    category?: string;
    displayName: string;
    fileSize?: number;
    id: string;
    kind: LocalPathReferenceKind;
    mimeType?: string;
}
/**
 * Display-safe attachment descriptor persisted into chat-block metadata so a
 * sent message keeps its pills. Never carries paths; the backend rebuilds it
 * field-by-field from untrusted input.
 */
export interface LocalDisplayReference {
    category: string;
    displayName: string;
    id: string;
    metadata: {
        fileSize: number;
        filename: string;
        mimeType: string;
    };
    type: "local";
}
